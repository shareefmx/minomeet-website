<!-- Copyright (c) 2026 Seif Hashish. MIT License, see LICENSE. -->

# Template analysis

Analysis of the supplied local website template, completed on 2026-12-01 before migration.

## Framework and runtime

- The template is a static HTML, CSS, and JavaScript site. It does not use a frontend framework, TypeScript, Tailwind, or a component library.
- Its package version is 1.0.0. The package has no runtime or development dependencies and declares Node.js 18 or later for its local server and maintenance scripts.
- The installed environment reported Node.js v22.23.5 and npm 10.9.9.
- There is no bundler, transpiler, or build script. The deployable site is the site/ directory.

## Folder structure

- site/ contains the one-page site, runtime scripts, styles, favicon set, social image, manifest, search files, headers, and image placeholders.
- site/index.html contains all visitor-facing copy and section markup.
- site/styles.css contains the design tokens, layout, components, responsive rules, theme palettes, and reduced-motion styles.
- site/boot.js selects a theme before first paint, marks the document for progressive enhancement, requests web fonts, and includes a visibility safety timer.
- site/main.js implements the theme control, mobile navigation, tabs, copy controls, video-on-demand behavior, resource menu, reveal behavior, and the dotted field.
- site.config.json stores title, description, domain, theme colors, social metadata, links, and optional video data.
- scripts/apply.mjs applies settings to generated metadata and search files; scripts/check.mjs checks the template rules; scripts/serve.mjs runs a local-only static server.
- social/social-card-source.html is the editable source for the social card. docs/GUIDE.md documents search metadata, icons, and release preparation. examples/demo/ contains a second sample site.

## Page and component inventory

The template has one page. Its section order is:

1. Optional announcement strip.
2. Sticky header with wordmark, section navigation, resources dropdown, theme control, primary action, and compact menu.
3. Hero with one heading, supporting copy, two actions, metadata, and a screenshot slot.
4. Optional figures strip.
5. Three-column feature section.
6. Three-step walkthrough.
7. Optional video section with click-to-load embeds.
8. Platform install tabs with copy buttons.
9. Native disclosure FAQ.
10. Closing call to action and multi-column footer.

Reusable visual patterns are implemented as semantic HTML and CSS classes rather than framework components. There are no third-party animation libraries.

## Styling, type, and motion

- CSS custom properties in site/styles.css define the light and dark color tokens, type stacks, spacing, width, radius, and easing.
- Original light tokens include background #fbfaf7, panel #ffffff, text #14130f, muted text #6a675f, borders #e4e1d8 and #cfcbbf, blue accent #1f3fd1, and pale green marker #e4f6a3.
- Original dark tokens include background #0f0f0d, panel #151513, text #f1efe8, blue accent #93a6ff, and marker #d4ff3a.
- The original type pair is Geist and Geist Mono. boot.js requests both from Google Fonts after the first paint, with system sans-serif and monospace fallbacks.
- The dot field is a custom canvas effect in main.js. Other motion is custom JavaScript and CSS for reveals, menus, tabs, theme changes, and the headline mark.
- Reduced-motion handling is present in both main.js and styles.css; content remains visible if scripts fail or are delayed.

## Copy, images, and configuration

- Copy and page structure: site/index.html.
- Site-wide title, description, canonical domain, social card, banner, links, and optional videos: site.config.json.
- Site visuals: site/assets/; the initial screenshot and video poster are placeholders.
- Favicons and install metadata: the icon files and site/site.webmanifest.
- Search metadata: site/robots.txt, site/sitemap.xml, and site/llms.txt, synchronized by scripts/apply.mjs.
- Styling and behavior: site/styles.css, site/boot.js, and site/main.js.

## Run results, unchanged source

The template was run before any of its files were copied or adapted:

- An isolated npm install --no-audit --no-fund completed with "up to date in 256ms"; the package has no dependencies.
- npm run check reported "106 passed, 0 failed".
- npm run dev served the original site/ at http://127.0.0.1:4173; an HTTP request returned 200.
- Chromium screenshots were visually inspected at 360, 768, 1024, 1440, and 1920 pixels wide. The generic source-demo screenshots were not retained. Before-and-after Minomeet captures at those widths are saved in docs/screenshots/before-<width>.png and docs/screenshots/minomeet-<width>.png.
- npm run build returned npm's "Missing script: build" message. This is expected for this static template, which has no build step.
- NOT TESTED: Lighthouse on the unmodified template.

## License review

The supplied LICENSE is MIT and permits copying, modification, distribution, sublicensing, and commercial use, subject to retaining the copyright and permission notice. The accompanying terms exclude the product name, logo, wording, and identity from the code license and prohibit implying endorsement. The migration uses the licensed static-site structure and code, retains the required attribution in reused files, and replaces the demo identity and placeholder content.

## Migration map

| Minomeet route or section | Destination |
| --- | --- |
| Home | site/index.html |
| Features | Home section at #features |
| How it works | Home section at #how-it-works |
| Privacy overview | Home section at #privacy |
| Download | Home section at #download and dedicated site/download/ page |
| FAQ | Home section at #faq |
| Changelog | Dedicated site/changelog/ page reading public GitHub releases |
| Privacy policy | Dedicated site/privacy/ page |
| Terms | Dedicated site/terms/ page |
| 404 | site/404.html |

The source template had one page, so it did not have dedicated download, changelog, privacy, terms, or 404 routes. Those pages were added in the same static layout. A separate Features or How it works route was not part of Minomeet's prior route set; both remain sections on the home page. The template's placeholder video and install-command sections were omitted because no video or application install commands were supplied. Current release files are linked directly from GitHub instead.
