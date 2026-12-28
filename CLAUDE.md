# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

Personal multilingual portal for metinbarut.com: Next.js 15 App Router + React 18, plain JavaScript (no TypeScript), content from Sanity, hosted on Vercel.

## Commands

```bash
npm install
npm run dev      # http://localhost:3000, redirects to a locale such as /en
npm run build
npm run lint     # next lint (next/core-web-vitals)

# Sanity Studio, a separate app with its own dependencies
cd studio && npm install
npm run dev                  # http://localhost:3333, needs a Sanity login
npx sanity schema validate
npx sanity documents validate --file ../seed/initial-content.ndjson --yes
```

There is no test suite. `next.config.mjs` sets `eslint.ignoreDuringBuilds`, so a passing build does not mean lint passes: run lint separately.

## Architecture

**Routing and locales.** Every page lives under `app/[locale]/`. `middleware.js` redirects unprefixed paths to a locale chosen from `Accept-Language`, falling back to `en`; it skips `/_vercel` (Web Analytics), `/api`, `/studio`, `/game` and static file extensions, so a new top-level path or public file type may need an exception there. `app/[locale]/layout.js` is the root layout (there is no `app/layout.js`), so `<html>` carries the page's own `lang` and `dir` (Arabic is RTL).

**The locale list (`tr`, `ar`, `en`, `bg`, `ru`) is duplicated.** Adding or removing one means updating `lib/i18n.js`, `middleware.js`, `app/sitemap.js` and `studio/schemaTypes/locale.js`.

**All content comes from Sanity.** Server Components call `getSite(locale)` (`lib/content.js`) for interface texts and the profile, and `sanityFetch` with a query from `lib/queries.js` for lists; pages use `revalidate = 60`.

- Interface texts are fields of the `siteSettings` document. Their names must match the keys of `copy` in `lib/i18n.js`, which holds the defaults used when a field is empty. To add a text, add it in `studio/schemaTypes/siteSettings.js` and in all five locales of `copy`; do not hard-code it in a component.
- The profile document has the fixed ID `metin-profile`; its defaults are `profileCopy` in `lib/i18n.js`.
- `sanityFetch` returns `null` when Sanity is not configured or a query fails (the error is only logged), so callers must handle `null`.
- Localized fields are objects keyed by locale. Posts differ: `title`, `excerpt` and `body` are plain main-language fields with optional overrides in `translations[locale]`, because existing posts are stored that way.

**Studio** (`studio/`) is deployed separately from the website. Schema changes must be matched in `lib/queries.js`. The dataset also holds `page` and `site` documents from an earlier Studio (metinbarut.sanity.studio, source not in this repository); the website does not use them.

**Styling** uses semantic classes in `app/globals.css` and color variables in `styles/tokens.css`. Tailwind is a dependency and `globals.css` has `@tailwind` directives, but there is no Tailwind or PostCSS config, so do not rely on utility classes.

**Client components.** Pages are Server Components; interactive pieces need their own `"use client"` file, as in `components/LanguageSwitcher.jsx`.

## Repository caveats

- `/game/*` is rewritten to `GAME_ORIGIN` when that variable is set. It must be a different hostname from metinbarut.com, or requests loop.
- `seed/initial-content.ndjson` uses fixed document IDs. Import it with `--missing`, or it can overwrite or conflict with edits made in Studio.

## Content accuracy

Per the README, keep claims about project ownership and outcomes precise: describe mimik hybrid-AI ownership and shipped outcomes only where verified, and label experiments and personal prototypes as such.
