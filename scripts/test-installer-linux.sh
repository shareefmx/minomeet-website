#!/usr/bin/env bash
# Copyright (c) 2026 Seif Hashish. MIT License, see LICENSE.
# SPDX-License-Identifier: MIT

set -euo pipefail
root="$(cd "$(dirname "$0")/.." && pwd)"
temp_root="$(mktemp -d "${TMPDIR:-/tmp}/minomeet-linux-installer-tests.XXXXXX")"
passed=0
failed=0

# shellcheck source=site/install-linux.sh
source "$root/site/install-linux.sh"
cleanup() { rm -rf "$temp_root"; }
trap cleanup EXIT

pass() { passed=$((passed + 1)); printf 'PASS %s\n' "$1"; }
fail_test() { failed=$((failed + 1)); printf 'FAIL %s\n' "$1"; }
assert_success() { local name="$1"; shift; if "$@"; then pass "$name"; else fail_test "$name"; fi; }
assert_failure() { local name="$1"; shift; if "$@"; then fail_test "$name"; else pass "$name"; fi; }
confirm() { [ "$TEST_CONFIRM" = "yes" ]; }

test_manifest_checksum() { [ "$(read_manifest_checksum "$temp_root/good.txt" "Minomeet_0.1.30_amd64.AppImage")" = "0123456789abcdef0123456789abcdef0123456789abcdef0123456789abcdef" ]; }
test_normalize_version() { [ "$(normalize_release_version "0.1.30")" = "v0.1.30" ] && [ "$(normalize_release_version "v0.1.30")" = "v0.1.30" ]; }
test_duplicate_checksum() { read_manifest_checksum "$temp_root/duplicate.txt" "Minomeet_0.1.30_amd64.AppImage" >/dev/null 2>&1; }
test_metadata_appimage() { [ "$(parse_release_metadata "$temp_root/release.json" appimage "")" = "$(printf 'v0.1.30\t0.1.30\t1000\t0\t1\tMinomeet_0.1.30_amd64.AppImage')" ]; }
test_metadata_deb() { [[ "$(parse_release_metadata "$temp_root/release.json" deb "")" == *$'\tMinomeet_0.1.30_amd64.deb' ]]; }
test_prerelease() { parse_release_metadata "$temp_root/prerelease.json" appimage "" >/dev/null 2>&1; }
test_wrong_url() { parse_release_metadata "$temp_root/wrong-url.json" appimage "" >/dev/null 2>&1; }
test_wrong_architecture() { parse_release_metadata "$temp_root/wrong-arch.json" appimage "" >/dev/null 2>&1; }
test_install_appimage() {
  HOME="$temp_root/home with spaces"
  TEMP_ROOT="$temp_root/package"
  mkdir -p "$HOME/.local/share/ai.minomeet.desktop" "$TEMP_ROOT"
  printf 'meeting data stays\n' > "$HOME/.local/share/ai.minomeet.desktop/meeting_minutes.sqlite"
  printf '#!/bin/sh\necho verified-appimage\n' > "$TEMP_ROOT/Minomeet_0.1.30_amd64.AppImage"
  chmod 755 "$TEMP_ROOT/Minomeet_0.1.30_amd64.AppImage"
  ASSET_NAME="Minomeet_0.1.30_amd64.AppImage"
  APP_VERSION="0.1.30"
  RELEASE_TAG="v0.1.30"
  EXPECTED_SHA256="$(sha256sum "$TEMP_ROOT/$ASSET_NAME" | awk '{print $1}')"
  # shellcheck disable=SC2329 # install_appimage resolves mv dynamically.
  mv() { if [ "$1" = "-Tf" ]; then shift; command mv -f "$@"; else command mv "$@"; fi; }
  install_appimage >/dev/null
  grep -Fq "Exec=\"$HOME/.local/bin/minomeet\" %U" "$HOME/.local/share/applications/minomeet.desktop" || return 1
  install_appimage >/dev/null
  printf 'changed local file\n' > "$HOME/.local/opt/minomeet/releases/v0.1.30/Minomeet.AppImage"
  local changed_hash
  changed_hash="$(sha256sum "$HOME/.local/opt/minomeet/releases/v0.1.30/Minomeet.AppImage" | awk '{print $1}')"
  if (TEST_CONFIRM=no; install_appimage >/dev/null 2>&1); then return 1; fi
  [ "$(sha256sum "$HOME/.local/opt/minomeet/releases/v0.1.30/Minomeet.AppImage" | awk '{print $1}')" = "$changed_hash" ] || return 1
  TEST_CONFIRM=yes
  install_appimage >/dev/null
  unset -f mv
  [ -L "$HOME/.local/bin/minomeet" ] && [ "$(readlink "$HOME/.local/bin/minomeet")" = "$HOME/.local/opt/minomeet/releases/v0.1.30/Minomeet.AppImage" ] && [ -f "$HOME/.local/share/applications/minomeet.desktop" ] && grep -Fq 'Exec="' "$HOME/.local/share/applications/minomeet.desktop" && [ "$(cat "$HOME/.local/share/ai.minomeet.desktop/meeting_minutes.sqlite")" = "meeting data stays" ]
}
test_rejects_non_linux_host() {
  mkdir -p "$temp_root/mock-bin"
  cat > "$temp_root/mock-bin/uname" <<'EOF'
#!/bin/sh
if [ "$1" = "-s" ]; then printf 'Darwin\n'; else printf 'arm64\n'; fi
EOF
  chmod +x "$temp_root/mock-bin/uname"
  PATH="$temp_root/mock-bin:$PATH" bash "$root/site/install-linux.sh" --check >/dev/null 2>&1
}

