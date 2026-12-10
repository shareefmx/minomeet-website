#!/usr/bin/env bash
# Copyright (c) 2026 Seif Hashish. MIT License, see LICENSE.
# SPDX-License-Identifier: MIT

set -euo pipefail
IFS=$'\n\t'

INSTALLER_VERSION="1.0.0"
REPOSITORY="shareefmx/Minomeet"
RELEASES_URL="https://github.com/shareefmx/Minomeet/releases"
INSTALL_GUIDE_URL="https://www.minomeet.in/download/"
SECURITY_URL="https://www.minomeet.in/security/"
TEMP_ROOT=""
GITHUB_API_CONFIG=""
RELEASE_TAG=""
APP_VERSION=""
ASSET_NAME=""
ASSET_SIZE=""
EXPECTED_SHA256=""
HAS_SIGSTORE_BUNDLE="0"
HAS_PROVENANCE_BUNDLE="0"
REQUESTED_VERSION=""
FORMAT="appimage"
CHECK_ONLY="0"
DRY_RUN="0"
NO_LAUNCH="0"
APPIMAGE_STAGE_PATH=""
APPIMAGE_BACKUP_PATH=""
APPIMAGE_ROLLBACK_TARGET=""
APPIMAGE_LINK_STAGE_PATH=""
APPIMAGE_DESKTOP_STAGE_PATH=""

say() { printf '  %s\n' "$*"; }
progress() { printf '\n  [%s] %s\n' "$1" "$2"; }
error() { printf '\n  Error: %s\n' "$*" >&2; }
fail() { error "$*"; exit 1; }

usage() {
  cat <<'USAGE'
Minomeet Linux installer

Usage:
  bash install-linux.sh [options]

Options:
  --help                 Show this help.
  --version              Show the installer version.
  --version vX.Y.Z       Install a specific stable release.
  --app-version vX.Y.Z    Same as --version vX.Y.Z.
  --format appimage|deb  Install the per-user AppImage (default) or the
                         Debian package (requires apt and normal sudo/UAC).
  --check                Check Linux x86_64, tools, release and checksum
                         availability without downloading the package.
  --dry-run              Download and verify the package without installing.
  --no-launch            Do not launch Minomeet after installation (default).

The default AppImage installation is per-user under ~/.local and does not use
sudo. Existing application data is stored separately and is not changed. The
DEB option asks before using sudo apt. Available Sigstore or GitHub provenance
evidence must be verified; the installer will not skip evidence that exists.

Downloads: https://www.minomeet.in/download/
Security:  https://www.minomeet.in/security/
USAGE
}

valid_release_version() { [[ "$1" =~ ^v?[0-9]+\.[0-9]+\.[0-9]+$ ]]; }
valid_bearer_token() { [[ "$1" =~ ^[A-Za-z0-9._~+/-]+=*$ ]]; }
normalize_release_version() {
  local version="$1"
  valid_release_version "$version" || return 1
  case "$version" in v*) printf '%s\n' "$version" ;; *) printf 'v%s\n' "$version" ;; esac
}

validate_https_url() {
  python3 - "$1" "$2" <<'PY'
import sys
from urllib.parse import urlparse
uri = urlparse(sys.argv[1])
allowed = set(sys.argv[2].split(','))
if uri.scheme != 'https' or uri.hostname not in allowed or uri.username or uri.password:
    raise SystemExit(1)
PY
}

