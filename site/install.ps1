# Copyright (c) 2026 Seif Hashish. MIT License, see LICENSE.
# SPDX-License-Identifier: MIT

[CmdletBinding()]
param(
    [string]$AppVersion,
    [ValidateSet('msi')]
    [string]$Format = 'msi',
    [switch]$Check,
    [switch]$DryRun,
    [switch]$NoLaunch,
    [switch]$Help,
    [switch]$Version
)

$ErrorActionPreference = 'Stop'
$script:InstallerVersion = '1.0.0'
$script:Repository = 'shareefmx/Minomeet'
$script:ReleasesUrl = 'https://github.com/shareefmx/Minomeet/releases'
$script:InstallGuideUrl = 'https://www.minomeet.in/download/'
$script:SecurityUrl = 'https://www.minomeet.in/security/'

function Show-Usage {
    @'
Minomeet Windows x64 installer (PowerShell 5.1 or later)

Usage:
  .\install.ps1 [-AppVersion vX.Y.Z] [-Format msi] [-Check | -DryRun] [-NoLaunch]

Options:
  -Help             Show this help.
  -Version          Show the installer version.
  -AppVersion       Install a specific stable release; otherwise use latest.
  -Format msi       Use the official x64 MSI (default).
  -Check            Check Windows, release, and checksum without downloading the MSI.
  -DryRun           Download and verify the MSI without installing it.
  -NoLaunch         Do not launch Minomeet after installation (default).

The MSI installer uses the normal Windows Installer/UAC flow. Existing Minomeet
installations require confirmation before replacement. Meeting data remains in
its existing user-data locations. If Windows reports malware or file damage,
stop and report the issue; do not disable SmartScreen or security protections.

Downloads: https://www.minomeet.in/download/
Security:  https://www.minomeet.in/security/
'@
}

function Normalize-ReleaseVersion {
    param([Parameter(Mandatory = $true)][string]$Value)
    if ($Value -notmatch '^v?\d+\.\d+\.\d+$') { throw "Use a stable release such as v0.1.30; prereleases are not installed." }
    if ($Value.StartsWith('v')) { return $Value }
    return "v$Value"
}

function Test-BearerToken {
    param([Parameter(Mandatory = $true)][string]$Value)
    return $Value -cmatch '^[A-Za-z0-9._~+/-]+=*$'
}

function Assert-TrustedUrl {
    param([Parameter(Mandatory = $true)][string]$Url, [Parameter(Mandatory = $true)][string[]]$AllowedHosts)
    $uri = $null
    if (-not [Uri]::TryCreate($Url, [UriKind]::Absolute, [ref]$uri)) { throw 'The download URL is malformed.' }
    if ($uri.Scheme -ne 'https' -or $AllowedHosts -notcontains $uri.DnsSafeHost -or $uri.UserInfo) {
        throw 'The download URL did not use HTTPS on an approved host.'
    }
}

function Assert-TrustedResponse {
    param($Response, [Parameter(Mandatory = $true)][string[]]$AllowedHosts)
    $responseUri = $null
    if ($null -ne $Response -and $null -ne $Response.BaseResponse -and $null -ne $Response.BaseResponse.ResponseUri) {
        $responseUri = $Response.BaseResponse.ResponseUri.AbsoluteUri
    }
    if (-not $responseUri -and $null -ne $Response -and $null -ne $Response.BaseResponse -and $null -ne $Response.BaseResponse.RequestMessage -and $null -ne $Response.BaseResponse.RequestMessage.RequestUri) {
        $responseUri = $Response.BaseResponse.RequestMessage.RequestUri.AbsoluteUri
    }
    if (-not $responseUri) { throw 'Could not verify the final HTTPS download host.' }
    Assert-TrustedUrl -Url $responseUri -AllowedHosts $AllowedHosts
}

