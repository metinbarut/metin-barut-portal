# MetinBarut.com — Personal Knowledge & Engineering Portal

A multilingual personal portal and publishing system based on the supplied `cavdar-ortodonti` project structure:

- **Frontend:** Next.js 15 App Router + React 18
- **CMS:** Sanity Studio v3, maintained as a separate app (same pattern as the reference project)
- **Hosting:** GitHub + Vercel for the Next.js site; Sanity-hosted Studio (`*.sanity.studio`) is the simplest free/low-ops option
- **Languages:** Turkish (`tr`), English (`en`), Arabic (`ar`), Bulgarian (`bg`), Russian (`ru`)
- **Content:** profile, projects/demos, articles/feeds, career experience, site settings
- **CV files:** supplied November 2026 CV and cover letter are included in `public/`

The existing reference project is Next.js 15.0.3 / React 18 / Sanity 3 and uses locale-prefixed routes, a standalone Sanity Studio, and GROQ. This starter follows that shape, but separates the personal-site schemas and removes the reference site's hard-coded Sanity project ID.

## 1. Requirements

- Node.js 22.12+ recommended (current Sanity CLI requirement)
- npm
- GitHub account
- Vercel account
- Sanity account

## 2. Run the website locally

```bash
cp .env.example .env.local
# Fill NEXT_PUBLIC_SANITY_PROJECT_ID and dataset after creating the Sanity project.
npm install
npm run dev
```

Open `http://localhost:3000`. Locale routing redirects `/` to a browser-preferred supported locale, defaulting to English. Direct routes: `/tr`, `/en`, `/ar`, `/bg`, `/ru`.

The site has a static editorial fallback while Sanity is not configured. The CV and cover-letter PDFs are served from `/Metin_Barut_Resume_Nov_2026.pdf` and `/Metin_Barut_Cover_Letter_Nov.pdf`.

## 3. Create and configure Sanity

