# Julián Petric — portfolio

Personal portfolio of Julián Petric, a full-stack engineer: a one-page site with a hero, selected work, experience, skills and contact, plus one page per case study. It is a Next.js 16 static export styled with Tailwind 4, with Vercel Web Analytics as its only script and no client-side data fetching.

Live: https://www.julianpetric.dev

## Run locally

Node 24 (see `.nvmrc`; `engines` accepts Node 20 or newer).

```bash
npm install
npm run dev        # development server on http://localhost:3000
npm run build      # static export into out/
npm run lint
npm run typecheck
npm run images     # regenerate responsive AVIF/WebP screenshots
```

## Editing content

All user-facing text, numbers and links live in `content/site.ts`, typed by `content/types.ts`. Components only render what that object contains.

- **Change a number or link:** edit the value in `content/site.ts`. The type checker flags missing or misspelled fields.
- **Add a screenshot:** put a PNG in `assets/screenshots/` named `<slug-prefix>-<mobile|desktop>-<n>.png` (`casabor-*` goes to `casabor`, `blue-*` to `blue-ledger`, `pitch-*` to `pitch-shifter`). Mobile sources are 780×1688, desktop sources 1440×900. Run `npm run images`, which writes `-<width>.avif` and `-<width>.webp` files into `public/work/<slug>/`. Then add a `Shot` entry with `alt` text to the case in `content/site.ts`.
- **Replace the CV:** overwrite `public/cv.pdf`. It is served at `/cv.pdf`.
- **Edit a case study:** change the matching entry in `work.cases` in `content/site.ts`. The order of that array is the display order.

## Structure

Each case study is its own route, `/work/<slug>`, so that:

- each case is a shareable URL with its own title, description and Open Graph image;
- pages work without JavaScript;
- one dynamic route file renders all cases from data, so adding or editing a case only touches `content/site.ts`.

Other generated files: `sitemap.xml`, `robots.txt`, `icon.svg`, and the Open Graph images.

## No client JavaScript

The exported pages ship no framework JavaScript. `npm run build` runs `next build` and then `scripts/strip-client-js.mjs`, which removes every `<script>` (except JSON-LD) and script preload hint from `out/**/*.html` and deletes the RSC payload and JS chunks. The site has no client components and nothing on it needs scripting, so the React runtime would only add main-thread blocking time on mobile.

The one script left is Vercel Web Analytics. The same step bundles `scripts/analytics-entry.mjs` (which calls `inject` from `@vercel/analytics`) with esbuild into `out/analytics.<hash>.js`, which contains no React, and adds one deferred `<script>` for it to the `<head>` of every page. At runtime it loads `/_vercel/insights/script.js`, which Vercel serves once Web Analytics is enabled for the project. `NEXT_PUBLIC_VERCEL_OBSERVABILITY_BASEPATH` and `NEXT_PUBLIC_VERCEL_OBSERVABILITY_CLIENT_CONFIG`, when set at build time, are inlined into the bundle.

Constraint: a client component, or anything else that needs JavaScript, only works after the strip step is removed from the `build` script in `package.json`.

## Deploy

The Vercel project is `julian-petric`; `vercel.json` sets the build command to `npm run build`. Deploy to production from this directory with:

```bash
vercel --prod
```

To deploy on every push to `main`, connect the repository under the project's Settings, then Git (requires the Vercel GitHub app to have access to `julipetric/portfolio`).

## Custom domain

1. In the Vercel dashboard open the project, then Settings, then Domains, and add the domain.
2. At the DNS provider, create the records the dashboard shows for that domain. Typically this is an `A` record for the apex domain pointing to `76.76.21.21` and a `CNAME` record for `www` pointing to `cname.vercel-dns.com`. Alternatively, switch the domain to Vercel's nameservers.
3. Wait until the dashboard shows the domain as valid and HTTPS is issued.
4. Set `url` in `content/site.ts` to the new origin so the canonical URLs, Open Graph metadata and sitemap use it, then push to `main`.

## Fonts and licenses

Bricolage Grotesque and Source Serif 4 are licensed under the SIL Open Font License (`assets/fonts/OFL.txt`). The screenshots show products built by Julián Petric.
