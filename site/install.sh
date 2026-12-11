#!/bin/bash
# Copyright (c) 2026 Muhammed Shareef M. MIT License, see LICENSE.
# SPDX-License-Identifier: MIT

set -euo pipefail
IFS=$'\n\t'

INSTALLER_VERSION="1.0.0"
MINIMUM_MACOS_VERSION="10.13"
MINIMUM_APPLE_SILICON_MACOS_VERSION="11.0"
REPOSITORY="shareefmx/Minomeet"
RELEASES_URL="https://github.com/shareefmx/Minomeet/releases"
INSTALL_GUIDE_URL="https://www.minomeet.in/download/"
SECURITY_URL="https://www.minomeet.in/security/"
TEMP_ROOT=""
MOUNT_POINT=""
MOUNTED="0"
ROLLBACK_PENDING="0"
ROLLBACK_DESTINATION=""
ROLLBACK_BACKUP_APP=""
DMG_PATH=""
MANIFEST_PATH=""
APP_BUNDLE=""
APP_VERSION=""
RELEASE_TAG=""
ASSET_NAME=""
ASSET_SIZE=""
HAS_SIGSTORE_BUNDLE="0"
HAS_PROVENANCE_BUNDLE="0"
EXPECTED_ARCH=""
MACOS_VERSION=""
ARM_CAPABLE="0"
ROSETTA_TRANSLATED="0"
ROSETTA_AVAILABLE="0"
REQUESTED_VERSION=""
GITHUB_API_CONFIG=""
DRY_RUN="0"
CHECK_ONLY="0"
NO_LAUNCH="0"

say() { printf '  %s\n' "$*"; }
progress() { printf '\n  [%s] %s\n' "$1" "$2"; }
error() { printf '\n  Error: %s\n' "$*" >&2; }
fail() { error "$*"; exit 1; }

usage() {
  cat <<'USAGE'
Minomeet macOS installer

Usage:
  bash install.sh [options]

Options:
  --help                 Show this help.
  --version              Show the installer version.
  --version vX.Y.Z       Install a specific stable release.
  --app-version vX.Y.Z    Same as --version vX.Y.Z.
  --arch aarch64|x64      Choose Apple Silicon or Intel when auto-detection
                         is not the desired choice. Intel on Apple Silicon
                         requires Rosetta 2; Apple Silicon requires macOS 11+.
  --check                Check macOS, utilities, release, asset, and checksum
                         availability without downloading the DMG.
  --dry-run              Download, verify, mount, and inspect the app without
                         installing or launching it.
  --no-launch            Install without offering to launch Minomeet.

The default install selects the native macOS architecture, verifies the
release SHA-256 manifest before mounting the DMG, and asks before replacing
an existing installation. If a release publishes a Sigstore or GitHub
attestation bundle, the corresponding verifier (cosign or gh) is required.
Settings, meetings, transcripts, models, and recordings are kept in their
existing user-data locations.

Downloads: https://www.minomeet.in/download/
Security:  https://www.minomeet.in/security/
USAGE
}

version_at_least() {
  awk -v actual="$1" -v minimum="$2" '
    BEGIN {
      actual_count = split(actual, actual_parts, ".")
      minimum_count = split(minimum, minimum_parts, ".")
      for (part = 1; part <= 3; part++) {
        actual_part = part <= actual_count ? actual_parts[part] + 0 : 0
        minimum_part = part <= minimum_count ? minimum_parts[part] + 0 : 0
        if (actual_part > minimum_part) exit 0
        if (actual_part < minimum_part) exit 1
      }
      exit 0
    }
  '
}

valid_release_version() {
  [[ "$1" =~ ^v?[0-9]+\.[0-9]+\.[0-9]+$ ]]
}

normalize_release_version() {
  local version="$1"
  valid_release_version "$version" || return 1
  case "$version" in
    v*) printf '%s\n' "$version" ;;
    *) printf 'v%s\n' "$version" ;;
  esac
}

valid_bearer_token() { [[ "$1" =~ ^[A-Za-z0-9._~+/-]+=*$ ]]; }

configure_github_api() {
  local api_token="${GITHUB_TOKEN:-${GH_TOKEN:-}}"
  GITHUB_API_CONFIG="$TEMP_ROOT/github-api.curlrc"
  : > "$GITHUB_API_CONFIG" || fail "Could not create private GitHub API request configuration."
  chmod 600 "$GITHUB_API_CONFIG"
  if [ -n "$api_token" ]; then
    valid_bearer_token "$api_token" || fail "The optional GitHub API token contains unsupported characters. Remove it from the environment and retry."
    printf 'header = "Authorization: Bearer %s"\n' "$api_token" > "$GITHUB_API_CONFIG" || fail "Could not create private GitHub API request configuration."
    chmod 600 "$GITHUB_API_CONFIG"
  fi
}