function Invoke-TrustedDownload {
    param(
        [Parameter(Mandatory = $true)][string]$Url,
        [Parameter(Mandatory = $true)][string]$Destination,
        [Parameter(Mandatory = $true)][string[]]$AllowedHosts,
        [long]$ExpectedSize = 0,
        [int]$TimeoutSec = 900
    )
    for ($attempt = 1; $attempt -le 3; $attempt++) {
        $currentUrl = $Url
        $response = $null
        $inputStream = $null
        $outputStream = $null
        $completed = $false
        try {
            for ($redirect = 0; $redirect -le 5; $redirect++) {
                Assert-TrustedUrl -Url $currentUrl -AllowedHosts $AllowedHosts
                $request = [System.Net.HttpWebRequest]::Create($currentUrl)
                $request.AllowAutoRedirect = $false
                $request.Method = 'GET'
                $request.Timeout = $TimeoutSec * 1000
                $request.ReadWriteTimeout = $TimeoutSec * 1000
                $request.UserAgent = "MinomeetInstaller/$script:InstallerVersion"
                $request.Accept = '*/*'
                try { $response = $request.GetResponse() }
                catch [System.Net.WebException] {
                    if ($null -eq $_.Exception.Response) { throw }
                    $response = $_.Exception.Response
                }
                $status = [int]$response.StatusCode
                if ($status -in @(301, 302, 303, 307, 308)) {
                    $location = [string]$response.Headers['Location']
                    $response.Close()
                    $response = $null
                    if (-not $location) { throw 'GitHub returned a redirect without a destination.' }
                    $currentUrl = ([Uri]::new([Uri]$currentUrl, $location)).AbsoluteUri
                    continue
                }
                if ($status -lt 200 -or $status -ge 300) { throw "The trusted download returned HTTP $status." }
                Assert-TrustedUrl -Url $currentUrl -AllowedHosts $AllowedHosts
                if ($ExpectedSize -gt 0 -and $response.ContentLength -gt 0 -and $response.ContentLength -ne $ExpectedSize) {
                    throw 'The download size did not match the release metadata.'
                }
                $inputStream = $response.GetResponseStream()
                $outputStream = [IO.File]::Open($Destination, [IO.FileMode]::Create, [IO.FileAccess]::Write, [IO.FileShare]::None)
                $buffer = New-Object byte[] 65536
                $downloadedBytes = 0L
                $lastPercent = -5
                $totalBytes = if ($ExpectedSize -gt 0) { $ExpectedSize } else { [long]$response.ContentLength }
                while (($readBytes = $inputStream.Read($buffer, 0, $buffer.Length)) -gt 0) {
                    $outputStream.Write($buffer, 0, $readBytes)
                    $downloadedBytes += $readBytes
                    if ($totalBytes -gt 0) {
                        $percent = [math]::Min(100, [int][math]::Floor(100 * $downloadedBytes / $totalBytes))
                        if ($percent -ge ($lastPercent + 5)) {
                            Write-Progress -Activity 'Downloading Minomeet release file' -Status "$percent% complete" -PercentComplete $percent
                            $lastPercent = $percent
                        }
                    }
                }
                $outputStream.Flush()
                $outputStream.Close()
                $outputStream = $null
                $inputStream.Close()
                $inputStream = $null
                Write-Progress -Activity 'Downloading Minomeet release file' -Completed
                $downloadedSize = (Get-Item -LiteralPath $Destination).Length
                if ($downloadedSize -le 0 -or ($ExpectedSize -gt 0 -and $downloadedSize -ne $ExpectedSize)) {
                    throw 'The downloaded file size did not match the release metadata.'
                }
                $completed = $true
                return
            }
            throw 'The GitHub release URL exceeded the redirect limit.'
        } catch {
            if ($attempt -ge 3) { throw }
            Start-Sleep -Seconds $attempt
        } finally {
            if ($null -ne $outputStream) { $outputStream.Dispose() }
            if ($null -ne $inputStream) { $inputStream.Dispose() }
            if ($null -ne $response) { $response.Close() }
            if (-not $completed -and (Test-Path -LiteralPath $Destination)) { Remove-Item -LiteralPath $Destination -Force -ErrorAction SilentlyContinue }
        }
    }
}

function Get-ReleaseAsset {
    param(
        [Parameter(Mandatory = $true)]$Release,
        [Parameter(Mandatory = $true)][string]$AssetName,
        [Parameter(Mandatory = $true)][string]$Tag
    )
    if ($Release.draft -or $Release.prerelease) { throw 'Draft or prerelease releases are not installed.' }
    if ($Release.tag_name -ne $Tag -or $Tag -notmatch '^v?\d+\.\d+\.\d+$') { throw 'The release tag is invalid or does not match the requested version.' }
    $assetMatches = @($Release.assets | Where-Object { $_.name -ceq $AssetName -and [long]$_.size -gt 0 })
    $expectedUrl = "https://github.com/$($script:Repository)/releases/download/$Tag/$AssetName"
    if ($assetMatches.Count -ne 1 -or $assetMatches[0].browser_download_url -cne $expectedUrl) {
        throw "Expected exactly one $AssetName at the official release URL."
    }
    return $assetMatches[0]
}