1. Sign in at [Sanity](https://www.sanity.io/manage).
2. Create a **new project** named `Metin Barut Portal`, dataset `production`.
3. Copy the project ID from the project settings.
4. In the repository root, set `NEXT_PUBLIC_SANITY_PROJECT_ID` and `NEXT_PUBLIC_SANITY_DATASET` in `.env.local`.
5. In `studio/`, copy `.env.example` to `.env` and set the same project ID and dataset:
   ```bash
   cd studio
   cp .env.example .env
   npm install
   npm run dev
   ```
6. Open `http://localhost:3333`, sign in, and create the first documents:
   - **Profile:** name, localized headline and bio, email, LinkedIn, GitHub; attach CV and cover letter if desired.
   - **Projects & Demos:** add only work that can be publicly described. Add repository/demo links and localized title/summary.
   - **Articles & Feeds:** write a post, choose a feed category, add tags, localized title/excerpt and Portable Text body, then set `publishedAt`.
   - **Career & Experience:** enter verified roles and dates from the CV.
7. Add every deployed website origin to Sanity project's **API → CORS origins** (for example `http://localhost:3000` and `https://metinbarut.com`). Do not enable credentials unless needed.

**Important:** the reference clinic's Sanity project ID (`1ff98kb7`) is intentionally not reused. Create a separate project so personal content, permissions, and billing remain independent.

### Optional CV-derived starter content import

A starter NDJSON file contains the profile and career timeline transcribed from the supplied CV (Turkish and English summaries; other locales fall back to English). After creating the project and dataset, import it once:

```bash
npx sanity dataset import seed/initial-content.ndjson production
```

The documents use fixed IDs (`metin-profile`, `exp-*`). Import only once into a fresh personal dataset; if you already created/edited these IDs in Studio, do not re-import over your edits. The CV and cover-letter PDFs are already copied to the website's `public/` directory.

### Localization model

Every editorial title/summary field has five locale fields. The website uses the requested locale and falls back to English when a translation is empty. Translate and review professional claims before publishing; the starter's translated interface labels are initial copy, not legal/official translations.

## 4. Deploy Sanity Studio

Recommended: let Sanity host the Studio, avoiding a second Vercel project.

```bash
cd studio
npx sanity@latest deploy
```

Choose a unique Studio hostname, e.g. `metinbarut-portal`. Your CMS will be available at `https://metinbarut-portal.sanity.studio`.

For schema changes later, commit/push the Studio source and run `npx sanity@latest deploy` again. Studio deployment is separate from the Next.js website deployment.

## 5. Push to GitHub

Create an empty repository, for example `metinbarut-portal`.

```bash
git init
git add .
git commit -m "Initial Metin Barut multilingual portal"
git branch -M main
git remote add origin https://github.com/metinbarut/metinbarut-portal.git
git push -u origin main
```

If you choose a different GitHub owner/repository, update the remote command accordingly. Do not commit `.env.local`, `studio/.env`, API tokens, or secrets.

## 6. Deploy Next.js on Vercel

1. In Vercel, choose **Add New → Project** and import the GitHub repository.
2. Framework preset: **Next.js**; Root Directory: repository root.
3. Add these Environment Variables for Production (and Preview if desired):
   - `NEXT_PUBLIC_SANITY_PROJECT_ID` = your new Sanity project ID
   - `NEXT_PUBLIC_SANITY_DATASET` = `production`
   - `NEXT_PUBLIC_SANITY_API_VERSION` = `2024-03-28`
4. Deploy. Vercel will build on every push to the connected production branch.
5. In Project → Settings → Domains, add `metinbarut.com` and `www.metinbarut.com` (if both should resolve). Follow the exact DNS records Vercel shows for your domain.

## 7. Point metinbarut.com to Vercel — do not use registrar URL forwarding

You mentioned Google hosting/forwarding. First identify where the **domain DNS is currently managed** (registrar/DNS provider) and where the old website files are hosted. Domain forwarding is not the same as DNS pointing and is not the recommended setup for a Next.js deployment.

- Add the domain to Vercel first.
- At the DNS provider currently authoritative for `metinbarut.com`, add the exact A/AAAA/CNAME records Vercel requests. Do not copy generic records from this README; Vercel may display account- or setup-specific values.
- Keep email-related MX/TXT records unchanged.
- Wait for DNS propagation and verify HTTPS in Vercel.

### Existing `/game/` path

DNS cannot route only `/game/` to a different host; DNS works at the hostname level. If the existing game is hosted separately and must remain available at `metinbarut.com/game/`, configure `GAME_ORIGIN` in Vercel to the **old game's distinct origin hostname** (not `metinbarut.com`, which would loop), e.g. `https://legacy-game-host.example`. The included `next.config.mjs` rewrites `/game/:path*` to that origin's `/game/:path*`.

Before switching DNS, confirm the old game host has a distinct origin hostname/IP and test the rewrite. If the old game is only available on the same hostname and cannot be addressed independently, migrate it or put it on a subdomain such as `game.metinbarut.com` first. Keep a backup of the current game files/configuration.

## 8. Content strategy — recommended feed taxonomy

Use Sanity's `Articles & Feeds` content type with categories:

1. **AI Architecture** — transformers, MoE, tokenization, training/inference, evaluation.
2. **Edge AI** — Jetson/ARM, quantization, local inference, vision pipelines, latency/power constraints.
3. **Hybrid Edge-Cloud** — placement, synchronization, identity, observability, resilience, data locality.
4. **LLM & RAG** — retrieval, embeddings, chunking, reranking, evaluation, vector stores.
5. **Agentic AI** — tool use, MCP, orchestration, guardrails, agent evaluation.
6. **Computer Science** — distributed systems, networking, databases, algorithms.
7. **Product & Leadership** — strategy, platform product management, delivery, team leadership.
8. **Engineering Notes** — build logs, architecture decisions, demos, lessons learned.

Suggested recurring formats: `Architecture Deep Dive`, `Lab Notes`, `Build Log`, `Reading Notes`, `Product Perspective`. Each article should have a canonical English slug and reviewed translations. Keep technical claims, project ownership and outcomes precise.

## 9. CV-derived initial profile

The first profile content is grounded in the supplied November 2026 CV and cover letter:
- 30+ years across telecom, software engineering, digital products, cloud platforms and distributed systems.
- Vodafone leadership; Smart Pricing approximately US$10M first-year revenue and 2017 GSMA GLOMO recognition.
- Nokia R&D leadership for SMSC/GMLC products deployed across 26 GSM operators.
- mimik edge-cloud architecture, distributed microservices, API-first services and QA/release practices.
- Current interests: Edge AI, Agentic AI, RAG-enabled applications and offline/on-device plus cloud execution.
- LinkedIn: https://www.linkedin.com/in/metin-barut-4b707a1/
- GitHub: https://github.com/metinbarut

The supplied CV states that specific mimik hybrid-AI ownership and shipped outcomes should only be described where verified. Keep experiments and personal prototypes clearly labeled as such.

## 10. Build checks

```bash
npm run build
cd studio && npm run build
```

If the frontend build reports missing Sanity configuration, confirm the root `.env.local` variables. If Studio cannot connect, check `studio/.env`, project ID, dataset, and that the CLI user has access to the Sanity project.

## 11. Free-tier and operational notes

Vercel Hobby, Sanity free allowances, bandwidth, build, dataset and usage limits can change and may have eligibility/usage restrictions. Check current plan limits before production use. The application has no paid API dependency and no contact form backend; email uses a `mailto:` link.

## Reference documentation

- Next.js internationalized routing: https://nextjs.org/docs/app/guides/internationalization
- Vercel Git deployment: https://vercel.com/docs/git
- Vercel custom domains: https://vercel.com/docs/domains/working-with-domains/add-a-domain
- Sanity Studio deployment: https://www.sanity.io/docs/studio/deployment
- Sanity CLI: https://www.sanity.io/docs/apis-and-sdks/cli

## Fix: interactive language selector

The language selector is implemented as a dedicated Client Component at
`components/LanguageSwitcher.jsx`. This is required because Next.js Server
Components cannot pass an `onChange` event handler to a component rendered on
the server. The selector uses `useRouter()` from `next/navigation` to navigate
to the selected locale. No server-side event handler is serialized.

If you already deployed an earlier version, pull/push this update and allow
Vercel to redeploy. For a local check, run `npm install` followed by
`npm run dev` and open `/en`.