detect_architecture() {
  local native_arch
  native_arch="$(uname -m)"
  ARM_CAPABLE="$(sysctl -n hw.optional.arm64 2>/dev/null || printf '0')"
  ROSETTA_TRANSLATED="$(sysctl -n sysctl.proc_translated 2>/dev/null || printf '0')"
  ROSETTA_AVAILABLE="$ROSETTA_TRANSLATED"

  if [ -n "$ARCH_OVERRIDE" ]; then
    EXPECTED_ARCH="$ARCH_OVERRIDE"
  elif [ "$ARM_CAPABLE" = "1" ] || [ "$native_arch" = "arm64" ] || [ "$native_arch" = "aarch64" ]; then
    EXPECTED_ARCH="aarch64"
    if [ "$ROSETTA_TRANSLATED" = "1" ]; then
      say "Rosetta detected. Selecting the native Apple Silicon build; use --arch x64 to choose Intel instead."
    fi
  elif [ "$native_arch" = "x86_64" ]; then
    EXPECTED_ARCH="x64"
  else
    fail "Unsupported Mac architecture: $native_arch. Supported architectures are Apple Silicon (aarch64) and Intel (x64)."
  fi

  if [ "$ARM_CAPABLE" = "1" ] && [ "$EXPECTED_ARCH" = "x64" ] && [ "$ROSETTA_TRANSLATED" != "1" ]; then
    if command -v arch >/dev/null 2>&1 && arch -x86_64 /usr/bin/true >/dev/null 2>&1; then
      ROSETTA_AVAILABLE="1"
    else
      ROSETTA_AVAILABLE="0"
    fi
  fi

  say "Selected architecture: $EXPECTED_ARCH"
}

target_compatibility_supported() {
  local system_version="$1"
  local target_arch="$2"
  local arm_capable="$3"
  local rosetta_available="$4"
  case "$target_arch" in
    aarch64)
      [ "$arm_capable" = "1" ] && version_at_least "$system_version" "$MINIMUM_APPLE_SILICON_MACOS_VERSION"
      ;;
    x64)
      version_at_least "$system_version" "$MINIMUM_MACOS_VERSION" || return 1
      [ "$arm_capable" != "1" ] || [ "$rosetta_available" = "1" ]
      ;;
    *) return 1 ;;
  esac
}

check_target_compatibility() {
  if [ "$EXPECTED_ARCH" = "aarch64" ]; then
    [ "$ARM_CAPABLE" = "1" ] || fail "The Apple Silicon build requires an Apple Silicon Mac. Use --arch x64 only if the Mac can run the Intel build."
    version_at_least "$MACOS_VERSION" "$MINIMUM_APPLE_SILICON_MACOS_VERSION" || fail "The Apple Silicon build requires macOS $MINIMUM_APPLE_SILICON_MACOS_VERSION or newer; this Mac reports macOS $MACOS_VERSION."
  else
    version_at_least "$MACOS_VERSION" "$MINIMUM_MACOS_VERSION" || fail "The Intel build requires macOS $MINIMUM_MACOS_VERSION or newer; this Mac reports macOS $MACOS_VERSION."
    if [ "$ARM_CAPABLE" = "1" ] && [ "$ROSETTA_AVAILABLE" != "1" ]; then
      fail "The Intel build on Apple Silicon requires Rosetta 2. Install Rosetta or rerun the installer without --arch x64."
    fi
  fi
}

check_tools() {
  local mode="$1"
  local needs_launch="$2"
  local tool
  for tool in curl ruby shasum awk df mktemp uname sw_vers sysctl; do
    command -v "$tool" >/dev/null 2>&1 || fail "Required macOS utility '$tool' was not found. Install the Apple Command Line Tools, then retry."
  done
  if [ "$mode" != "check" ]; then
    for tool in hdiutil ditto codesign find; do
      command -v "$tool" >/dev/null 2>&1 || fail "Required macOS utility '$tool' was not found. Install the Apple Command Line Tools, then retry."
    done
    [ -x /usr/libexec/PlistBuddy ] || fail "The macOS PlistBuddy utility is missing. Update macOS or install the Apple Command Line Tools."
  fi
  if [ "$needs_launch" = "1" ]; then
    command -v open >/dev/null 2>&1 || fail "The macOS 'open' utility was not found. Install the Apple Command Line Tools, then retry."
  fi
}