parse_release_metadata() {
  local json_path="$1" format="$2" requested_tag="$3"
  python3 - "$json_path" "$format" "$requested_tag" <<'PY'
import json, re, sys
path, kind, requested = sys.argv[1:]
with open(path, encoding='utf-8') as source:
    release = json.load(source)
if not isinstance(release, dict):
    raise SystemExit('GitHub did not return a release object')
tag = release.get('tag_name', '')
if not re.fullmatch(r'v?\d+\.\d+\.\d+', tag):
    raise SystemExit('The release tag is invalid')
if release.get('draft') or release.get('prerelease'):
    raise SystemExit('GitHub returned a draft or prerelease')
if requested and tag != requested:
    raise SystemExit('The requested release tag was not returned')
version = tag[1:] if tag.startswith('v') else tag
name = f'Minomeet_{version}_amd64.AppImage' if kind == 'appimage' else f'Minomeet_{version}_amd64.deb'
assets = release.get('assets')
if not isinstance(assets, list):
    raise SystemExit('The release asset list is missing')
matches = [a for a in assets if isinstance(a, dict) and a.get('name') == name and int(a.get('size') or 0) > 0]
manifests = [a for a in assets if isinstance(a, dict) and a.get('name') == 'SHA256SUMS.txt']
prefix = f'https://github.com/shareefmx/Minomeet/releases/download/{tag}/'
if len(matches) != 1 or len(manifests) != 1:
    raise SystemExit(f'Expected one {name} and one SHA256SUMS.txt')
if matches[0].get('browser_download_url') != prefix + name:
    raise SystemExit('The package URL is not the exact official release URL')
if manifests[0].get('browser_download_url') != prefix + 'SHA256SUMS.txt':
    raise SystemExit('The checksum URL is not the exact official release URL')
names = [a.get('name') for a in assets if isinstance(a, dict)]
cosign = int('SHA256SUMS.txt.sigstore.json' in names)
provenance = int(f'minomeet-v{version}-provenance.sigstore.json' in names)
print('\t'.join((tag, version, str(int(matches[0]['size'])), str(cosign), str(provenance), name)))
PY
}

read_manifest_checksum() {
  python3 - "$1" "$2" <<'PY'
import re, sys
path, name = sys.argv[1:]
pattern = re.compile(r'^([0-9a-fA-F]{64})[ \t]+\*?' + re.escape(name) + r'$')
with open(path, encoding='utf-8') as source:
    matches = [m.group(1).lower() for line in source for m in [pattern.fullmatch(line.rstrip('\r\n'))] if m]
if len(matches) != 1:
    raise SystemExit(f'Expected exactly one checksum for {name}')
print(matches[0])
PY
}

download_file() {
  local url="$1" output="$2" effective
  effective="$(curl --silent --show-error --fail --location --retry 2 --retry-delay 1 \
    --connect-timeout 10 --max-time 900 --proto '=https' --proto-redir '=https' \
    --progress-bar --output "$output" --write-out '%{url_effective}' "$url")" || return 1
  validate_https_url "$effective" "github.com,release-assets.githubusercontent.com,objects.githubusercontent.com" || return 1
  [ -s "$output" ]
}

