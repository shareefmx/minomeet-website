<!-- Copyright (c) 2026 Seif Hashish. MIT License, see LICENSE. -->

# Quality report

Current checks run on 2026-12-13 against Minomeet v0.1.33 and the website worktree.

## Current status (2026-12-13)

- Latest stable release: v0.1.33, with 20 attached release assets. The current website metrics snapshot reports OpenSSF Scorecard 7.1/10, OpenSSF Best Practices Gold, Codecov overall coverage 80.19%, and 13 current security metrics with 0 stale or unavailable.
- Website verification: `npm run lint` passed; `npm run check` passed (715/715); `npm test` passed (10 metrics assertions, install CTA checks, feedback privacy checks, 44 macOS installer checks, and 16 Linux installer checks); `npm run typecheck` is not applicable because the site has no TypeScript.
- Local browser verification: 17 headless Chrome checks passed for navigation, recording demo controls, imports, settings, and modal interactions. Lighthouse scored 98 Performance and 100 Accessibility, Best Practices, and SEO.
- The six OpenSSF/REUSE/Codecov evidence links and the YouTube demo link return HTTP 200. The root, download, security, privacy, terms, installer, metrics JSON, sitemap, and robots routes returned the expected responses in local HTTP checks.
- **Production database privacy migration is pending.** An anonymous Supabase REST request asking for the `email` column with `limit=0` was accepted; no feedback rows were retrieved. The current patch adds a consent-gated, column-restricted migration and regression checks, but the migration must be applied and verified against production before deploying the website. See [feedback database privacy migration](feedback-privacy-migration.md).
- The website worktree has not been deployed to production. The live Supabase permission check and post-deployment verification remain blocked because no Supabase admin session or migration credential is available in this environment.
- A website-wide REUSE scan still reports legacy files without licensing metadata. The newly added migration and privacy regression script have SPDX headers, but existing asset/source provenance requires review before completing that broader cleanup.

The detailed report below records the earlier 2026-12-01 baseline and should be read as historical context, not current status.

## Baseline verification (2026-12-01)

## Commands

- npm install --package-lock=false --no-audit --no-fund: up to date in 220ms; no packages are declared.
- npm run lint: JavaScript syntax checks and CSS block balance passed.
- npm run check: 328 passed, 0 failed after the privacy and terms update.
- npm run typecheck: NOT APPLICABLE; the site contains no TypeScript.
- npm run build: NOT APPLICABLE; the site needs no artifact build. Vercel runs `npm run lint && npm run check` and serves `site/` as configured in `vercel.json`.
- Google OAuth reference follow-up: the attached Quick Reference was checked against the policy and in-product disclosure. The policy now explicitly covers prohibited uses, third-party disclosure limits, and how material Google-data policy changes will be disclosed. The desktop repository's `PRIVACY_POLICY.md` is synchronized with the published page.
- Desktop app verification after the in-product disclosure change: `npx tsc --noEmit` passed; `bun test tests/components/settings-meetings-tab.test.tsx` passed (7 tests, 127 assertions).
- Desktop app lint attempt: `npm run lint` could not execute ESLint because the app's frontend dependencies do not include ESLint.

## Browser checks

- Chromium was run at 360, 768, 1024, 1440, and 1920 CSS pixels wide. After the Google OAuth disclosure update, Home, Privacy, and Terms were rechecked at all five widths: 15/15 route-width checks returned HTTP 200, had no horizontal overflow, had no broken images, and produced no page errors.
- After deployment, Home, Privacy, Terms, Download, and Changelog on `https://minomeet.in` each returned HTTP 200. Their served HTML matched the committed local files byte-for-byte.
- The download, changelog, privacy, and terms routes returned HTTP 200. Unknown routes returned HTTP 404 and loaded the styled 404 page.
- No broken images were found. The mobile menu opened and closed, the FAQ disclosure opened, the theme choice persisted across reloads, and reduced-motion mode kept content visible without reveal animation.
- The template's dotted field now reacts to pointer movement with displaced dots and connecting lines; empty-space clicks create ripples. Theme changes update the field colors. At 360, 768, 1024, 1440, and 1920 pixels, the canvas initialized without page errors or horizontal overflow. Reduced-motion mode hides the animated canvas and retains the static dot grid.
- The only external request host observed was api.github.com for the release data. No analytics or tracking scripts were observed.
- The latest GitHub release returned by the API during the check was v0.1.23. It had no macOS, Windows, or Linux installer files, so all three cards displayed Coming soon. The configured API returned 15 releases for the changelog.
- With GitHub API access blocked, all platform cards changed to Not verified, no download links were shown, and the changelog displayed its fallback.
- Before-and-after screenshots at all requested widths are in docs/screenshots/. The updated Minomeet captures show the pointer effect over the template-matched dotted background.
- Refreshed Privacy screenshots and current Terms screenshots at all five widths are linked from [docs/screenshots/README.md](screenshots/README.md).

## Lighthouse 13.6.0

Local Lighthouse runs after the policy update, targeting Performance and Accessibility:

| Page | Preset | Performance | Accessibility |
| --- | --- | ---: | ---: |
| Home | Mobile | 100 | 100 |
| Home | Desktop | 100 | 100 |
| Privacy | Mobile | 100 | 100 |
| Privacy | Desktop | 100 | 100 |

Mobile Home metrics: First Contentful Paint 1.1 s, Largest Contentful Paint 1.9 s, Total Blocking Time 0 ms, and Cumulative Layout Shift 0.034. Mobile Privacy metrics: First Contentful Paint 0.9 s, Largest Contentful Paint 0.9 s, Total Blocking Time 0 ms, and Cumulative Layout Shift 0.034. Best practices and SEO categories were not included in these fresh runs.

## NOT TESTED

- Responsive visual checks and Lighthouse were not rerun against the live domain; those checks used the local server.
- Ownership/verification of `minomeet.in`, OAuth consent-screen policy URL, Cloud Console resubmission, and Google's acceptance of the updated disclosures.
- Desktop app linting; `npm run lint` reports that ESLint must be installed.
- Interactive installation of the v0.1.33 desktop packages was not performed. Website installer tests and release checksum/signature verification passed.
- Whether the two existing public contact addresses are still the preferred addresses.
