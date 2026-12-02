# Homepage Enhancement Report — Minomeet AI

**Date:** December 2, 2026
**Repository:** `minomeet-website`
**Scope:** Homepage (`site/index.html`) hero copy & animations, interactive code-generated Minomeet SVG logo, 4-item feature highlights, responsive software comparison section, and conversion CTA.

---

## 1. Executive Summary

The Minomeet website is a static HTML/CSS/vanilla-JavaScript site (`site/`) built with zero runtime framework dependencies and validated by `scripts/lint.mjs`, `scripts/check.mjs`, and `vercel.json`. All enhancements were implemented natively within the existing architecture, preserving the light/dark theme system, living dot-field background, GitHub release/download integration, navigation, footer, and strict zero-tracker policy.

Key outcomes:
- Updated the hero headline to **"Record it. / Transcribe it. / Ship the follow-up."** with staggered entrance motion and brand gradient accent, paired with the new privacy-first hero description.
- Replaced the static desktop preview image (`minomeet-demo-still.webp`) with a custom, code-generated inline SVG recreation of the official Minomeet logo (`site/animated-logo.js`) featuring staggered bar assembly, idle breathing/floating, orbital backdrop, and cursor-responsive 3D tilt, layer parallax, and spotlight glow.
- Replaced the 3 hero bullets with the 4 requested feature highlights (**On-device transcription**, **Built-in local AI**, **1-click follow-up emails**, **Ask your meetings**) in a single horizontal row on desktop.
- Added the **"See how Minomeet compares."** section immediately after `#download` (`site/comparison-data.js` + `site/comparison.js`) covering 16 features across 5 categories and 6 products, with a highlighted Minomeet column, accessible SVG indicators, expandable feature details, and a mobile competitor-switcher experience.
- Added the **"Your meetings. Your data. Your AI."** conversion CTA below the comparison table, wired to the existing `#download` section and GitHub repository.

---

## 2. Before-and-After Changes

| Area | Before | After |
| --- | --- | --- |
| **Hero Headline** | `Meetings in. Minutes out.` | `Record it.` / `Transcribe it.` / `Ship the follow-up.` (gradient accent on final line, staggered entrance) |
| **Hero Description** | `Bring an audio or video recording into Minomeet. Transcribe on your device, shape Minutes of Meeting, and keep the follow-up close.` | `Bring live calls or audio and video files straight into Minomeet. Turn raw talk into grounded Minutes of Meeting in seconds—right on your device.` |
| **Hero Right Visual** | Static `<img src="assets/minomeet-demo-still.webp">` desktop preview | Interactive code-generated inline SVG Minomeet logo with orbital backdrop, particles, 3D cursor tilt, and parallax bars |
| **Hero Feature Highlights** | 3 text bullets (`On-device transcription`, `5 MOM templates`, `Local storage`) | 4 icon-paired highlights in 1 desktop row (`On-device transcription`, `Built-in local AI`, `1-click follow-up emails`, `Ask your meetings`) |
| **Post-Download Section** | Jumped directly from `#download` to `#faq` | `#compare` section (`THE MINOMEET DIFFERENCE`) with 16-row comparison table, legend, footnote, sources, and conversion CTA |

---

## 3. Files Created and Modified

### Created
- `site/animated-logo.js` — Interactive 3D tilt, bar parallax, cursor spotlight, IntersectionObserver off-screen pause, and clean teardown for the inline SVG logo.
- `site/comparison-data.js` — Centralized, JSDoc-typed dataset (`window.MINOMEET_COMPARISON_DATA`) for all 6 products, 5 categories, 16 features, platform/plan notes, beta tags, verification sources, and `lastVerified` date (`2026-12-02`).
- `site/comparison.js` — Renders the legend, semantic desktop `<table>`, expandable feature detail toggles (`?`), mobile competitor selector + comparison cards, and verification source links from `comparison-data.js`.
- `HOMEPAGE_ENHANCEMENT_REPORT.md` — This report.