function Get-ProvenanceAsset {
    param(
        [Parameter(Mandatory = $true)]$Release,
        [Parameter(Mandatory = $true)][string]$Version,
        [Parameter(Mandatory = $true)][string]$Tag
    )
    $assetName = "minomeet-v${Version}-provenance.sigstore.json"
    $matches = @($Release.assets | Where-Object { $_.name -ceq $assetName })
    if ($matches.Count -eq 0) { return $null }
    return Get-ReleaseAsset -Release $Release -AssetName $assetName -Tag $Tag
}

function Get-ManifestChecksum {
    param([Parameter(Mandatory = $true)][string]$Path, [Parameter(Mandatory = $true)][string]$AssetName)
    $escaped = [Regex]::Escape($AssetName)
    $checksumMatches = @()
    foreach ($line in [IO.File]::ReadAllLines($Path)) {
        if ($line -match "^([0-9a-fA-F]{64})[ `t]+\*?$escaped$") { $checksumMatches += $Matches[1].ToLowerInvariant() }
    }
    if ($checksumMatches.Count -ne 1) { throw "Expected exactly one SHA-256 entry for $AssetName." }
    return $checksumMatches[0]
}

function Test-MinomeetInstalled {
    $uninstallPaths = @(
        'HKCU:\Software\Microsoft\Windows\CurrentVersion\Uninstall\*',
        'HKLM:\Software\Microsoft\Windows\CurrentVersion\Uninstall\*',
        'HKLM:\Software\WOW6432Node\Microsoft\Windows\CurrentVersion\Uninstall\*'
    )
    foreach ($path in $uninstallPaths) {
        $entries = @(Get-ItemProperty -Path $path -ErrorAction SilentlyContinue)
        if ($entries | Where-Object { $_.DisplayName -match '^Minomeet( AI)?$' }) { return $true }
    }
    return $false
}

function Invoke-Installer {
    param([Parameter(Mandatory = $true)][string]$PackagePath, [Parameter(Mandatory = $true)][string]$PackageFormat)
    if ($PackageFormat -eq 'msi') {
        $quotedPath = '"' + $PackagePath.Replace('"', '""') + '"'
        $process = Start-Process -FilePath (Join-Path $env:SystemRoot 'System32\msiexec.exe') -Verb RunAs -ArgumentList @('/i', $quotedPath) -Wait -PassThru
        if ($process.ExitCode -notin @(0, 3010)) { throw "Windows Installer exited with code $($process.ExitCode). Existing data is unchanged; see $script:InstallGuideUrl." }
        if ($process.ExitCode -eq 3010) { Write-Host 'Windows reports that a restart is required to complete the update.' }
    }
}