fetch_release() {
  local api_url request_tag="" metadata
  local release_api="$TEMP_ROOT/release.json"
  local api_token="${GITHUB_TOKEN:-${GH_TOKEN:-}}"
  GITHUB_API_CONFIG="$TEMP_ROOT/github-api.curlrc"
  : > "$GITHUB_API_CONFIG" || fail "Could not create private GitHub API request configuration."
  chmod 600 "$GITHUB_API_CONFIG"
  if [ -n "$api_token" ]; then
    valid_bearer_token "$api_token" || fail "The optional GitHub API token contains unsupported characters. Remove it from the environment and retry."
    printf 'header = "Authorization: Bearer %s"\n' "$api_token" > "$GITHUB_API_CONFIG" || fail "Could not create private GitHub API request configuration."
    chmod 600 "$GITHUB_API_CONFIG"
  fi
  if [ -n "$REQUESTED_VERSION" ]; then
    request_tag="$(normalize_release_version "$REQUESTED_VERSION")" || fail "Invalid version '$REQUESTED_VERSION'. Use a stable release such as v0.1.30."
    api_url="https://api.github.com/repos/$REPOSITORY/releases/tags/$request_tag"
  else
    api_url="https://api.github.com/repos/$REPOSITORY/releases/latest"
  fi
  local effective
  progress "RELEASE" "Checking GitHub for the latest stable Minomeet release."
  effective="$(curl --silent --show-error --fail --location --retry 2 --retry-delay 1 \
    --connect-timeout 10 --max-time 45 --proto '=https' --proto-redir '=https' \
    --config "$GITHUB_API_CONFIG" \
    --header 'Accept: application/vnd.github+json' --output "$release_api" \
    --write-out '%{url_effective}' "$api_url")" || fail "Could not read the official release metadata. Check your connection or GitHub API rate limit, then retry."
  validate_https_url "$effective" "api.github.com" || fail "The release metadata response came from an untrusted host."
  metadata="$(parse_release_metadata "$release_api" "$FORMAT" "$request_tag")" || fail "The release is not stable or does not contain the exact x64 $FORMAT package and checksum manifest. See $RELEASES_URL."
  IFS=$'\t' read -r RELEASE_TAG APP_VERSION ASSET_SIZE HAS_SIGSTORE_BUNDLE HAS_PROVENANCE_BUNDLE ASSET_NAME <<< "$metadata"
  say "Selected stable release $RELEASE_TAG (x86_64 $FORMAT), package size $((ASSET_SIZE / 1024 / 1024)) MB."
  progress "VERIFY" "Fetching the official SHA-256 manifest."
  download_file "$RELEASES_URL/download/$RELEASE_TAG/SHA256SUMS.txt" "$TEMP_ROOT/SHA256SUMS.txt" || fail "Could not download the official checksum manifest over HTTPS."
  EXPECTED_SHA256="$(read_manifest_checksum "$TEMP_ROOT/SHA256SUMS.txt" "$ASSET_NAME")" || fail "The checksum manifest has no unique exact entry for $ASSET_NAME."
  if [ "$HAS_SIGSTORE_BUNDLE" = "1" ]; then
    command -v cosign >/dev/null 2>&1 || fail "This release publishes a Sigstore bundle, but cosign is not installed. Install cosign or use the manual verification guide; the installer will not skip an available signature."
    download_file "$RELEASES_URL/download/$RELEASE_TAG/SHA256SUMS.txt.sigstore.json" "$TEMP_ROOT/SHA256SUMS.txt.sigstore.json" || fail "Could not download the published Sigstore bundle."
    cosign verify-blob --bundle "$TEMP_ROOT/SHA256SUMS.txt.sigstore.json" \
      --certificate-identity-regexp "^https://github\\.com/$REPOSITORY/\\.github/workflows/release\\.yml@" \
      --certificate-oidc-issuer "https://token.actions.githubusercontent.com" "$TEMP_ROOT/SHA256SUMS.txt" >/dev/null || fail "Sigstore verification failed. Do not install this package; report the issue at $SECURITY_URL."
    say "Sigstore verified the release manifest."
  else
    say "No Sigstore checksum bundle is attached; the HTTPS checksum verification will still run."
  fi
  if [ "$HAS_PROVENANCE_BUNDLE" = "1" ]; then
    command -v gh >/dev/null 2>&1 || fail "This release publishes GitHub build provenance, but gh is not installed. Install gh to verify it; the installer will not skip an available attestation."
    download_file "$RELEASES_URL/download/$RELEASE_TAG/minomeet-v${APP_VERSION}-provenance.sigstore.json" "$TEMP_ROOT/provenance.sigstore.json" || fail "Could not download the published provenance bundle."
  else
    say "No standalone GitHub provenance bundle is attached to this release."
  fi
}

confirm() {
  local question="$1" answer
  [ -r /dev/tty ] || return 1
  printf '\n  %s [y/N] ' "$question" >&2
  IFS= read -r answer < /dev/tty || return 1
  case "$answer" in y|Y|yes|YES|Yes) return 0 ;; *) return 1 ;; esac
}