check_macos() {
  local system_name
  system_name="$(uname -s)"
  [ "$system_name" = "Darwin" ] || fail "This installer supports macOS only. Choose an official Windows or Linux installer at $INSTALL_GUIDE_URL."
  MACOS_VERSION="$(sw_vers -productVersion)"
  [[ "$MACOS_VERSION" =~ ^[0-9]+(\.[0-9]+){1,2}$ ]] || fail "Could not read the macOS version from sw_vers."
  version_at_least "$MACOS_VERSION" "$MINIMUM_MACOS_VERSION" || fail "Minomeet requires macOS $MINIMUM_MACOS_VERSION or newer; this Mac reports macOS $MACOS_VERSION."
}

validate_https_url() {
  local url="$1"
  local accepted_hosts="$2"
  ruby -ruri -e '
    uri = URI.parse(ARGV[0])
    allowed = ARGV[1].split(",")
    abort "untrusted download host" unless uri.scheme == "https" && allowed.include?(uri.host)
  ' "$url" "$accepted_hosts" >/dev/null 2>&1
}

download_metadata() {
  local url="$1"
  local output="$2"
  local effective_url
  effective_url="$(curl --silent --show-error --fail --location --retry 2 --retry-delay 1 \
    --connect-timeout 10 --max-time 45 --proto '=https' --proto-redir '=https' \
    --config "$GITHUB_API_CONFIG" \
    --header 'Accept: application/vnd.github+json' --output "$output" \
    --write-out '%{url_effective}' "$url")" || return 1
  validate_https_url "$effective_url" "api.github.com" || return 1
}

download_release_file() {
  local url="$1"
  local output="$2"
  local effective_url
  progress "DOWNLOAD" "Downloading $(basename "$output") from the official GitHub release."
  effective_url="$(curl --show-error --fail --location --retry 2 --retry-delay 1 \
    --connect-timeout 10 --max-time 600 --proto '=https' --proto-redir '=https' \
    --progress-bar --output "$output" --write-out '%{url_effective}' "$url")" || return 1
  validate_https_url "$effective_url" "github.com,release-assets.githubusercontent.com,objects.githubusercontent.com" || return 1
}

parse_release_metadata() {
  local json_path="$1"
  local expected_arch="$2"
  local requested_tag="$3"
  ruby -rjson -e '
    path, arch, requested = ARGV
    release = JSON.parse(File.read(path))
    abort "GitHub did not return a release object" unless release.is_a?(Hash)
    tag = release["tag_name"]
    abort "The release tag is invalid" unless tag.is_a?(String) && tag =~ /\Av?[0-9]+\.[0-9]+\.[0-9]+\z/
    abort "GitHub returned a draft or prerelease" if release["draft"] || release["prerelease"]
    abort "The requested version was not found" if !requested.empty? && tag != requested
    version = tag.sub(/\Av/, "")
    expected = "Minomeet_#{version}_#{arch}.dmg"
    assets = release["assets"]
    abort "The release asset list is missing" unless assets.is_a?(Array)
    app = assets.select { |item| item.is_a?(Hash) && item["name"] == expected }
    manifest = assets.select { |item| item.is_a?(Hash) && item["name"] == "SHA256SUMS.txt" }
    abort "Expected exactly one #{expected}" unless app.length == 1 && app[0]["size"].to_i > 0
    abort "Expected exactly one SHA256SUMS.txt" unless manifest.length == 1
    prefix = "https://github.com/shareefmx/Minomeet/releases/download/#{tag}/"
    abort "The DMG URL does not match the official repository release path" unless app[0]["browser_download_url"] == prefix + expected
    abort "The checksum URL does not match the official repository release path" unless manifest[0]["browser_download_url"] == prefix + "SHA256SUMS.txt"
    names = assets.map { |item| item.is_a?(Hash) ? item["name"] : nil }
    cosign_bundle = names.include?("SHA256SUMS.txt.sigstore.json") ? "1" : "0"
    provenance = names.include?("minomeet-v#{version}-provenance.sigstore.json") ? "1" : "0"
    puts [tag, version, app[0]["size"].to_i, cosign_bundle, provenance].join("\t")
  ' "$json_path" "$expected_arch" "$requested_tag"
}

