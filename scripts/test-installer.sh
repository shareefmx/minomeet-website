#!/bin/bash
# Copyright (c) 2026 Seif Hashish. MIT License, see LICENSE.
# SPDX-License-Identifier: MIT

set -euo pipefail
root="$(cd "$(dirname "$0")/.." && pwd)"
temp_root="$(mktemp -d "/tmp/minomeet-installer-tests.XXXXXX")"
passed=0
failed=0
TEST_COPY_FAIL="0"
TEST_CONFIRM="no"
TEST_FAIL_INSTALL_MOVE="0"

# shellcheck disable=SC2329 # Called by the EXIT trap.
cleanup() {
  rm -rf "$temp_root"
}
trap cleanup EXIT

# shellcheck source=site/install.sh
source "$root/site/install.sh"

test_stdin_help() {
  bash -s -- --help < "$root/site/install.sh" >/dev/null
}

test_version_option() {
  bash "$root/site/install.sh" --version | grep -Fx "Minomeet installer $INSTALLER_VERSION"
}

test_specific_version_option() (
  REQUESTED_VERSION=""
  ARCH_OVERRIDE=""
  parse_arguments --version 0.1.31
  [ "$REQUESTED_VERSION" = "v0.1.31" ]
)

test_app_version_and_arch_options() (
  REQUESTED_VERSION=""
  ARCH_OVERRIDE=""
  parse_arguments --app-version v0.1.31 --arch x64
  [ "$REQUESTED_VERSION" = "v0.1.31" ] && [ "$ARCH_OVERRIDE" = "x64" ]
)

test_all_boolean_options() (
  REQUESTED_VERSION=""
  ARCH_OVERRIDE=""
  CHECK_ONLY="0"
  DRY_RUN="0"
  NO_LAUNCH="0"
  parse_arguments --arch aarch64 --check --no-launch
  [ "$ARCH_OVERRIDE" = "aarch64" ] && [ "$CHECK_ONLY" = "1" ] && [ "$NO_LAUNCH" = "1" ] && [ "$DRY_RUN" = "0" ]
  ARCH_OVERRIDE=""
  CHECK_ONLY="0"
  DRY_RUN="0"
  NO_LAUNCH="0"
  parse_arguments --dry-run
  [ "$DRY_RUN" = "1" ] && [ "$CHECK_ONLY" = "0" ] && [ "$NO_LAUNCH" = "0" ]
)

test_invalid_arch_option() (
  parse_arguments --arch riscv64 >/dev/null 2>&1
)

test_check_and_dry_run_conflict() {
  bash "$root/site/install.sh" --check --dry-run >/dev/null 2>&1
}

pass() {
  passed=$((passed + 1))
  printf 'PASS %s\n' "$1"
}

fail_test() {
  failed=$((failed + 1))
  printf 'FAIL %s\n' "$1"
}

assert_success() {
  local name="$1"
  shift
  if "$@"; then pass "$name"; else fail_test "$name"; fi
}

assert_failure() {
  local name="$1"
  shift
  if "$@"; then fail_test "$name"; else pass "$name"; fi
}

test_invalid_checksum_rejected() {
  read_manifest_checksum "$temp_root/bad-SHA256SUMS.txt" "Minomeet_0.1.30_aarch64.dmg" >/dev/null 2>&1
}

test_github_api_token_config() {
  local test_root="$temp_root/token-config"
  mkdir -p "$test_root"
  (
    TEMP_ROOT="$test_root"
    GITHUB_TOKEN='ghs_example.token~+/=='
    GH_TOKEN=''
    configure_github_api
    local mode
    if [ "$(uname -s)" = "Darwin" ]; then
      mode="$(stat -f '%Lp' "$GITHUB_API_CONFIG")"
    else
      mode="$(stat -c '%a' "$GITHUB_API_CONFIG")"
    fi
    [ "$mode" = "600" ] &&
      [ "$(cat "$GITHUB_API_CONFIG")" = 'header = "Authorization: Bearer ghs_example.token~+/=="' ]
  )
}

test_duplicate_checksum_rejected() {
  read_manifest_checksum "$temp_root/duplicate-SHA256SUMS.txt" "Minomeet_0.1.30_aarch64.dmg" >/dev/null 2>&1
}

