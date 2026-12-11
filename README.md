# DeveloperNow

Official website of **DeveloperNow** — digital products independently designed and developed by **Melek Gürel**.

It presents two apps that are live on Google Play:

- **Health Tracker AI**: AI-assisted lab report analysis plus vaccine, medication and pet health tracking.
- **Manifest**: intentions, affirmations, a personal Manifest Board, rituals and meditation.

The site is static (no backend), bilingual (English at `/`, Turkish at `/tr/`) and deployed on Vercel.

## Tech stack

- Next.js (App Router), exported as static HTML (`output: "export"`)
- TypeScript, ESLint
- Redux Toolkit: UI state (mobile menu, active section) and the product catalog
- Tailwind CSS v4, with every color defined once in `src/theme/colors.ts`
- react-icons
- sharp, used only by the scripts that optimize images

## Project structure

```
src/
  app/
    (en)/layout.tsx, page.tsx      English root layout + page  →  /
    (tr)/tr/layout.tsx, page.tsx   Turkish root layout + page  →  /tr/
    global-not-found.tsx           404 page (exported as 404.html)
    robots.ts, sitemap.ts          robots.txt and sitemap.xml
    icon.svg, apple-icon.png       favicons
    globals.css                    Tailwind entry and base styles
  assets/products/<slug>/          optimized app icons and screenshots (WebP)
  components/
    layout/    Header, Footer, LanguageSwitcher, HomePage, RootDocument, PageEffects
    sections/  Hero, Founder, Products, ProductShowcase, ScreenshotGallery,
               Engineering, Vision, Contact
    ui/        Chip, Container, Section, SectionHeading, Logo, GooglePlayButton
    providers/ StoreProvider (Redux), LocaleProvider (language + copy)
    seo/       JsonLd (structured data)
  config/      site.ts (URL, founder, links), metadata.ts (SEO), navigation.ts
  data/        products.ts  ← product catalog
  i18n/        dictionaries/en.ts, dictionaries/tr.ts  ← all site copy
  store/       index.ts, hooks.ts, selectors.ts, slices/uiSlice.ts, slices/productsSlice.ts
  theme/       colors.ts, fonts.ts
  types/       product.ts, i18n.ts
scripts/
  optimize-images.mjs              copies store screenshots/icon → WebP
  generate-brand-assets.mjs        favicon + Open Graph image (public/og.png)
```

## Getting started

Requires Node.js 20 or newer. The project uses **Yarn 4** (pinned in `.yarn/releases`, so the global Yarn version does not matter).

```bash
yarn install
yarn dev           # http://localhost:3000
yarn build         # static site in ./out
yarn preview       # serves ./out locally
yarn lint
yarn typecheck
```

## Deploying to Vercel

1. In Vercel, choose **Add New → Project** and import `MELEK-GRL/DeveloperNowWebSite`. Vercel detects Next.js and Yarn (from `yarn.lock`) automatically.
   If the install step ever picks the wrong Yarn version, add the environment variable `ENABLE_EXPERIMENTAL_COREPACK=1`.
2. Optional: under **Settings → Environment Variables**, set
   `NEXT_PUBLIC_SITE_URL=https://<your-project>.vercel.app`.
   The default is `https://developer-now.vercel.app`. This value is used for canonical URLs, the sitemap and social previews.
3. Every push to `main` redeploys the site.

**Keeping the `developer-now.vercel.app` address:** you don't need to delete that project. Open it, go to **Settings → Git**, disconnect the old repository and connect `DeveloperNowWebSite`.

### Optional: GitHub Pages

The same code builds for a sub-folder:

```bash
NEXT_PUBLIC_BASE_PATH=/DeveloperNowWebSite \
NEXT_PUBLIC_SITE_URL=https://melek-grl.github.io \
yarn build
```

Publish the `out/` folder, for example with `actions/upload-pages-artifact` and `actions/deploy-pages`.

## Editing content

| What | Where |
|---|---|
| Headlines, section text, buttons (EN / TR) | `src/i18n/dictionaries/en.ts` and `tr.ts` (TypeScript flags any missing Turkish key) |
| Product description, features, technologies, notes | `src/data/products.ts` |
| Email, LinkedIn, GitHub, site URL | `src/config/site.ts` |
| Colors | `src/theme/colors.ts` (afterwards run `yarn assets:brand` if favicon/OG colors changed) |
| Menu order | `src/config/navigation.ts` |

Only list features and technologies that exist in the apps' code.

## Adding a new app

1. Export its Google Play assets: numbered phone screenshots (`1_home.png`, `2_….png`, …) and a square icon.
2. Optimize them into the site (the source folder is only read):

   ```bash
   yarn assets:images my-app "/path/to/Store Screenshots/English" "/path/to/icon_512.png"
   ```

   This creates `src/assets/products/my-app/` with `icon.webp` and the screenshots, resized to 540 px wide.
3. In `src/data/products.ts`, import the files and add a new object to `products` with `slug: "my-app"`, the texts in both languages, `playPackageId`, features and tech.

   The product card, hero button, contact link, sitemap data and structured data are all generated from this list.
4. Optional: `yarn assets:brand` regenerates the Open Graph image. It currently shows the first two app icons.

## Replacing screenshots or icons

Run `yarn assets:images` again with the same slug. Files with the same name are overwritten. If file names change, update the imports in `src/data/products.ts`.

## Honesty notes

DeveloperNow is the name under which Melek Gürel independently publishes software; it is not a registered company. The site does not show user numbers, revenue, testimonials or partner logos.

Infrastructure is described as it is today (Docker on Railway). AWS is mentioned only as a possible future direction, with no logos and no claim of partnership.
