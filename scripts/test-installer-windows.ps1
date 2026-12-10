# Copyright (c) 2026 Seif Hashish. MIT License, see LICENSE.
# SPDX-License-Identifier: MIT

$ErrorActionPreference = 'Stop'
$root = Split-Path -Parent (Split-Path -Parent $MyInvocation.MyCommand.Path)
. (Join-Path $root 'site/install.ps1')
$passed = 0
$failed = 0

function Assert-Pass([string]$Name, [scriptblock]$Action) {
    try { & $Action; $script:passed++; Write-Host "PASS $Name" }
    catch { $script:failed++; Write-Host "FAIL $Name :: $($_.Exception.Message)" }
}
function Assert-Fail([string]$Name, [scriptblock]$Action) {
    try { & $Action; $script:failed++; Write-Host "FAIL $Name :: expected rejection" }
    catch { $script:passed++; Write-Host "PASS $Name" }
}

$tempRoot = Join-Path ([IO.Path]::GetTempPath()) ('minomeet-ps-tests-' + [Guid]::NewGuid().ToString('N'))
New-Item -ItemType Directory -Path $tempRoot | Out-Null
try {
    $hash = '0123456789abcdef0123456789abcdef0123456789abcdef0123456789abcdef'
    $manifest = Join-Path $tempRoot 'SHA256SUMS.txt'
    [IO.File]::WriteAllText($manifest, "$hash  Minomeet_0.1.30_x64_en-US.msi`n")
    Assert-Pass 'stable release versions gain the canonical v prefix' { (Normalize-ReleaseVersion '0.1.30') -eq 'v0.1.30' }
    Assert-Pass 'RFC 6750 bearer tokens with punctuation are accepted' { if (-not (Test-BearerToken 'ghs_example.token~+/==')) { throw 'A valid bearer token was rejected.' } }
    Assert-Pass 'bearer tokens containing header injection are rejected' { if (Test-BearerToken "token`r`nInjected: true") { throw 'Header injection was accepted.' } }
    Assert-Fail 'prerelease versions are rejected' { Normalize-ReleaseVersion 'v0.1.31-rc.1' | Out-Null }
    Assert-Pass 'official HTTPS release URLs are accepted' { Assert-TrustedUrl 'https://github.com/shareefmx/Minomeet/releases' @('github.com') }
    Assert-Fail 'plain HTTP URLs are rejected' { Assert-TrustedUrl 'http://github.com/shareefmx/Minomeet/releases' @('github.com') }
    Assert-Fail 'untrusted release hosts are rejected' { Assert-TrustedUrl 'https://example.invalid/releases' @('github.com') }
    Assert-Pass 'exact MSI SHA-256 entry is read' { (Get-ManifestChecksum $manifest 'Minomeet_0.1.30_x64_en-US.msi') -eq $hash }
    Assert-Fail 'missing checksum entry is rejected' { Get-ManifestChecksum $manifest 'other.msi' | Out-Null }
    [IO.File]::AppendAllText($manifest, "$hash  Minomeet_0.1.30_x64_en-US.msi`n")
    Assert-Fail 'duplicate checksum entries are rejected' { Get-ManifestChecksum $manifest 'Minomeet_0.1.30_x64_en-US.msi' | Out-Null }

    $tag = 'v0.1.30'
    $assetName = 'Minomeet_0.1.30_x64_en-US.msi'
    $release = [pscustomobject]@{
        tag_name = $tag; draft = $false; prerelease = $false
        assets = @(
            [pscustomobject]@{ name = $assetName; size = 1000; browser_download_url = "https://github.com/shareefmx/Minomeet/releases/download/$tag/$assetName" },
            [pscustomobject]@{ name = 'SHA256SUMS.txt'; size = 565; browser_download_url = "https://github.com/shareefmx/Minomeet/releases/download/$tag/SHA256SUMS.txt" }
        )
    }
    Assert-Pass 'exact official MSI asset is accepted' { (Get-ReleaseAsset $release $assetName $tag).name -eq $assetName }
    Assert-Fail 'asset from another host is rejected' {
        $bad = $release | ConvertTo-Json -Depth 5 | ConvertFrom-Json
        $bad.assets[0].browser_download_url = 'https://example.invalid/fake.msi'
        Get-ReleaseAsset $bad $assetName $tag | Out-Null
    }
    Assert-Fail 'draft releases are rejected' {
        $draft = $release | ConvertTo-Json -Depth 5 | ConvertFrom-Json
        $draft.draft = $true
        Get-ReleaseAsset $draft $assetName $tag | Out-Null
    }
    Assert-Fail 'requested tag mismatch is rejected' { Get-ReleaseAsset $release $assetName 'v0.1.29' | Out-Null }
    $provenance = [pscustomobject]@{
        tag_name = $tag; draft = $false; prerelease = $false
        assets = @([pscustomobject]@{ name = 'minomeet-v0.1.30-provenance.sigstore.json'; size = 200; browser_download_url = 'https://github.com/shareefmx/Minomeet/releases/download/v0.1.30/minomeet-v0.1.30-provenance.sigstore.json' })
    }
    Assert-Pass 'canonical GitHub provenance bundle is recognized' { if ((Get-ProvenanceAsset $provenance '0.1.30' $tag).name -cne 'minomeet-v0.1.30-provenance.sigstore.json') { throw 'Provenance bundle was not selected.' } }
    Assert-Pass 'absent GitHub provenance bundle remains optional' { if ($null -ne (Get-ProvenanceAsset $release '0.1.30' $tag)) { throw 'Absent provenance bundle was reported.' } }
    $provenance.assets[0].browser_download_url = 'https://example.invalid/forged.json'
    Assert-Fail 'GitHub provenance asset URL must use the official release' { Get-ProvenanceAsset $provenance '0.1.30' $tag | Out-Null }
    $response = [pscustomobject]@{ BaseResponse = [pscustomobject]@{ ResponseUri = [uri]'https://release-assets.githubusercontent.com/object' } }
    Assert-Pass 'approved GitHub release redirect host is accepted' { Assert-TrustedResponse $response @('release-assets.githubusercontent.com') }
    $modernResponse = [pscustomobject]@{ BaseResponse = [pscustomobject]@{ RequestMessage = [pscustomobject]@{ RequestUri = [uri]'https://release-assets.githubusercontent.com/object' } } }
    Assert-Pass 'PowerShell 7 final request URL is checked' { Assert-TrustedResponse $modernResponse @('release-assets.githubusercontent.com') }
    $badResponse = [pscustomobject]@{ BaseResponse = [pscustomobject]@{ ResponseUri = [uri]'https://example.invalid/object' } }
    Assert-Fail 'untrusted redirected response host is rejected' { Assert-TrustedResponse $badResponse @('release-assets.githubusercontent.com') }
    Assert-Pass 'help and version flags are wired to the installer' {
        $source = Get-Content (Join-Path $root 'site/install.ps1') -Raw
        $source.Contains('[switch]$Help') -and $source.Contains('[switch]$Version') -and $source.Contains('[switch]$DryRun')
    }
} finally {
    Remove-Item -LiteralPath $tempRoot -Recurse -Force
}

if ($failed -gt 0) { Write-Host "`n$passed passed, $failed failed"; exit 1 }
Write-Host "`n$passed passed, 0 failed"