read_manifest_checksum() {
  local manifest="$1"
  local asset_name="$2"
  ruby -e '
    file, name = ARGV
    matches = File.readlines(file).map(&:chomp).map do |line|
      line.match(/\A([0-9a-fA-F]{64})[ \t]+\*?#{Regexp.escape(name)}\z/)
    end.compact
    abort "Expected exactly one checksum for #{name}" unless matches.length == 1
    puts matches[0][1].downcase
  ' "$manifest" "$asset_name"
}

check_free_space() {
  local path="$1"
  local size_bytes="$2"
  local available_kb required_kb
  available_kb="$(df -Pk "$path" | awk 'END { print $4 }')"
  [[ "$available_kb" =~ ^[0-9]+$ ]] || fail "Could not determine free disk space for $path."
  required_kb=$(( (size_bytes * 2 + 1023) / 1024 + 102400 ))
  [ "$available_kb" -ge "$required_kb" ] || fail "Not enough free space on $(df -Pk "$path" | awk 'END { print $NF }'): need about $((required_kb / 1024)) MB for the download and safe installation staging."
  say "Available space is sufficient for the download and staged app copy."
}

fetch_release() {
  local api_url
  local request_tag=""
  local release_api="$TEMP_ROOT/release.json"
  local release_metadata
  configure_github_api
  if [ -n "$REQUESTED_VERSION" ]; then
    request_tag="$(normalize_release_version "$REQUESTED_VERSION")" || fail "Invalid version '$REQUESTED_VERSION'. Use a stable tag such as v0.1.30."
    api_url="https://api.github.com/repos/$REPOSITORY/releases/tags/$request_tag"
  else
    api_url="https://api.github.com/repos/$REPOSITORY/releases/latest"
  fi

  progress "RELEASE" "Checking GitHub for the latest stable Minomeet release."
  download_metadata "$api_url" "$release_api" || fail "Could not read the official release metadata. Check your network connection or GitHub API rate limit, then retry."
  release_metadata="$(parse_release_metadata "$release_api" "$EXPECTED_ARCH" "$request_tag")" || fail "The selected release is a draft, prerelease, or does not contain the expected $EXPECTED_ARCH DMG and checksum manifest. See $RELEASES_URL."
  IFS=$'\t' read -r RELEASE_TAG APP_VERSION ASSET_SIZE HAS_SIGSTORE_BUNDLE HAS_PROVENANCE_BUNDLE <<< "$release_metadata"
  ASSET_NAME="Minomeet_${APP_VERSION}_${EXPECTED_ARCH}.dmg"
  MANIFEST_PATH="$TEMP_ROOT/SHA256SUMS.txt"
  say "Selected stable release $RELEASE_TAG ($EXPECTED_ARCH), DMG size $((ASSET_SIZE / 1024 / 1024)) MB."

  progress "VERIFY" "Fetching the release SHA-256 manifest."
  download_release_file "$RELEASES_URL/download/$RELEASE_TAG/SHA256SUMS.txt" "$MANIFEST_PATH" || fail "Could not download the official SHA-256 manifest over HTTPS."
  EXPECTED_SHA256="$(read_manifest_checksum "$MANIFEST_PATH" "$ASSET_NAME")" || fail "The checksum manifest is missing one exact entry for $ASSET_NAME. Installation stopped."
  [[ "$EXPECTED_SHA256" =~ ^[0-9a-f]{64}$ ]] || fail "The release checksum is malformed. Installation stopped."
  say "The manifest contains one valid SHA-256 entry for $ASSET_NAME."

  if [ "$HAS_SIGSTORE_BUNDLE" = "1" ]; then
    if ! command -v cosign >/dev/null 2>&1; then
      fail "This release publishes a Sigstore checksum bundle, but cosign is not installed. Install cosign from https://docs.sigstore.dev/cosign/system_config/ or use the manual verification guide; the installer will not skip an available signature."
    fi
    progress "VERIFY" "Verifying the SHA-256 manifest's Sigstore signature."
    SIGSTORE_PATH="$TEMP_ROOT/SHA256SUMS.txt.sigstore.json"
    download_release_file "$RELEASES_URL/download/$RELEASE_TAG/SHA256SUMS.txt.sigstore.json" "$SIGSTORE_PATH" || fail "Could not download the published Sigstore bundle."
    cosign verify-blob --bundle "$SIGSTORE_PATH" \
      --certificate-identity-regexp "^https://github\\.com/$REPOSITORY/\\.github/workflows/release\\.yml@" \
      --certificate-oidc-issuer "https://token.actions.githubusercontent.com" "$MANIFEST_PATH" >/dev/null || fail "Sigstore verification failed. Do not install this release. Report the issue at $SECURITY_URL."
    say "Sigstore verified the release manifest against the Minomeet release workflow."
  else
    say "No Sigstore checksum bundle is attached to this release; the required HTTPS checksum check will still run."
  fi
  if [ "$HAS_PROVENANCE_BUNDLE" = "1" ]; then
    command -v gh >/dev/null 2>&1 || fail "This release publishes a GitHub provenance bundle, but the GitHub CLI is not installed. Install gh from https://cli.github.com/ to verify it; the installer will not skip an available attestation."
    PROVENANCE_PATH="$TEMP_ROOT/minomeet-v${APP_VERSION}-provenance.sigstore.json"
    download_release_file "$RELEASES_URL/download/$RELEASE_TAG/minomeet-v${APP_VERSION}-provenance.sigstore.json" "$PROVENANCE_PATH" || fail "Could not download the published provenance bundle."
  else
    say "No standalone GitHub provenance bundle is attached to this release."
  fi
}

verify_download_checksum() {
  local actual_sha256
  actual_sha256="$(shasum -a 256 "$DMG_PATH" | awk '{ print $1 }')"
  [ "$actual_sha256" = "$EXPECTED_SHA256" ] || fail "SHA-256 mismatch for $ASSET_NAME. Do not open it; report the issue at $SECURITY_URL."
  say "SHA-256 verified for $ASSET_NAME."
}

verify_provenance() {
  if [ "$HAS_PROVENANCE_BUNDLE" = "1" ]; then
    progress "VERIFY" "Verifying GitHub build provenance for the downloaded DMG."
    gh attestation verify "$DMG_PATH" --repo "$REPOSITORY" --bundle "$PROVENANCE_PATH" \
      --signer-workflow "$REPOSITORY/.github/workflows/release.yml" >/dev/null || fail "GitHub provenance verification failed. Do not install this release. Report the issue at $SECURITY_URL."
    say "GitHub verified the release workflow's build provenance."
  fi
}

inspect_dmg() {
  local plist bundle_id bundle_version
  MOUNT_POINT="$TEMP_ROOT/mount"
  mkdir -p "$MOUNT_POINT"
  progress "INSPECT" "Mounting the checksum-verified DMG read-only and checking the Minomeet app bundle."
  hdiutil attach -readonly -nobrowse -mountpoint "$MOUNT_POINT" "$DMG_PATH" >/dev/null || fail "The verified download is not a mountable DMG. Do not install it; report the release issue at $SECURITY_URL."
  MOUNTED="1"
  APP_BUNDLE="$(find "$MOUNT_POINT" -type d -name 'Minomeet.app' -prune -print -quit)"
  [ -n "$APP_BUNDLE" ] || fail "The DMG does not contain Minomeet.app. Installation stopped."
  plist="$APP_BUNDLE/Contents/Info.plist"
  [ -f "$plist" ] || fail "Minomeet.app is missing its Info.plist. Installation stopped."
  bundle_id="$(/usr/libexec/PlistBuddy -c 'Print :CFBundleIdentifier' "$plist" 2>/dev/null)" || fail "Could not read the app bundle identifier."
  [ "$bundle_id" = "ai.minomeet.desktop" ] || fail "The downloaded app bundle has an unexpected identifier ($bundle_id)."
  bundle_version="$(/usr/libexec/PlistBuddy -c 'Print :CFBundleShortVersionString' "$plist" 2>/dev/null)" || fail "Could not read the app version."
  [ "$bundle_version" = "$APP_VERSION" ] || fail "The DMG contains version $bundle_version, but the release tag is $RELEASE_TAG."
  codesign --verify --deep --strict "$APP_BUNDLE" >/dev/null || fail "The app bundle signature is invalid. Do not install it; report the release issue at $SECURITY_URL."
  say "Bundle identifier, version $bundle_version, and ad-hoc code signature are valid. This signature does not mean Apple has notarized the app."
}

unmount_dmg() {
  if [ "$MOUNTED" = "1" ]; then
    hdiutil detach "$MOUNT_POINT" >/dev/null || fail "Could not safely unmount the verified DMG at $MOUNT_POINT."
    MOUNTED="0"
  fi
}

confirm() {
  local question="$1"
  local answer
  [ -r /dev/tty ] || return 1
  printf '\n  %s [y/N] ' "$question" >&2
  IFS= read -r answer < /dev/tty || return 1
  case "$answer" in
    y|Y|yes|YES|Yes) return 0 ;;
    *) return 1 ;;
  esac
}