verify_package() {
  local actual
  actual="$(sha256sum "$TEMP_ROOT/$ASSET_NAME" | awk '{print $1}')"
  [ "$actual" = "$EXPECTED_SHA256" ] || fail "SHA-256 mismatch for $ASSET_NAME. Do not open it; report the issue at $SECURITY_URL."
  say "SHA-256 verified for $ASSET_NAME."
  if [ "$HAS_PROVENANCE_BUNDLE" = "1" ]; then
    gh attestation verify "$TEMP_ROOT/$ASSET_NAME" --repo "$REPOSITORY" \
      --bundle "$TEMP_ROOT/provenance.sigstore.json" \
      --signer-workflow "$REPOSITORY/.github/workflows/release.yml" >/dev/null || fail "GitHub build provenance verification failed. Do not install this package; report the issue at $SECURITY_URL."
    say "GitHub verified the release workflow's build provenance."
  fi
  if [ "$FORMAT" = "deb" ]; then
    local package_name package_version package_arch
    package_name="$(dpkg-deb -f "$TEMP_ROOT/$ASSET_NAME" Package 2>/dev/null)" || fail "The verified download is not a readable Debian package."
    package_version="$(dpkg-deb -f "$TEMP_ROOT/$ASSET_NAME" Version 2>/dev/null)" || fail "The Debian package version cannot be read."
    package_arch="$(dpkg-deb -f "$TEMP_ROOT/$ASSET_NAME" Architecture 2>/dev/null)" || fail "The Debian package architecture cannot be read."
    [ "$package_name" = "minomeet" ] && [ "$package_arch" = "amd64" ] && [[ "$package_version" == "$APP_VERSION"* ]] || fail "The Debian package metadata does not match Minomeet $APP_VERSION for amd64."
    say "Debian package name, version, and architecture match the selected release."
  else
    [ -x "$TEMP_ROOT/$ASSET_NAME" ] || chmod 0755 "$TEMP_ROOT/$ASSET_NAME" || fail "The AppImage could not be marked executable in the private temporary folder."
    local description
    description="$(file -b "$TEMP_ROOT/$ASSET_NAME" 2>/dev/null)" || fail "The file utility could not inspect the downloaded AppImage."
    [[ "$description" == *"ELF 64-bit"*"x86-64"* ]] || fail "The download is not an x86_64 Linux executable. Do not install it; report the issue at $SECURITY_URL."
    say "AppImage is a 64-bit x86_64 Linux executable."
  fi
}

