# Minomeet AI Website (`minomeet-website`)

Static marketing, privacy policy, terms, changelog, and release-aware download website for **Minomeet AI** (`shareefmx/Minomeet-Desktop-Application`).

Built with **Next.js 14** (`output: 'export'`), **TypeScript**, and **Tailwind CSS** — chosen over Astro because the desktop app frontend already uses Next.js 14, keeping a single React/TypeScript stack and supporting static HTML export with client-side GitHub release hydration.

## Configuration

All repository metadata, contact email, social links, feature cards, FAQ items, and notarization status live in [`src/config/site.config.ts`](src/config/site.config.ts).

- **No hard-coded version**: Release version, date, asset filename, and size are fetched from `https://api.github.com/repos/shareefmx/Minomeet-Desktop-Application/releases/latest` at build time and refreshed on the client with a 6-hour `localStorage` cache.
- **Gatekeeper note**: Controlled by `siteConfig.isNotarized` (`false` until Apple notarization is active).
- **Custom visuals**: Drop real app screenshots into `public/screens/` if desired. Currently includes interactive HTML/CSS window mockups plus a captured application demo reel in `public/media/minomeet-demo.mp4` (and `minomeet-demo.gif`).

## Local Development

```bash
npm install
npm run dev
```

Open `http://localhost:3000`.

## Build & Verification

```bash
npm run lint
npm run typecheck
bun test tests/
npm run build
```

Static HTML/CSS/JS output is generated in `./out`.

Preview the static export locally:

```bash
npm run start
```

## Deployment

### GitHub Pages

Configured in [`.github/workflows/pages.yml`](.github/workflows/pages.yml):

1. Enable **Settings → Pages → Source: GitHub Actions**.
2. If using a custom domain (recommended for Google OAuth verification, e.g. `https://minomeet.in`):
   - Set repository variable `NEXT_PUBLIC_SITE_URL=https://minomeet.in`.
   - The workflow automatically leaves `NEXT_PUBLIC_BASE_PATH` empty when `NEXT_PUBLIC_SITE_URL` is set, and falls back to `steps.pages.outputs.base_path` on `github.io` subpaths.

### Vercel

1. Import `minomeet-website` in Vercel.
2. Framework preset: **Next.js**.
3. Output directory: `out` (since `output: 'export'` is enabled in `next.config.mjs`).
4. Set environment variable `NEXT_PUBLIC_SITE_URL=https://minomeet.in` (and leave `NEXT_PUBLIC_BASE_PATH` unset).

## Google OAuth Consent Screen URLs

Assuming custom domain `https://minomeet.in`:

- **Authorized domain**: `minomeet.in`
- **Application home page**: `https://minomeet.in/`
- **Application privacy policy link**: `https://minomeet.in/privacy/`
- **Application terms of service link**: `https://minomeet.in/terms/`

## Dependencies

### Runtime

- `next` (`^14.2.28`): Static site generation (`output: 'export'`), routing, font optimization (`next/font/google`), sitemap, and robots generation.
- `react` & `react-dom` (`^18.3.1`): UI rendering for pages and interactive components (FAQ accordion, demo reel, release fetcher).
- `lucide-react` (`^0.468.0`): Lightweight tree-shaken SVG icons.

### Development

- `typescript`, `@types/node`, `@types/react`, `@types/react-dom`: Static type checking.
- `tailwindcss`, `postcss`, `autoprefixer`: Utility-first CSS styling.
- `eslint`, `eslint-config-next`: Next.js and accessibility linting.