move_path() { mv "$1" "$2"; }
copy_app_bundle() { ditto "$1" "$2"; }
remove_tree() { rm -rf "$1"; }

validate_app_bundle() {
  local app="$1"
  local expected_version="$2"
  local plist bundle_id bundle_version
  [ -d "$app" ] || return 1
  plist="$app/Contents/Info.plist"
  [ -f "$plist" ] || return 1
  bundle_id="$(/usr/libexec/PlistBuddy -c 'Print :CFBundleIdentifier' "$plist" 2>/dev/null)" || return 1
  bundle_version="$(/usr/libexec/PlistBuddy -c 'Print :CFBundleShortVersionString' "$plist" 2>/dev/null)" || return 1
  [ "$bundle_id" = "ai.minomeet.desktop" ] && [ "$bundle_version" = "$expected_version" ] || return 1
  codesign --verify --deep --strict "$app" >/dev/null 2>&1
}

choose_destination() {
  local user_apps="$HOME/Applications"
  local system_apps="/Applications"
  if [ -d "$user_apps/Minomeet.app" ]; then
    APP_DESTINATION="$user_apps/Minomeet.app"
  elif [ -d "$system_apps/Minomeet.app" ] && [ ! -w "$system_apps" ]; then
    say "An existing system-wide installation is present and will not be changed without write access."
    confirm "Install a separate per-user copy in $user_apps?" || fail "Installation cancelled; the existing app and all user data are unchanged."
    APP_DESTINATION="$user_apps/Minomeet.app"
  elif [ -d "$system_apps" ] && [ -w "$system_apps" ]; then
    APP_DESTINATION="$system_apps/Minomeet.app"
  else
    APP_DESTINATION="$user_apps/Minomeet.app"
  fi
  APP_PARENT="$(dirname "$APP_DESTINATION")"
  mkdir -p "$APP_PARENT" || fail "Could not create the Applications folder at $APP_PARENT. Choose a writable Applications folder and retry."
  [ -w "$APP_PARENT" ] || fail "No write permission for $APP_PARENT. No administrator privileges were requested."
  say "Installation location: $APP_DESTINATION"
}