install_appimage() {
  local root="$HOME/.local/opt/minomeet" releases="$HOME/.local/opt/minomeet/releases"
  local bin="$HOME/.local/bin" launcher="$HOME/.local/bin/minomeet"
  local applications="$HOME/.local/share/applications" desktop="$HOME/.local/share/applications/minomeet.desktop"
  local version_dir="$HOME/.local/opt/minomeet/releases/$RELEASE_TAG"
  local target="$HOME/.local/opt/minomeet/releases/$RELEASE_TAG/Minomeet.AppImage"
  local stage="$HOME/.local/opt/minomeet/releases/$RELEASE_TAG/.Minomeet.AppImage.stage.$$"
  local backup="$HOME/.local/opt/minomeet/releases/$RELEASE_TAG/.Minomeet.AppImage.backup.$$"
  local link_stage="$HOME/.local/bin/.minomeet-link.$$" current_hash
  local desktop_stage="$HOME/.local/share/applications/.minomeet.desktop.$$" desktop_exec
  APPIMAGE_STAGE_PATH="$stage"
  APPIMAGE_BACKUP_PATH="$backup"
  APPIMAGE_ROLLBACK_TARGET="$target"
  APPIMAGE_LINK_STAGE_PATH="$link_stage"
  APPIMAGE_DESKTOP_STAGE_PATH="$desktop_stage"
  mkdir -p "$releases" "$bin" "$applications" || fail "Could not create per-user install directories under ~/.local."
  [ ! -L "$root" ] && [ ! -L "$releases" ] && [ ! -L "$applications" ] || fail "A Minomeet application directory is a symbolic link. Review it manually before continuing."
  if [ -L "$desktop" ] || { [ -e "$desktop" ] && ! grep -Fq 'X-MINOMEET-Managed=site-installer' "$desktop"; }; then
    fail "The desktop entry $desktop already exists and is not managed by this installer. Review it manually before continuing."
  fi
  if [ -L "$launcher" ]; then
    local existing_target managed_root
    existing_target="$(python3 -c 'import os,sys; print(os.path.realpath(sys.argv[1]))' "$launcher")" || fail "The existing Minomeet launcher cannot be resolved safely."
    managed_root="$(python3 -c 'import os,sys; print(os.path.realpath(sys.argv[1]))' "$root")" || fail "Could not resolve the per-user Minomeet install path."
    [[ "$existing_target" == "$managed_root/releases/"* ]] || fail "The existing Minomeet launcher points outside its managed install directory. Review it manually."
    [ -e "$launcher" ] || fail "The existing Minomeet launcher is broken. Review it manually before installing."
  elif [ -e "$launcher" ]; then
    fail "The launcher path $launcher already exists and is not a managed symlink. Move it yourself before installing."
  fi
  if [ -e "$version_dir" ] && { [ ! -d "$version_dir" ] || [ -L "$version_dir" ]; }; then
    fail "The release installation path $version_dir is not a directory. Review it manually."
  fi
  mkdir -p "$version_dir" || fail "Could not create the versioned install directory $version_dir."
  if [ -e "$target" ] || [ -L "$target" ]; then
    [ -f "$target" ] && [ ! -L "$target" ] || fail "The existing AppImage path is not a regular file. Review $target manually."
    current_hash="$(sha256sum "$target" | awk '{print $1}')"
    if [ "$current_hash" = "$EXPECTED_SHA256" ]; then
      say "The existing Minomeet $APP_VERSION AppImage already matches the verified release."
    else
      confirm "Replace the existing Minomeet $APP_VERSION AppImage at $target?" || fail "Installation cancelled; the existing files are unchanged."
      [ ! -e "$backup" ] || fail "A previous rollback file exists at $backup. Review it before continuing."
    fi
  fi
  if [ ! -f "$target" ] || [ "$(sha256sum "$target" | awk '{print $1}')" != "$EXPECTED_SHA256" ]; then
    install -m 0755 "$TEMP_ROOT/$ASSET_NAME" "$stage" || fail "Could not stage the verified AppImage."
    [ "$(sha256sum "$stage" | awk '{print $1}')" = "$EXPECTED_SHA256" ] || fail "The staged AppImage failed checksum verification."
    if [ -e "$target" ]; then
      mv "$target" "$backup" || fail "Could not preserve the existing verified AppImage for rollback."
    fi
    if ! mv "$stage" "$target"; then
      [ ! -e "$backup" ] || mv "$backup" "$target"
      fail "Could not place the verified AppImage in $version_dir; the previous file was restored where possible."
    fi
    if [ "$(sha256sum "$target" | awk '{print $1}')" != "$EXPECTED_SHA256" ]; then
      rm -f "$target"
      [ ! -e "$backup" ] || mv "$backup" "$target"
      fail "The installed AppImage failed checksum verification; the previous file was restored where possible."
    fi
    [ ! -e "$backup" ] || rm -f "$backup"
  fi
  ln -s "$target" "$link_stage" || fail "Could not stage the per-user launcher."
  python3 - "$link_stage" "$launcher" <<'PY' || fail "Could not update the per-user launcher. The verified AppImage remains at $target."
import os, sys
os.replace(sys.argv[1], sys.argv[2])
PY
  desktop_exec="${launcher//\\/\\\\}"
  desktop_exec="${desktop_exec//\"/\\\"}"
  cat > "$desktop_stage" <<DESKTOP
[Desktop Entry]
Type=Application
Name=Minomeet AI
Comment=Privacy-first local meeting assistant
Exec="$desktop_exec" %U
Icon=applications-multimedia
Terminal=false
Categories=AudioVideo;Office;Productivity;
X-MINOMEET-Managed=site-installer
DESKTOP
  chmod 0644 "$desktop_stage" || fail "Could not set safe permissions on the desktop entry."
  mv -f "$desktop_stage" "$desktop" || fail "Could not install the per-user desktop entry at $desktop."
  APPIMAGE_STAGE_PATH=""
  APPIMAGE_BACKUP_PATH=""
  APPIMAGE_ROLLBACK_TARGET=""
  APPIMAGE_LINK_STAGE_PATH=""
  APPIMAGE_DESKTOP_STAGE_PATH=""
  [ -z "${backup:-}" ] || rm -rf "$backup"
  say "Installed Minomeet $APP_VERSION to $target. Run it with: $launcher"
  case ":$PATH:" in *":$bin:"*) ;; *) say "Add $bin to PATH to run 'minomeet' from a terminal." ;; esac
}