function Invoke-MinomeetInstaller {
    param([string]$RequestedVersion, [string]$PackageFormat, [switch]$CheckOnly, [switch]$DryRunOnly)
    if ($PSVersionTable.PSVersion -lt [version]'5.1') { throw 'PowerShell 5.1 or later is required.' }
    if (-not [Environment]::Is64BitOperatingSystem -or $env:PROCESSOR_ARCHITECTURE -notin @('AMD64', 'x86_64') -and $env:PROCESSOR_ARCHITEW6432 -notin @('AMD64', 'x86_64')) {
        throw "This installer supports Windows x64 only. See $script:InstallGuideUrl."
    }
    [Net.ServicePointManager]::SecurityProtocol = [Net.SecurityProtocolType]::Tls12
    $tag = if ($RequestedVersion) { Normalize-ReleaseVersion $RequestedVersion } else { $null }
    $apiUrl = if ($tag) { "https://api.github.com/repos/$script:Repository/releases/tags/$tag" } else { "https://api.github.com/repos/$script:Repository/releases/latest" }
    Write-Host "`nMinomeet AI Installer $script:InstallerVersion`nOfficial Windows x64 MSI installer"
    Write-Host '[RELEASE] Checking GitHub for a stable Minomeet release.'
    $apiHeaders = @{ Accept = 'application/vnd.github+json' }
    $apiToken = if ($env:GITHUB_TOKEN) { $env:GITHUB_TOKEN } elseif ($env:GH_TOKEN) { $env:GH_TOKEN } else { $null }
    if ($apiToken) {
        if (-not (Test-BearerToken -Value $apiToken)) { throw 'The optional GitHub API token has unsupported characters. Remove it from the environment and retry.' }
        $apiHeaders.Authorization = "Bearer $apiToken"
    }
    try {
        $releaseResponse = Invoke-WebRequest -UseBasicParsing -Uri $apiUrl -Headers $apiHeaders -TimeoutSec 45
    } catch {
        if ($_.Exception.Message -match 'rate limit') {
            throw 'GitHub API rate limit reached. Wait and retry, or set a read-only GITHUB_TOKEN environment variable for the release lookup; do not put a token in the script.'
        }
        throw "Could not read stable release metadata from GitHub: $($_.Exception.Message)"
    }
    Assert-TrustedResponse -Response $releaseResponse -AllowedHosts @('api.github.com')
    $release = $releaseResponse.Content | ConvertFrom-Json
    if (-not $tag) { $tag = [string]$release.tag_name }
    if ($tag -notmatch '^v?\d+\.\d+\.\d+$') { throw 'GitHub returned an invalid stable release tag.' }
    if ($release.draft -or $release.prerelease) { throw 'The selected release is a draft or prerelease.' }
    if ($release.tag_name -cne $tag) { throw 'The selected release tag does not match the requested version.' }
    $version = $tag -replace '^v', ''
    $assetName = "Minomeet_${version}_x64_en-US.msi"
    $asset = Get-ReleaseAsset -Release $release -AssetName $assetName -Tag $tag
    $manifest = Get-ReleaseAsset -Release $release -AssetName 'SHA256SUMS.txt' -Tag $tag
    $names = @($release.assets | ForEach-Object { $_.name })
    $hasSigstore = $names -ccontains 'SHA256SUMS.txt.sigstore.json'
    $provenanceName = "minomeet-v${version}-provenance.sigstore.json"
    $provenanceAsset = Get-ProvenanceAsset -Release $release -Version $version -Tag $tag
    $hasProvenance = $null -ne $provenanceAsset
    if ($tag) { Write-Host "Selected $tag, Windows x64, MSI size $([math]::Round(([long]$asset.size / 1MB), 1)) MB." }

    $tempRoot = Join-Path ([IO.Path]::GetTempPath()) ('minomeet-install-' + [Guid]::NewGuid().ToString('N'))
    New-Item -ItemType Directory -Path $tempRoot | Out-Null
    try {
        $manifestPath = Join-Path $tempRoot 'SHA256SUMS.txt'
        Write-Host '[VERIFY] Downloading the official SHA-256 manifest.'
        Invoke-TrustedDownload -Url $manifest.browser_download_url -Destination $manifestPath -AllowedHosts @('github.com', 'release-assets.githubusercontent.com', 'objects.githubusercontent.com') -ExpectedSize ([long]$manifest.size) -TimeoutSec 120
        $expectedHash = Get-ManifestChecksum -Path $manifestPath -AssetName $assetName
        $cosignPath = Join-Path $tempRoot 'SHA256SUMS.txt.sigstore.json'
        $provenancePath = Join-Path $tempRoot $provenanceName
        if ($hasSigstore) {
            if (-not (Get-Command cosign -ErrorAction SilentlyContinue)) { throw 'This release publishes Sigstore evidence, but cosign is missing. Install cosign or use the manual verification guide; verification will not be skipped.' }
            $bundleAsset = Get-ReleaseAsset -Release $release -AssetName 'SHA256SUMS.txt.sigstore.json' -Tag $tag
            Invoke-TrustedDownload -Url $bundleAsset.browser_download_url -Destination $cosignPath -AllowedHosts @('github.com', 'release-assets.githubusercontent.com', 'objects.githubusercontent.com') -ExpectedSize ([long]$bundleAsset.size) -TimeoutSec 120
            & cosign verify-blob --bundle $cosignPath --certificate-identity-regexp "^https://github\.com/$script:Repository/\.github/workflows/release\.yml@" --certificate-oidc-issuer 'https://token.actions.githubusercontent.com' $manifestPath | Out-Null
            if ($LASTEXITCODE -ne 0) { throw "Sigstore verification failed. Do not install; report the issue at $script:SecurityUrl." }
            Write-Host 'Sigstore verified the release manifest.'
        } else { Write-Host 'No Sigstore checksum bundle is attached; SHA-256 verification will still run.' }
        if ($hasProvenance) {
            if (-not (Get-Command gh -ErrorAction SilentlyContinue)) { throw 'This release publishes GitHub provenance, but gh is missing. Install gh to verify it; verification will not be skipped.' }
            Invoke-TrustedDownload -Url $provenanceAsset.browser_download_url -Destination $provenancePath -AllowedHosts @('github.com', 'release-assets.githubusercontent.com', 'objects.githubusercontent.com') -ExpectedSize ([long]$provenanceAsset.size) -TimeoutSec 120
        } else { Write-Host 'No standalone GitHub provenance bundle is attached to this release.' }
        if ($CheckOnly) { Write-Host 'Check complete. The MSI was not downloaded or installed.'; return }

        $packagePath = Join-Path $tempRoot $assetName
        Write-Host "[DOWNLOAD] Downloading $assetName from the official GitHub release."
        Invoke-TrustedDownload -Url $asset.browser_download_url -Destination $packagePath -AllowedHosts @('github.com', 'release-assets.githubusercontent.com', 'objects.githubusercontent.com') -ExpectedSize ([long]$asset.size) -TimeoutSec 900
        $actualHash = (Get-FileHash -Algorithm SHA256 -Path $packagePath).Hash.ToLowerInvariant()
        if ($actualHash -cne $expectedHash) { throw "SHA-256 mismatch for $assetName. Do not open it; report the issue at $script:SecurityUrl." }
        Write-Host "[VERIFY] SHA-256 verified for $assetName."
        if ($hasProvenance) {
            & gh attestation verify $packagePath --repo $script:Repository --bundle $provenancePath --signer-workflow "$script:Repository/.github/workflows/release.yml" | Out-Null
            if ($LASTEXITCODE -ne 0) { throw "GitHub provenance verification failed. Do not install; report the issue at $script:SecurityUrl." }
            Write-Host 'GitHub verified the release workflow build provenance.'
        }
        $signature = Get-AuthenticodeSignature -FilePath $packagePath
        if ($signature.Status -eq 'NotSigned') {
            Write-Warning 'This MSI does not have a trusted Authenticode publisher signature. Windows SmartScreen may warn; do not disable SmartScreen.'
        } elseif ($signature.Status -ne 'Valid') {
            throw "The MSI Authenticode signature status is $($signature.Status). Do not install; report the issue at $script:SecurityUrl."
        }
        if ($DryRunOnly) { Write-Host 'Dry run succeeded. The MSI checksum and available evidence are valid; nothing was installed.'; return }
        if (Test-MinomeetInstalled) {
            $replacementConfirmation = Read-Host "Replace the existing Minomeet installation with $tag? Type YES to continue"
            if ($replacementConfirmation -cne 'YES') { throw 'Installation cancelled; the existing app and user data are unchanged.' }
        }
        Write-Host '[INSTALL] Starting the standard Windows Installer and UAC flow. No security settings are changed.'
        Invoke-Installer -PackagePath $packagePath -PackageFormat $PackageFormat
        Write-Host "Installed Minomeet $version. Meeting data remains in its existing user-data locations."
        if (-not $NoLaunch) { Write-Host 'Minomeet was not launched. Open it from the Start menu when ready.' }
    } finally {
        if (Test-Path -LiteralPath $tempRoot) { Remove-Item -LiteralPath $tempRoot -Recurse -Force }
    }
}

if ($Help) { Show-Usage; exit 0 }
if ($Version) { Write-Output "Minomeet installer $script:InstallerVersion"; exit 0 }
if ($Check -and $DryRun) { throw 'Choose either -Check or -DryRun, not both.' }
if ($MyInvocation.InvocationName -ne '.') {
    Invoke-MinomeetInstaller -RequestedVersion $AppVersion -PackageFormat $Format -CheckOnly:$Check -DryRunOnly:$DryRun
}