install_app_bundle() {
  local source_app="$1"
  local destination="$2"
  local expected_version="$3"
  local parent stage_dir staged_app backup_dir backup_app had_existing="0"
  parent="$(dirname "$destination")"
  if [ -L "$destination" ]; then
    fail "The existing app path is a symbolic link. Review it manually before installing."
  fi
  if [ -e "$destination" ]; then
    [ -d "$destination" ] || fail "The existing Minomeet destination is not an app directory. Review $destination manually."
    say "Existing installation: $destination"
    say "Meeting data, preferences, models, Keychain entries, and recordings are stored outside the app and will not be changed."
    confirm "Replace this Minomeet app with version $expected_version?" || fail "Installation cancelled; the existing app and user data are unchanged."
    had_existing="1"
  fi

  stage_dir="$(mktemp -d "$parent/.minomeet-install.XXXXXX")" || fail "Could not create a safe staging directory in $parent."
  staged_app="$stage_dir/Minomeet.app"
  progress "INSTALL" "Copying Minomeet into a temporary Applications staging folder."
  copy_app_bundle "$source_app" "$staged_app" || { remove_tree "$stage_dir"; fail "Could not copy the app into the staging folder. The existing app is unchanged."; }
  validate_app_bundle "$staged_app" "$expected_version" || { remove_tree "$stage_dir"; fail "The staged app failed bundle or signature verification. The existing app is unchanged."; }

  if [ "$had_existing" = "1" ]; then
    backup_dir="$(mktemp -d "$parent/.minomeet-backup.XXXXXX")" || { remove_tree "$stage_dir"; fail "Could not create a rollback location; the existing app is unchanged."; }
    backup_app="$backup_dir/Minomeet.app"
    if ! move_path "$destination" "$backup_app"; then
      remove_tree "$stage_dir"
      remove_tree "$backup_dir"
      fail "Could not move the existing app into its rollback location. No replacement was made."
    fi
  else
    backup_dir=""
    backup_app=""
  fi

  ROLLBACK_DESTINATION="$destination"
  ROLLBACK_BACKUP_APP="$backup_app"
  ROLLBACK_PENDING="1"
  if ! move_path "$staged_app" "$destination"; then
    if [ "$had_existing" = "1" ] && [ -d "$backup_app" ]; then
      if move_path "$backup_app" "$destination"; then
        remove_tree "$backup_dir"
        ROLLBACK_PENDING="0"
        ROLLBACK_DESTINATION=""
        ROLLBACK_BACKUP_APP=""
      else
        error "Automatic rollback failed. The previous app is preserved at $backup_app."
      fi
    fi
    remove_tree "$stage_dir"
    fail "Could not move the verified app into place. The previous installation was restored where possible."
  fi

  if ! validate_app_bundle "$destination" "$expected_version"; then
    remove_tree "$destination"
    if [ "$had_existing" = "1" ] && [ -d "$backup_app" ]; then
      if move_path "$backup_app" "$destination"; then
        remove_tree "$backup_dir"
        ROLLBACK_PENDING="0"
        ROLLBACK_DESTINATION=""
        ROLLBACK_BACKUP_APP=""
      else
        error "Automatic rollback failed. The previous app is preserved at $backup_app."
      fi
    elif [ "$had_existing" = "0" ]; then
      ROLLBACK_PENDING="0"
      ROLLBACK_DESTINATION=""
    fi
    remove_tree "$stage_dir"
    fail "The installed app failed its post-copy verification. The previous installation was restored where possible."
  fi

  ROLLBACK_PENDING="0"
  ROLLBACK_DESTINATION=""
  ROLLBACK_BACKUP_APP=""
  if [ "$had_existing" = "1" ]; then
    remove_tree "$backup_dir" || say "The verified update succeeded, but the old app backup remains at $backup_dir. You can remove that backup after confirming Minomeet opens."
  fi
  remove_tree "$stage_dir"
  say "Installed and verified Minomeet $expected_version at $destination."
}