install_deb() {
  command -v apt-get >/dev/null 2>&1 || fail "The DEB installer requires apt-get on Debian or Ubuntu. Choose --format appimage for other systems."
  confirm "Install the checksum-verified Minomeet $APP_VERSION DEB with sudo apt?" || fail "Installation cancelled; no system packages were changed."
  sudo apt-get install "$TEMP_ROOT/$ASSET_NAME" || fail "apt did not complete the Minomeet package install. Review its output; user data is unchanged."
  say "Installed Minomeet $APP_VERSION using apt. User meeting data remains in its existing location."
}

cleanup() {
  local exit_code="$?"
  trap - EXIT INT TERM HUP
  if [ "$exit_code" -ne 0 ] && [ -n "$APPIMAGE_BACKUP_PATH" ] && [ -e "$APPIMAGE_BACKUP_PATH" ]; then
    if [ -n "$APPIMAGE_ROLLBACK_TARGET" ] && [ -e "$APPIMAGE_ROLLBACK_TARGET" ]; then rm -f "$APPIMAGE_ROLLBACK_TARGET"; fi
    if mv "$APPIMAGE_BACKUP_PATH" "$APPIMAGE_ROLLBACK_TARGET"; then
      error "The interrupted installation was rolled back to the previous AppImage."
    else
      error "Automatic rollback failed. The previous AppImage is preserved at $APPIMAGE_BACKUP_PATH."
    fi
  fi
  [ -z "$APPIMAGE_STAGE_PATH" ] || [ ! -e "$APPIMAGE_STAGE_PATH" ] || rm -f "$APPIMAGE_STAGE_PATH"
  [ -z "$APPIMAGE_LINK_STAGE_PATH" ] || [ ! -e "$APPIMAGE_LINK_STAGE_PATH" ] || rm -f "$APPIMAGE_LINK_STAGE_PATH"
  [ -z "$APPIMAGE_DESKTOP_STAGE_PATH" ] || [ ! -e "$APPIMAGE_DESKTOP_STAGE_PATH" ] || rm -f "$APPIMAGE_DESKTOP_STAGE_PATH"
  [ -z "$TEMP_ROOT" ] || [ ! -d "$TEMP_ROOT" ] || rm -rf "$TEMP_ROOT"
  exit "$exit_code"
}

