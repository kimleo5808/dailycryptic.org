# CLAUDE.md — Project Index

dailycryptic.org is an SEO-driven daily puzzle hints/answers and practice site (Next.js 16
App Router, React 19, deployed to Cloudflare Workers via OpenNext). Monetization is Google
AdSense only (`public/ads.txt`) — no login, accounts, paywall, or membership.

## Content & game hubs

- **Cryptic / Minute Cryptic (original)**: `/`, `/daily-cryptic`, `/minute-cryptic-today`,
  `/minute-cryptic(/[date]|easy|medium|hard)`, `/minute-cryptic-unlimited`,
  `/daily-solution(/[date])` (intentionally excluded from `app/sitemap.ts` to avoid
  cannibalizing `/minute-cryptic/[date]`), 8 clue-type guides under `/cryptic-clue-types/`,
  reference guides (`/cryptic-crossword-for-beginners`, `/cryptic-indicators`,
  `/cryptic-misleading-words`, `/cryptic-abbreviations`, `/cryptic-glossary`,
  `/common-crossword-answers`), and solvers (`/cryptic-crossword-solver`,
  `/crossword-word-finder`, `/anagram-solver`)
- **NYT daily hints & games**:
  - Wordle: `/wordle-answer-today`, `/wordle-answer(/[date])`, `/wordle-solver`, `/wordle-unlimited`
  - Connections: `/connections-hint-today`, `/connections-hint(/[date])`, `/connections-game`
  - Strands: `/strands-hint-today`, `/strands-hint(/[date])`, `/strands-game`
  - Spelling Bee: `/spelling-bee-answers-today`, `/spelling-bee-answers(/[date])`
  - Pips: `/pips-answers-today`, `/pips-answers(/[date])`
  - Letter Boxed: `/letter-boxed-answers-today`, `/letter-boxed-answers(/[date])`
- **LinkedIn Games**: `/linkedin-games-answers`, `/linkedin-{queens,zip,tango,pinpoint,crossclimb}-answer(/[date])`
- **Other games & programmatic SEO**: `/quordle`, `/5-letter-words` (4 letter-position modes × alphabet + 15 pattern stat lists), `/blog(/[slug])` (`blogs/en/*.md`)

## Where things live

- Routes: `app/[locale]/<feature>/` (single locale `en`, mapped via `beforeFiles` rewrites in `next.config.mjs`)
- Error boundaries: `app/[locale]/not-found.tsx` · `app/[locale]/error.tsx`
- Per-game data: `data/<game>/puzzles.json` (sensitive fields base64-encoded; `data/five-letter/` for 5-letter word cluster; `public/wordle-guesses/` lazy-fetched client guess dictionaries)
- Data access & archive insights: `lib/<game>-data.ts` · `lib/<game>-insights.ts`
- Components: `components/<game>/` · `components/ads/AdSlot.tsx` (hides placeholder `00000*` slots until real AdSense slot IDs are configured)
- Navigation & site config: `config/nav.ts` · `config/site.ts` · `config/linkedin-games.ts` · Footer link groups in `i18n/messages/en.json`
- Daily auto-update: `.github/workflows/update-*.yml` → `scripts/fetch-*.mjs` (bot pushes do not trigger deploys directly; `.github/workflows/deploy-cloudflare.yml` deploys 3× daily at UTC `00:30`, `08:30`, `16:30`)
- Dev image generator templates: `scripts/templates/` (used by `scripts/screenshot-*.mjs`, kept out of `public/`)
- Package manager: **pnpm** (`pnpm-lock.yaml` only; CI runs `pnpm install --frozen-lockfile`)
- Fonts: self-hosted with `next/font/local` (`app/fonts/site.ts`). Never use `next/font/google`: Google randomly serves `/l/font?kit=…` URLs that Turbopack can't parse, which breaks CI builds
- Page cache: Workers static assets (`open-next.config.ts`, read-only). Don't switch back to the R2 cache: its one-API-call-per-page uploads hit the account-wide Cloudflare limit (1,200 requests / 5 min) whenever sister sites deploy at the same time. Date pages older than the prerendered window (`dynamicParams = true`) render on demand and aren't stored. Routes backed by `fs` (`minute-cryptic/[date]`, `daily-solution/[date]`, `blog/[slug]`) set `dynamicParams = false`

## Requirement & planning docs

All feature requirement docs live in `docs/` (plus growth blueprints in `seo-outputs/`):

- [docs/cryptic-content-requirements.md](docs/cryptic-content-requirements.md) — cryptic content expansion roadmap, page architecture, SEO/AdSense rules
- [docs/connections-requirements.md](docs/connections-requirements.md) — NYT Connections hint feature
- [docs/quordle-requirements.md](docs/quordle-requirements.md) — Quordle game & SEO hub
- [docs/strands-requirements.md](docs/strands-requirements.md) — NYT Strands hint feature
- [docs/linkedin-games-content-plan.md](docs/linkedin-games-content-plan.md) · [docs/linkedin-games-ui-plan.md](docs/linkedin-games-ui-plan.md)
- [docs/growth/spelling-bee-hints-blueprint.md](docs/growth/spelling-bee-hints-blueprint.md) · [docs/growth/pips-hints-blueprint.md](docs/growth/pips-hints-blueprint.md) · [docs/growth/letter-boxed-hints-blueprint.md](docs/growth/letter-boxed-hints-blueprint.md)
- [docs/blog-content-plan.md](docs/blog-content-plan.md) · [docs/content-plan.md](docs/content-plan.md) · [docs/implementation-plan.md](docs/implementation-plan.md) · [docs/internal-link-map.md](docs/internal-link-map.md) · [docs/adsense-zones.md](docs/adsense-zones.md)