### Modified
- `site/index.html` — Updated hero copy, 4 feature highlights with inline SVG icons, inline Minomeet SVG logo stage, `#compare` section markup, CTA, and deferred script tags.
- `site/styles.css` — Added hero headline reveal, 4-item highlight layout, animated logo stage/backdrop/orbit/particle styles, desktop & mobile comparison table styles, and responsive breakpoints (while adhering to `check.mjs` rules: no `backdrop-filter`, no `mix-blend-mode`, at most one `will-change`, and no forbidden color names).
- `site/main.js` — Lowered `revealObserver` threshold from `0.12` to `0.02` with `-20px` bottom rootMargin so tall sections reveal reliably on mobile viewports.

---

## 4. Animated Logo Implementation Details

- **Geometry Analysis:** Measured `site/assets/logo-128.png` pixel-by-pixel (`128×128` viewBox): rounded squircle (`x=12, y=12, width=104, height=104, rx=24`), vertical blue gradient (`#0566ff` → `#003bd1` → `#001996`), subtle top-left sheen, and 12 rounded vertical waveform bars arranged in the exact official Minomeet proportions.
- **Entrance & Idle Motion:** On load, `.hero-logo-stage` receives `.is-assembled`, triggering staggered `scaleY` + `opacity` bar assembly (`38ms` per bar), followed by a gentle 4.2s breathing cycle and 6s subtle vertical float.
- **Backdrop:** Soft radial glow, masked `36px` architectural grid, dual counter-rotating dashed orbital rings, and 4 lightweight floating particles.
- **Performance & Accessibility:** Animations pause automatically when off-screen via `IntersectionObserver` (`is-offscreen`), and `@media (prefers-reduced-motion: reduce)` disables all motion and renders the logo fully assembled immediately.

---

## 5. Mouse Interaction Implementation

- **Pointer Capability Guard:** Cursor tracking in `site/animated-logo.js` activates only when `(hover: hover) and (pointer: fine)` matches; touch devices receive the clean CSS assembly and idle pulse without pointer listeners.
- **3D Tilt & Parallax:** `pointermove` normalizes cursor coordinates `[-1, 1]` within the logo stage and interpolates via a `requestAnimationFrame` spring (`SPRING = 0.12`, `MAX_TILT = 11deg`, `MAX_SHIFT = 7px` on `.logo-layer-bars`).
- **Dynamic Spotlight:** Updates `.hero-logo-spotlight` radial gradient position smoothly with cursor movement.
- **Rest & Cleanup:** On `pointerleave` or `window.blur`, targets reset to `(0, 0)` and the `rAF` loop automatically stops once settled. All listeners, timers, and observers are cleaned up on `pagehide`.

---

## 6. Responsive Layout Decisions

- **Hero Highlights:** Single horizontal row on desktop (`>= 1181px`), 2×2 grid on tablet/mobile (`381px–1180px`), and stacked 1-column list on narrow mobile (`<= 380px`).
- **Comparison Table (`1280px–1920px`):** All 7 columns (Feature + 6 products) display side-by-side inside a `1240px` container with highlighted Minomeet column.
- **Comparison Table (`768px–1023px`):** Horizontally scrollable container with `position: sticky; left: 0` on the Feature column and a subtle scroll hint.
- **Comparison Mobile (`< 768px`):** Switches to `MobileComparisonTable` with pill buttons (`Meetily`, `Granola`, `MacWhisper`, `Otter.ai`, `Fireflies.ai`), a `<select>` fallback on `<= 380px`, a sticky `Minomeet | Competitor` header, and all 16 features grouped by category.

---

## 7. Comparison Table Verification Results & Sources