parse_arguments() {
  while [ "$#" -gt 0 ]; do
    case "$1" in
      --help|-h) usage; exit 0 ;;
      --version)
        if [ "$#" -gt 1 ] && [[ "$2" != --* ]]; then REQUESTED_VERSION="$2"; shift 2
        else printf 'Minomeet installer %s\n' "$INSTALLER_VERSION"; exit 0; fi ;;
      --app-version) [ "$#" -gt 1 ] || fail "--app-version requires a stable release tag."; REQUESTED_VERSION="$2"; shift 2 ;;
      --format) [ "$#" -gt 1 ] || fail "--format requires appimage or deb."; FORMAT="$2"; case "$FORMAT" in appimage|AppImage|APPIMAGE) FORMAT="appimage" ;; deb|DEB|Deb) FORMAT="deb" ;; *) fail "Unsupported format '$FORMAT'; choose appimage or deb." ;; esac; shift 2 ;;
      --check) CHECK_ONLY="1"; shift ;;
      --dry-run) DRY_RUN="1"; shift ;;
      --no-launch) NO_LAUNCH="1"; shift ;;
      *) fail "Unknown option '$1'. Run bash install-linux.sh --help for usage." ;;
    esac
  done
  if [ -n "$REQUESTED_VERSION" ]; then REQUESTED_VERSION="$(normalize_release_version "$REQUESTED_VERSION")" || fail "Use a stable release such as v0.1.30; prereleases are not installed."; fi
}

main() {
  local system_name architecture tool mode="install"
  parse_arguments "$@"
  [ "$CHECK_ONLY" = "1" ] && mode="check"
  [ "$DRY_RUN" = "1" ] && mode="dry-run"
  [ "$CHECK_ONLY" = "0" ] || [ "$DRY_RUN" = "0" ] || fail "Choose either --check or --dry-run, not both."
  printf '\n  Minomeet AI Installer %s\n  Official Linux x86_64 release installer\n' "$INSTALLER_VERSION"
  system_name="$(uname -s)"; architecture="$(uname -m)"
  [ "$system_name" = "Linux" ] || fail "This installer supports Linux only. Choose a platform at $INSTALL_GUIDE_URL."
  [ "$architecture" = "x86_64" ] || fail "This release installer supports x86_64 Linux only; detected $architecture. See $INSTALL_GUIDE_URL."
  for tool in curl python3 sha256sum awk uname file mktemp grep install ln mv; do command -v "$tool" >/dev/null 2>&1 || fail "Required utility '$tool' is missing."; done
  [ "$FORMAT" != "deb" ] || command -v dpkg-deb >/dev/null 2>&1 || fail "dpkg-deb is required for --format deb."
  [ "$FORMAT" != "deb" ] || [ "$mode" = "check" ] || command -v sudo >/dev/null 2>&1 || fail "sudo is required only for the optional --format deb installation."
  TEMP_ROOT="$(mktemp -d "${TMPDIR:-/tmp}/minomeet-linux-install.XXXXXX")" || fail "Could not create a private temporary directory."
  chmod 700 "$TEMP_ROOT"; trap cleanup EXIT; trap 'exit 130' INT; trap 'exit 143' TERM HUP
  progress "REQUIREMENTS" "Checking official release metadata and checksum."
  fetch_release
  if [ "$CHECK_ONLY" = "1" ]; then say "Check complete. No package was downloaded or installed."; exit 0; fi
  progress "DOWNLOAD" "Downloading $ASSET_NAME from the official GitHub release."
  download_file "$RELEASES_URL/download/$RELEASE_TAG/$ASSET_NAME" "$TEMP_ROOT/$ASSET_NAME" || fail "The package download failed or came from an unapproved HTTPS release host."
  progress "VERIFY" "Checking the package checksum, metadata, and any available build evidence."
  verify_package
  if [ "$DRY_RUN" = "1" ]; then say "Dry run succeeded. The package and available evidence are valid; no software was installed."; exit 0; fi
  if [ "$FORMAT" = "appimage" ]; then install_appimage; else install_deb; fi
  if [ "$NO_LAUNCH" = "0" ]; then say "Minomeet is installed. Launch it from your desktop application menu or with 'minomeet'."; fi
  printf '\n  Finished. Minomeet %s is installed.\n\n' "$APP_VERSION"
}

if [ "${BASH_SOURCE[0]:-$0}" = "$0" ]; then main "$@"; fi