cleanup() {
  local exit_code="$?"
  trap - EXIT INT TERM HUP
  if [ "$ROLLBACK_PENDING" = "1" ] && [ -n "$ROLLBACK_DESTINATION" ]; then
    if [ -n "$ROLLBACK_BACKUP_APP" ] && [ -d "$ROLLBACK_BACKUP_APP" ]; then
      if [ -e "$ROLLBACK_DESTINATION" ] || [ -L "$ROLLBACK_DESTINATION" ]; then
        remove_tree "$ROLLBACK_DESTINATION" || error "Could not remove the incomplete app at $ROLLBACK_DESTINATION. The previous version remains at $ROLLBACK_BACKUP_APP."
      fi
      if [ ! -e "$ROLLBACK_DESTINATION" ] && move_path "$ROLLBACK_BACKUP_APP" "$ROLLBACK_DESTINATION"; then
        error "Interrupted installation was rolled back to the previous Minomeet app."
      else
        error "Interrupted installation needs manual rollback. The previous app is preserved at $ROLLBACK_BACKUP_APP."
      fi
    elif [ -e "$ROLLBACK_DESTINATION" ] || [ -L "$ROLLBACK_DESTINATION" ]; then
      remove_tree "$ROLLBACK_DESTINATION" || error "Could not remove the incomplete app at $ROLLBACK_DESTINATION."
    fi
  fi
  if [ "$MOUNTED" = "1" ] && [ -n "$MOUNT_POINT" ]; then
    hdiutil detach "$MOUNT_POINT" >/dev/null 2>&1 || error "The DMG remains mounted at $MOUNT_POINT; eject it in Finder after resolving the issue."
  fi
  if [ -n "$TEMP_ROOT" ] && [ -d "$TEMP_ROOT" ]; then
    rm -rf "$TEMP_ROOT"
  fi
  exit "$exit_code"
}

parse_arguments() {
  ARCH_OVERRIDE=""
  while [ "$#" -gt 0 ]; do
    case "$1" in
      --help|-h) usage; exit 0 ;;
      --version)
        if [ "$#" -gt 1 ] && [[ "$2" != --* ]]; then
          REQUESTED_VERSION="$2"
          shift 2
        else
          printf 'Minomeet installer %s\n' "$INSTALLER_VERSION"
          exit 0
        fi
        ;;
      --app-version)
        [ "$#" -gt 1 ] || fail "--app-version requires a stable release tag such as v0.1.30."
        REQUESTED_VERSION="$2"
        shift 2
        ;;
      --arch)
        [ "$#" -gt 1 ] || fail "--arch requires aarch64 or x64."
        case "$2" in
          aarch64|arm64) ARCH_OVERRIDE="aarch64" ;;
          x64|x86_64) ARCH_OVERRIDE="x64" ;;
          *) fail "Unsupported --arch value '$2'. Use aarch64 or x64." ;;
        esac
        shift 2
        ;;
      --check) CHECK_ONLY="1"; shift ;;
      --dry-run) DRY_RUN="1"; shift ;;
      --no-launch) NO_LAUNCH="1"; shift ;;
      *) fail "Unknown option '$1'. Run bash install.sh --help for usage." ;;
    esac
  done
  if [ -n "$REQUESTED_VERSION" ]; then
    REQUESTED_VERSION="$(normalize_release_version "$REQUESTED_VERSION")" || fail "Use a stable release tag such as v0.1.30; prereleases are not installed."
  fi
}

