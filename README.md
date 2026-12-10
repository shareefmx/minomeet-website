<!-- Copyright (c) 2026 Seif Hashish. MIT License, see LICENSE. -->

# Minomeet AI Website

Static website for Minomeet AI. It uses plain HTML, CSS, and JavaScript and has no application runtime dependencies. The deployable site is in `site/`.

## Local preview

Run `npm run dev` and open http://127.0.0.1:4173. The local server binds to loopback only.

Run `npm run lint` for JavaScript syntax and CSS checks. Run `npm run metrics` to refresh the security snapshot from public Scorecard, Best Practices, Codecov, REUSE, and GitHub APIs; source failures preserve the last successful values with a stale label. Run `npm run check` to validate page metadata, local links, the installer, and the snapshot. `npm test` runs snapshot unit tests and the macOS installer's mocked tests. `npm run typecheck` reports that typechecking does not apply. Vercel refreshes metrics and validates tests as part of deployment, then publishes `site/`.

## Pages and files

- `site/index.html` contains the home page, features, privacy overview, platform-aware quick install, downloads, and live trust cards.
- `site/download/`, `site/changelog/`, `site/privacy/`, `site/security/`, and `site/terms/` contain the supporting pages. `site/404.html` is the not-found page.
- `site/install.sh` is the public macOS installer endpoint at `https://minomeet.in/install.sh`. It detects Apple Silicon, Intel, and Rosetta; downloads the latest stable architecture-specific DMG; verifies the release SHA-256 manifest and app bundle; and asks before replacing an existing installation. It does not use `sudo` or remove quarantine attributes.
- `site/security-metrics.json` is the last committed metrics snapshot and API-failure fallback. On each deployment, `scripts/update-security-metrics.mjs` fetches source data and writes the deploy-time snapshot. The security page shows the exact latest workflow results and release attachments rather than assuming that generated attestations exist.
- `scripts/test-installer.sh` tests the installer with mocked release metadata and file operations. The live install endpoint should only be advertised after verifying the deployed shell response.
- site/styles.css contains the light and dark palettes and responsive layout. The page defaults to light mode.
- site/boot.js and site/main.js handle the theme, menu, reduced-motion-aware effects, and release data.
- site/site-config.js contains the public site address, contact addresses, and public GitHub release endpoints.
- site/assets/ contains Minomeet's supplied logo, app preview, favicon, and Open Graph image.
- site/robots.txt, site/sitemap.xml, site/llms.txt, and site/site.webmanifest contain public site metadata.

The download cards and changelog request public release data from GitHub in the visitor's browser. Security metrics are refreshed at build time and served from the same origin; the browser does not call the metrics providers directly. The site caches public release responses and the theme preference in browser storage.

## macOS install guidance

On macOS, the quick install command fetches the official script over HTTPS. The installer detects Apple Silicon, Intel, or Rosetta, fetches the latest stable release, verifies the exact architecture DMG against `SHA256SUMS.txt`, checks the mounted app, asks before replacement, and rolls back if replacement fails. Users can also choose a manual installer and follow the checksum instructions. The current app is ad-hoc signed and not notarized by Apple; the site links Apple's supported Open Anyway process and tells users to stop and report a “damaged” warning. It does not recommend clearing quarantine or disabling Gatekeeper. Windows SmartScreen is preserved and the missing Authenticode signature is stated. Linux choices reflect the attached DEB and AppImage assets; the page does not claim an RPM is available.

## Deployment

GitHub Actions validates the static files and runs installer and metrics tests on pushes and pull requests. Vercel refreshes public metrics, runs the same checks, applies cache and content-type headers for `/security-metrics.json` and `/install.sh`, and publishes the site from the repository root. The configured canonical domain is https://minomeet.in.

### Vercel

Import the repository with the repository root (`.`) as the project root. `vercel.json` selects the Other framework preset, skips dependency installation, refreshes public security data, runs lint, static-site checks, and tests, and publishes `site/` as the output directory. Keep the project root at `.` so the checked-in Vercel configuration is applied.

## Product copy

The site uses the supplied product facts: on-device transcription with Parakeet or Whisper, audio and video import, Minutes of Meeting with 5 templates, follow-up email, Ask Your Meetings, calendar view, AI Interpreter (Beta), exports, and local storage.