test_prerelease_rejected() {
  parse_release_metadata "$temp_root/prerelease.json" "aarch64" "" >/dev/null 2>&1
}

test_wrong_architecture_rejected() {
  parse_release_metadata "$temp_root/release.json" "x64" "" >/dev/null 2>&1
}

fixture_app() {
  local path="$1"
  local version="$2"
  mkdir -p "$path/Contents"
  printf '%s\n' "$version" > "$path/Contents/version.txt"
}

copy_app_bundle() {
  if [ "$TEST_COPY_FAIL" = "1" ]; then return 1; fi
  cp -R "$1" "$2"
}

validate_app_bundle() {
  [ -d "$1" ] && [ "$(cat "$1/Contents/version.txt")" = "$2" ]
}

confirm() {
  [ "$TEST_CONFIRM" = "yes" ]
}

move_path() {
  if [ "$TEST_FAIL_INSTALL_MOVE" = "1" ] && [[ "$1" == */.minomeet-install.*/Minomeet.app ]]; then
    return 1
  fi
  command mv "$1" "$2"
}

no_backup_directories() {
  local path
  for path in "$1"/.minomeet-backup.*; do
    [ ! -e "$path" ] || return 1
  done
}

assert_architecture() {
  local expected="$1"
  local description="$2"
  if [ "$EXPECTED_ARCH" = "$expected" ]; then
    pass "$description"
  else
    fail_test "$description"
  fi
}

test_cancel_existing_install() {
  local test_root="$temp_root/cancel"
  mkdir -p "$test_root/Applications/Minomeet.app/Contents"
  printf '0.1.29\n' > "$test_root/Applications/Minomeet.app/Contents/version.txt"
  if (TEST_CONFIRM=no; install_app_bundle "$temp_root/source/Minomeet.app" "$test_root/Applications/Minomeet.app" "0.1.30") >/dev/null 2>&1; then
    return 1
  fi
  [ "$(cat "$test_root/Applications/Minomeet.app/Contents/version.txt")" = "0.1.29" ]
}

test_replace_existing_install() {
  local test_root="$temp_root/replace"
  mkdir -p "$test_root/Applications/Minomeet.app/Contents"
  printf '0.1.29\n' > "$test_root/Applications/Minomeet.app/Contents/version.txt"
  (TEST_CONFIRM=yes; install_app_bundle "$temp_root/source/Minomeet.app" "$test_root/Applications/Minomeet.app" "0.1.30") >/dev/null
  [ "$(cat "$test_root/Applications/Minomeet.app/Contents/version.txt")" = "0.1.30" ]
  no_backup_directories "$test_root/Applications"
}

test_failed_replacement_rolls_back() {
  local test_root="$temp_root/rollback"
  mkdir -p "$test_root/Applications/Minomeet.app/Contents"
  printf '0.1.29\n' > "$test_root/Applications/Minomeet.app/Contents/version.txt"
  if (TEST_CONFIRM=yes TEST_FAIL_INSTALL_MOVE=1; install_app_bundle "$temp_root/source/Minomeet.app" "$test_root/Applications/Minomeet.app" "0.1.30") >/dev/null 2>&1; then
    return 1
  fi
  [ "$(cat "$test_root/Applications/Minomeet.app/Contents/version.txt")" = "0.1.29" ]
  no_backup_directories "$test_root/Applications"
}

test_user_data_preserved() {
  local data="$temp_root/user-data/Application Support/ai.minomeet.desktop/meeting_minutes.sqlite"
  mkdir -p "$(dirname "$data")"
  mkdir -p "$temp_root/user-apps"
  printf 'existing meeting records\n' > "$data"
  fixture_app "$temp_root/source/Minomeet.app" "0.1.30"
  TEST_CONFIRM=yes install_app_bundle "$temp_root/source/Minomeet.app" "$temp_root/user-apps/Minomeet.app" "0.1.30" >/dev/null
  [ "$(cat "$data")" = "existing meeting records" ]
  [ "$(cat "$temp_root/user-apps/Minomeet.app/Contents/version.txt")" = "0.1.30" ]
}

test_checksum_entry() {
  [ "$(read_manifest_checksum "$temp_root/good-SHA256SUMS.txt" "Minomeet_0.1.30_aarch64.dmg")" = "0123456789abcdef0123456789abcdef0123456789abcdef0123456789abcdef" ]
}