main() {
  local mode="install"
  parse_arguments "$@"
  [ "$CHECK_ONLY" = "1" ] && mode="check"
  [ "$DRY_RUN" = "1" ] && mode="dry-run"
  if [ "$CHECK_ONLY" = "1" ] && [ "$DRY_RUN" = "1" ]; then
    fail "Choose either --check or --dry-run, not both."
  fi

  printf '\n  Minomeet AI Installer %s\n  Official macOS release installer\n' "$INSTALLER_VERSION"
  command -v uname >/dev/null 2>&1 || fail "Could not identify this platform because uname is missing."
  [ "$(uname -s)" = "Darwin" ] || fail "This installer supports macOS only. Choose an official Windows or Linux installer at $INSTALL_GUIDE_URL."
  check_tools "$mode" "$([ "$mode" = "install" ] && [ "$NO_LAUNCH" = "0" ] && printf '1' || printf '0')"
  check_macos
  detect_architecture
  check_target_compatibility

  TEMP_ROOT="$(mktemp -d "${TMPDIR:-/tmp}/minomeet-install.XXXXXX")" || fail "Could not create a private temporary directory."
  chmod 700 "$TEMP_ROOT"
  trap cleanup EXIT
  trap 'exit 130' INT
  trap 'exit 143' TERM HUP

  progress "REQUIREMENTS" "Checking disk space and official release metadata."
  fetch_release
  if [ "$CHECK_ONLY" = "1" ]; then
    say "Check complete. No DMG was downloaded, mounted, installed, or launched."
    say "Release notes: $RELEASES_URL/tag/$RELEASE_TAG"
    exit 0
  fi

  check_free_space "$TEMP_ROOT" "$ASSET_SIZE"
  DMG_PATH="$TEMP_ROOT/$ASSET_NAME"
  download_release_file "$RELEASES_URL/download/$RELEASE_TAG/$ASSET_NAME" "$DMG_PATH" || fail "The DMG download failed or did not come from an approved HTTPS release host. Retry later or use $RELEASES_URL."
  [ -s "$DMG_PATH" ] || fail "The downloaded DMG is empty."
  verify_download_checksum
  verify_provenance
  inspect_dmg

  if [ "$DRY_RUN" = "1" ]; then
    unmount_dmg
    say "Dry run succeeded. The release checksum and DMG contents are valid; no app was installed or launched."
    exit 0
  fi

  choose_destination
  check_free_space "$APP_PARENT" "$ASSET_SIZE"
  install_app_bundle "$APP_BUNDLE" "$APP_DESTINATION" "$APP_VERSION"
  unmount_dmg

  printf '\n  First launch: macOS may ask you to approve this independently developed app in System Settings > Privacy & Security > Open Anyway. Read the warning and proceed only after verifying the official release. If macOS reports malware, an invalid signature, a damaged app, or an integrity problem, stop and report it: %s\n' "$SECURITY_URL"
  printf '  Your settings, meetings, transcripts, models, Keychain entries, and recordings remain in their existing user-data locations.\n'
  if [ "$NO_LAUNCH" = "1" ]; then
    printf '  To open it later: open -a %q\n' "$APP_DESTINATION"
  elif confirm "Launch Minomeet now?"; then
    progress "LAUNCH" "Opening Minomeet. macOS may show its normal first-launch approval prompt."
    open -a "$APP_DESTINATION" || say "Installation succeeded, but Minomeet did not launch. Open it from $APP_DESTINATION or see $INSTALL_GUIDE_URL."
  else
    say "Minomeet is installed and ready to open from $APP_DESTINATION."
  fi
  printf '\n  Finished. Minomeet %s is installed at %s.\n\n' "$APP_VERSION" "$APP_DESTINATION"
}

if [ "${BASH_SOURCE[0]:-$0}" = "$0" ]; then
  main "$@"
fi