All claims were checked against official product pages, pricing pages, documentation, and Minomeet's GitHub repository/releases as of **December 2, 2026**:
- **Minomeet (`v0.1.26`):** Verified via the public GitHub release — it publishes macOS (`.dmg`, Apple Silicon & Intel) and Windows (`-setup.exe`, `.msi`) installers. The macOS app is ad-hoc signed and not notarized. Linux binary packages are not attached to `v0.1.26`, so Cross-Platform Support is labeled `macOS & Windows` with a note that Linux is available via source. External AI providers are noted as requiring internet access and separate API usage. `AI Interpreter` is marked `Beta`.
- **Meetily (`meetily.ai`):** Verified MIT-licensed Community Edition with native macOS and Windows apps, Linux available from source, local processing, and paid Pro features such as PDF/DOCX exports, diarization, and meeting detection.
- **Granola (`granola.ai`):** Verified bot-free macOS & Windows (+ iOS/Android) notepad using cloud AI processing, with 30-day history on Basic ($0) and unlimited history/integrations on Business ($14/user/mo) and Enterprise ($35/user/mo).
- **MacWhisper (`goodsnooze.gumroad.com/l/macwhisper`):** Verified Mac and iOS apps (no Windows/Linux desktop app), local transcription, free and one-time Pro editions, with Pro system-audio recording and advanced export features.
- **Otter.ai (`otter.ai/pricing`):** Verified cloud-only, bot-based (`OtterPilot`), 300 min/mo & 30-min/conversation free cap, 3 lifetime file imports on free tier, and paid Pro/Business/Enterprise plans.
- **Fireflies.ai (`fireflies.ai/pricing`):** Verified cloud-based, bot-based (`Notetaker`), 400-minute Free storage limit, `AskFred` AI chat and credit-based advanced AI features, plus paid Pro/Business/Enterprise plans. Credit limits and cadence can vary by account and signup date.

---

## 8. Accessibility Improvements

- Semantic `<table>`, `<caption>`, `<th scope="col">`, `<th scope="colgroup">`, and `<th scope="row">` structure.
- Availability indicators never rely on color alone: distinct SVG shapes (checkmark, horizontal-bar circle, cross, question mark) paired with `aria-label`, `title`, and text labels.
- Keyboard-accessible `?` detail buttons (`aria-expanded`) for feature explanations and `tablist`/`tab` + `<select>` controls on mobile.
- `prefers-reduced-motion: reduce` respected in both CSS and JS.

---

## 9. Performance, Browser & Device Testing Results

- **Static & Policy Checks (`npm run lint && npm run check`):**
  - `lint`: All 10 JS/MJS files passed syntax checks; CSS block balance passed.
  - `check`: **400 passed, 0 failed** (including copyright headers, zero trackers, no `backdrop-filter`/`mix-blend-mode`, `<= 1` `will-change`, no forbidden colors, valid links and metadata).
  - `typecheck`: Reported `NOT APPLICABLE` (static JS site with no TypeScript files).
- **Playwright Browser Testing:**
  - **Chrome (`channel='chrome'`):** Tested at all 9 required widths (`1920`, `1440`, `1280`, `1024`, `768`, `430`, `390`, `375`, `320`). **0 console errors**, **0 page errors**, **0 horizontal overflow** at every width, 3 single-line hero phrases, 4 highlights in 1 row at `1280px+`, logo assembled (`is-assembled`), 3D tilt verified on hover, 16 comparison rows & 6 product columns verified, and mobile competitor switching (`Granola`) verified.
  - **Microsoft Edge (`channel='msedge'`):** Tested at `1440px` and `390px` — **0 page errors**, **0 horizontal overflow**.
  - **WebKit / Safari:** Automated launch via Playwright failed because the local `webkit-2311` Playwright binary was not downloaded in `~/Library/Caches/ms-playwright/`. Firefox was not installed on the test machine.

---

## 10. Bugs Identified and Fixed During QA

1. **Hero headline wrapping:** `"Ship the follow-up."` initially wrapped to `"Ship the follow-"` / `"up."` at `1440px` and `390px`. Fixed by setting `white-space: nowrap` on `.hero-line` and tuning `clamp()` font sizes across desktop and mobile.
2. **Mobile comparison reveal threshold:** `.compare-mobile-wrap` had `.reveal` with `IntersectionObserver` `threshold: 0.12`, which prevented the tall 16-card container from revealing immediately on `390×900` viewports. Fixed by removing `.reveal` from `.compare-desktop-wrap` and `.compare-mobile-wrap` (keeping comparison content immediately accessible) and lowering `revealObserver` threshold in `site/main.js` to `0.02`.

---

## 11. Final Production Build Status

- `npm run lint`: **PASS**
- `npm run check`: **PASS (342/342 checks)**
- Ready for static deployment (`site/` output directory per `vercel.json`).