test_release_metadata() {
  [ "$(parse_release_metadata "$temp_root/release.json" "aarch64" "")" = "$(printf 'v0.1.30\t0.1.30\t1000\t0\t1')" ]
}

test_normalize_release_version() {
  [ "$(normalize_release_version "0.1.30")" = "v0.1.30" ] && [ "$(normalize_release_version "v0.1.30")" = "v0.1.30" ]
}

printf 'Minomeet installer tests\n'

assert_success "Intel macOS 10.13 is accepted at the declared minimum" version_at_least "10.13" "10.13"
assert_success "Apple Silicon macOS 11 is accepted at the declared minimum" version_at_least "11.0" "11.0"
assert_success "newer major macOS versions are accepted" version_at_least "27.0.1" "10.13"
assert_failure "macOS 10.12 is rejected" version_at_least "10.12.6" "10.13"
assert_success "Apple Silicon target is supported on macOS 11" target_compatibility_supported "11.0" "aarch64" "1" "0"
assert_failure "Apple Silicon target rejects macOS 10.15" target_compatibility_supported "10.15.7" "aarch64" "1" "0"
assert_failure "Apple Silicon target is rejected on Intel hardware" target_compatibility_supported "13.0" "aarch64" "0" "0"
assert_success "Intel target runs on Intel macOS 10.13" target_compatibility_supported "10.13" "x64" "0" "0"
assert_success "Intel target on Apple Silicon requires and accepts Rosetta" target_compatibility_supported "11.0" "x64" "1" "1"
assert_failure "Intel target on Apple Silicon is rejected without Rosetta" target_compatibility_supported "11.0" "x64" "1" "0"
assert_success "stable v-prefixed release tags are accepted" valid_release_version "v0.1.30"
assert_success "stable unprefixed release tags are accepted" valid_release_version "0.1.30"
assert_failure "prerelease tags are rejected" valid_release_version "v0.1.31-rc.1"
assert_failure "path traversal release tags are rejected" valid_release_version "../v0.1.30"
assert_success "RFC 6750 bearer tokens with punctuation are accepted" valid_bearer_token 'ghs_example.token~+/=='
assert_failure "bearer tokens containing header injection are rejected" valid_bearer_token $'token\r\nInjected: true'
assert_success "GitHub API tokens use a private curl config" test_github_api_token_config
assert_success "release tags normalize to the canonical v prefix" test_normalize_release_version
assert_success "HTTPS GitHub release URLs are accepted" validate_https_url "https://github.com/shareefmx/Minomeet/releases" "github.com"
assert_failure "plain HTTP is rejected" validate_https_url "http://github.com/shareefmx/Minomeet/releases" "github.com"
assert_failure "untrusted release hosts are rejected" validate_https_url "https://example.invalid/releases" "github.com"

printf '0123456789abcdef0123456789abcdef0123456789abcdef0123456789abcdef  Minomeet_0.1.30_aarch64.dmg\n' > "$temp_root/good-SHA256SUMS.txt"
printf '0123456789abcdef0123456789abcdef0123456789abcdef0123456789abcdef  Minomeet_0.1.30_x64.dmg\n' > "$temp_root/bad-SHA256SUMS.txt"
cp "$temp_root/good-SHA256SUMS.txt" "$temp_root/duplicate-SHA256SUMS.txt"
cat "$temp_root/good-SHA256SUMS.txt" >> "$temp_root/duplicate-SHA256SUMS.txt"
assert_success "exact SHA-256 manifest entry is read" test_checksum_entry
assert_failure "missing exact asset checksum is rejected" test_invalid_checksum_rejected
assert_failure "duplicate asset checksum entries are rejected" test_duplicate_checksum_rejected