printf 'Minomeet Linux installer tests\n'
assert_success "stable version tags normalize with v prefix" test_normalize_version
assert_success "RFC 6750 bearer tokens with punctuation are accepted" valid_bearer_token 'ghs_example.token~+/=='
assert_failure "bearer tokens containing header injection are rejected" valid_bearer_token $'token\r\nInjected: true'
assert_failure "prerelease version is rejected" valid_release_version v0.1.31-rc.1
assert_success "official HTTPS GitHub URLs are accepted" validate_https_url https://github.com/shareefmx/Minomeet/releases github.com
assert_failure "plain HTTP URLs are rejected" validate_https_url http://github.com/shareefmx/Minomeet/releases github.com
assert_failure "untrusted HTTPS hosts are rejected" validate_https_url https://example.invalid/release github.com

printf '0123456789abcdef0123456789abcdef0123456789abcdef0123456789abcdef  Minomeet_0.1.30_amd64.AppImage\n' > "$temp_root/good.txt"
cp "$temp_root/good.txt" "$temp_root/duplicate.txt"
cat "$temp_root/good.txt" >> "$temp_root/duplicate.txt"
assert_success "exact package checksum is read from the manifest" test_manifest_checksum
assert_failure "duplicate checksum entries are rejected" test_duplicate_checksum

cat > "$temp_root/release.json" <<'JSON'
{"tag_name":"v0.1.30","draft":false,"prerelease":false,"assets":[{"name":"Minomeet_0.1.30_amd64.AppImage","size":1000,"browser_download_url":"https://github.com/shareefmx/Minomeet/releases/download/v0.1.30/Minomeet_0.1.30_amd64.AppImage"},{"name":"Minomeet_0.1.30_amd64.deb","size":1000,"browser_download_url":"https://github.com/shareefmx/Minomeet/releases/download/v0.1.30/Minomeet_0.1.30_amd64.deb"},{"name":"SHA256SUMS.txt","size":565,"browser_download_url":"https://github.com/shareefmx/Minomeet/releases/download/v0.1.30/SHA256SUMS.txt"},{"name":"minomeet-v0.1.30-provenance.sigstore.json","size":200,"browser_download_url":"https://github.com/shareefmx/Minomeet/releases/download/v0.1.30/minomeet-v0.1.30-provenance.sigstore.json"}]}
JSON
cat > "$temp_root/prerelease.json" <<'JSON'
{"tag_name":"v0.1.31-rc.1","draft":false,"prerelease":true,"assets":[]}
JSON
sed 's#https://github.com/shareefmx/Minomeet/releases/download/v0.1.30/Minomeet_0.1.30_amd64.AppImage#https://example.invalid/fake#' "$temp_root/release.json" > "$temp_root/wrong-url.json"
sed 's/amd64/x86_64/g' "$temp_root/release.json" > "$temp_root/wrong-arch.json"
assert_success "release metadata accepts the exact AppImage and checksum assets" test_metadata_appimage
assert_success "release metadata accepts the exact DEB and checksum assets" test_metadata_deb
assert_failure "prerelease metadata is rejected" test_prerelease
assert_failure "non-official package URLs are rejected" test_wrong_url
assert_failure "wrong architecture assets are rejected" test_wrong_architecture
assert_success "per-user AppImage install keeps user data and creates a managed launcher" test_install_appimage
assert_failure "installer refuses to run on non-Linux hosts" test_rejects_non_linux_host

if [ "$failed" -eq 0 ]; then printf '\n%d passed, 0 failed\n' "$passed"; else printf '\n%d passed, %d failed\n' "$passed" "$failed"; exit 1; fi
