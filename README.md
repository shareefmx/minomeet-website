<!-- Copyright (c) 2026 Seif Hashish. MIT License, see LICENSE. -->

# Minomeet AI Website

Static website for Minomeet AI. It uses plain HTML, CSS, and JavaScript and has no application runtime dependencies. The deployable site is in `site/`.

## Local preview

Run `npm run dev` and open http://127.0.0.1:4173. The local server binds to loopback only.

Run `npm run lint` for JavaScript syntax and CSS checks. Run `npm run metrics` to refresh the security snapshot from public Scorecard, Best Practices, Codecov, REUSE, and GitHub APIs; source failures preserve the last successful values with a stale label. Run `npm run check` to validate page metadata, local links, installers, and the snapshot. `npm test` runs snapshot tests and the macOS/Linux installers' mocked tests; Windows PowerShell tests and current-release dry runs run in the Windows Actions job. `npm run typecheck` reports that typechecking does not apply. Vercel refreshes metrics and validates tests as part of deployment, then publishes `site/`.

## Pages and files

- `site/index.html` contains the home page, features, privacy overview, platform-aware quick install, downloads, and live trust cards.
- `site/download/`, `site/changelog/`, `site/privacy/`, `site/security/`, and `site/terms/` contain the supporting pages. `site/404.html` is the not-found page.
- `site/install.sh` is the public macOS installer endpoint at `https://minomeet.in/install.sh`. It detects Apple Silicon, Intel, and Rosetta; downloads the latest stable architecture-specific DMG; verifies the release SHA-256 manifest and app bundle; and asks before replacing an existing installation. It does not use `sudo` or remove quarantine attributes.
- `site/install-linux.sh` is the public Linux x86_64 installer at `https://minomeet.in/install-linux.sh`. It verifies the exact AppImage or optional DEB against the release manifest; the default installs per-user under `~/.local` without `sudo`, and the DEB path asks before using `sudo apt`.
- `site/install.ps1` is the public Windows x64 PowerShell 5.1+ installer at `https://minomeet.in/install.ps1`. It verifies the exact MSI and uses the normal Windows Installer/UAC flow without changing the execution policy or disabling SmartScreen.
- `site/security-metrics.json` is the last committed metrics snapshot and API-failure fallback. On each deployment, `scripts/update-security-metrics.mjs` fetches source data and writes the deploy-time snapshot. The security page shows the exact latest workflow results and release attachments rather than assuming that generated attestations exist.
- `scripts/test-installer.sh`, `scripts/test-installer-linux.sh`, and `scripts/test-installer-windows.ps1` test release metadata, checksums, install-path safety, and PowerShell validation. CI also runs checksum-verified Linux and Windows dry runs against the current stable release without installing it.
- site/styles.css contains the light and dark palettes and responsive layout. The page defaults to light mode.
- site/boot.js and site/main.js handle the theme, menu, reduced-motion-aware effects, and release data.
- site/site-config.js contains the public site address, contact addresses, and public GitHub release endpoints.
- site/assets/ contains Minomeet's supplied logo, app preview, favicon, and Open Graph image.
- site/robots.txt, site/sitemap.xml, site/llms.txt, and site/site.webmanifest contain public site metadata.

The download cards and changelog request public release data from GitHub in the visitor's browser. Security metrics are refreshed at build time and served from the same origin; the browser does not call the metrics providers directly. The site caches public release responses and the theme preference in browser storage.

## macOS install guidance

Platform-aware install commands are shown on the homepage and download page. macOS uses the verified DMG installer; Linux uses the verified x86_64 AppImage by default and offers an optional DEB install; Windows verifies and installs the x64 MSI through PowerShell. Each script checks available Sigstore or GitHub provenance evidence instead of silently skipping it. Users can inspect all installer sources at `/install.sh`, `/install-linux.sh`, and `/install.ps1`. The macOS app is ad-hoc signed and not notarized by Apple; the site links Apple's supported Open Anyway process and tells users to stop and report a “damaged” warning. It does not recommend clearing quarantine or disabling Gatekeeper. Windows SmartScreen remains enabled and the missing Authenticode signature is stated. Linux choices reflect the attached DEB and AppImage assets; the page does not claim an RPM is available.

### Quick install commands

On macOS, open Terminal and run:

```sh
(d=$(mktemp -d) && trap 'rm -rf "$d"' EXIT && curl -fsSL https://minomeet.in/install.sh -o "$d/install.sh" && bash "$d/install.sh")
```

On Linux x86_64, open a terminal and run:

```sh
(d=$(mktemp -d) && trap 'rm -rf "$d"' EXIT && curl -fsSL https://minomeet.in/install-linux.sh -o "$d/install-linux.sh" && bash "$d/install-linux.sh")
```

On Windows x64, open PowerShell 5.1 or later and run:

```powershell
& ([scriptblock]::Create((Invoke-WebRequest -UseBasicParsing -Uri 'https://minomeet.in/install.ps1').Content))
```

The Windows command does not change the PowerShell execution policy. Review each linked installer source before running it. The scripts select a stable release and verify the exact package against its release SHA-256 manifest. Use the manual download links when you prefer not to run an installer command.

## Deployment

GitHub Actions validates the static files and runs installer and metrics tests on pushes and pull requests. It also runs Linux and Windows stable-release dry runs without installing either package. Vercel refreshes public metrics, runs static checks, applies cache and content-type headers for the three installer endpoints, and publishes the site from the repository root. The configured canonical domain is https://minomeet.in.

### Vercel

Import the repository with the repository root (`.`) as the project root. `vercel.json` selects the Other framework preset, skips dependency installation, refreshes public security data, runs lint, static-site checks, and tests, and publishes `site/` as the output directory. Keep the project root at `.` so the checked-in Vercel configuration is applied.

## Product copy

The site uses the supplied product facts: on-device transcription with Parakeet or Whisper, audio and video import, Minutes of Meeting with 5 templates, follow-up email, Ask Your Meetings, calendar view, AI Interpreter (Beta), exports, and local storage.
