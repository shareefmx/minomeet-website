<!-- Copyright (c) 2026 Seif Hashish. MIT License, see LICENSE. -->

# Minomeet AI Website

Static website for Minomeet AI. It uses plain HTML, CSS, and JavaScript and has no runtime or build dependencies. The deployable site is in site/.

## Local preview

Run npm run dev and open http://127.0.0.1:4173. The local server binds to loopback only.

Run npm run lint for JavaScript syntax and source checks. Run npm run check to validate page metadata, local links, images, and the static-site rules. There is no TypeScript code; npm run typecheck reports that typechecking does not apply. There is no build command: deploy site/ directly.

## Pages and files

- site/index.html contains the home page, features, how-it-works, privacy overview, download cards, and FAQ.
- site/download/, site/changelog/, site/privacy/, and site/terms/ contain the supporting pages. site/404.html is the not-found page.
- site/styles.css contains the light and dark palettes and responsive layout. The page defaults to light mode.
- site/boot.js and site/main.js handle the theme, menu, reduced-motion-aware effects, and release data.
- site/site-config.js contains the public site address, contact addresses, and public GitHub release endpoints.
- site/assets/ contains Minomeet's supplied logo, app preview, favicon, and Open Graph image.
- site/robots.txt, site/sitemap.xml, site/llms.txt, and site/site.webmanifest contain public site metadata.

The download cards and changelog request public release data from GitHub in the visitor's browser. The site caches public release responses and the theme preference in browser storage. It has no analytics or tracking scripts.

## macOS install guidance

The download page directs users to choose the `aarch64` DMG for Apple Silicon or the `x64` DMG for Intel, verify `SHA256SUMS.txt`, and drag Minomeet into Applications. For the “damaged” warning, it documents `xattr -dr com.apple.quarantine /Applications/Minomeet.app`, followed by Control-click > Open, only for a checksum-verified release download. The macOS app is ad-hoc signed and is not notarized by Apple; the instructions do not disable Gatekeeper.

## Deployment

GitHub Actions validates the static files on pushes and pull requests. Vercel publishes the site from the repository root using the checked-in configuration. The configured canonical domain is https://minomeet.in.

### Vercel

Import the repository with the repository root (`.`) as the project root. `vercel.json` selects the Other framework preset, skips dependency installation, runs the lint and static-site checks, and publishes `site/` as the output directory. Keep the project root at `.` so the checked-in Vercel configuration is applied.

## Product copy

The site uses the supplied product facts: on-device transcription with Parakeet or Whisper, audio and video import, Minutes of Meeting with 5 templates, follow-up email, Ask Your Meetings, calendar view, AI Interpreter (Beta), exports, and local storage.