cat > "$temp_root/release.json" <<'JSON'
{"tag_name":"v0.1.30","draft":false,"prerelease":false,"assets":[{"name":"Minomeet_0.1.30_aarch64.dmg","size":1000,"browser_download_url":"https://github.com/shareefmx/Minomeet/releases/download/v0.1.30/Minomeet_0.1.30_aarch64.dmg"},{"name":"SHA256SUMS.txt","size":565,"browser_download_url":"https://github.com/shareefmx/Minomeet/releases/download/v0.1.30/SHA256SUMS.txt"},{"name":"minomeet-v0.1.30-provenance.sigstore.json","size":200,"browser_download_url":"https://github.com/shareefmx/Minomeet/releases/download/v0.1.30/minomeet-v0.1.30-provenance.sigstore.json"}]}
JSON
cat > "$temp_root/prerelease.json" <<'JSON'
{"tag_name":"v0.1.31-rc.1","draft":false,"prerelease":true,"assets":[]}
JSON

assert_success "latest stable release metadata requires the exact architecture asset" test_release_metadata
assert_failure "draft and prerelease releases are rejected" test_prerelease_rejected
assert_failure "the wrong architecture asset is rejected" test_wrong_architecture_rejected
assert_success "piped installer supports stdin execution with nounset enabled" test_stdin_help
assert_success "--version prints the installer version" test_version_option
assert_success "--version vX.Y.Z selects a normalized stable release" test_specific_version_option
assert_success "--app-version and --arch select the requested release and architecture" test_app_version_and_arch_options
assert_success "--check, --dry-run, and --no-launch options parse correctly" test_all_boolean_options
assert_failure "unsupported --arch values are rejected" test_invalid_arch_option
assert_failure "--check and --dry-run cannot be combined" test_check_and_dry_run_conflict

MOCK_UNAME="arm64"
MOCK_ARM_CAPABLE="1"
MOCK_TRANSLATED="0"
MOCK_ROSETTA_AVAILABLE="0"
ARCH_OVERRIDE=""
uname() { [ "$1" = "-m" ] && printf '%s\n' "$MOCK_UNAME" || printf 'Darwin\n'; }
sysctl() {
  case "$2" in
    hw.optional.arm64) printf '%s\n' "$MOCK_ARM_CAPABLE" ;;
    sysctl.proc_translated) printf '%s\n' "$MOCK_TRANSLATED" ;;
    *) return 1 ;;
  esac
}
arch() {
  [ "$1" = "-x86_64" ] && [ "$2" = "/usr/bin/true" ] && [ "$MOCK_ROSETTA_AVAILABLE" = "1" ]
}
detect_architecture >/dev/null
assert_architecture "aarch64" "Apple Silicon selects the aarch64 DMG"
MOCK_UNAME="x86_64"
MOCK_ARM_CAPABLE="0"
detect_architecture >/dev/null
assert_architecture "x64" "Intel selects the x64 DMG"
MOCK_UNAME="x86_64"
MOCK_ARM_CAPABLE="1"
MOCK_TRANSLATED="1"
detect_architecture >/dev/null
assert_architecture "aarch64" "Rosetta on Apple Silicon defaults to the native aarch64 DMG"
ARCH_OVERRIDE="x64"
detect_architecture >/dev/null
assert_architecture "x64" "Rosetta users can explicitly select the Intel x64 DMG"
MOCK_UNAME="arm64"
MOCK_ARM_CAPABLE="1"
MOCK_TRANSLATED="0"
MOCK_ROSETTA_AVAILABLE="0"
detect_architecture >/dev/null
assert_failure "Intel override on Apple Silicon is rejected without Rosetta" target_compatibility_supported "11.0" "x64" "$ARM_CAPABLE" "$ROSETTA_AVAILABLE"
MOCK_ROSETTA_AVAILABLE="1"
detect_architecture >/dev/null
assert_success "Intel override on Apple Silicon is accepted with Rosetta" target_compatibility_supported "11.0" "x64" "$ARM_CAPABLE" "$ROSETTA_AVAILABLE"
ARCH_OVERRIDE=""

fixture_app "$temp_root/source/Minomeet.app" "0.1.30"
assert_success "fresh installation copies and verifies the app" test_user_data_preserved
assert_success "replacing an existing installation requires and honors confirmation" test_replace_existing_install
assert_success "declining replacement leaves the existing app unchanged" test_cancel_existing_install
assert_success "failed replacement restores the previous app" test_failed_replacement_rolls_back

if [ "$failed" -eq 0 ]; then
  printf '\n%d passed, 0 failed\n' "$passed"
else
  printf '\n%d passed, %d failed\n' "$passed" "$failed"
  exit 1
fi
