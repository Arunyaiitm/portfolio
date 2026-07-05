# Evidence on File — portfolio

Phase 1 of a three-phase build. Next.js 14 (App Router) · TypeScript · Tailwind · Framer Motion.
Read `DESIGN.md` before changing anything visual — it's the brief this site is held to.

## Run it

```bash
npm install
npm run dev        # http://localhost:3000
npm run build      # production build (fully static)
```

## Deploy (Vercel, ~2 min)

1. Push this repo to GitHub.
2. vercel.com → New Project → import the repo → Deploy. Defaults are fine.
3. Every push to `main` auto-deploys after that.

## Before you ship

- [ ] Replace the TODO links in `lib/content.ts` (email, GitHub, LinkedIn, Scholar).
- [ ] Add your last name in `lib/content.ts` and `app/layout.tsx` metadata.
- [ ] Add a real OG image (`app/opengraph-image.png`, 1200×630).
- [ ] Skim every string in `lib/content.ts` — all copy lives there, nowhere else.

## Where things live

```
app/            layout (fonts, metadata), page (section order), globals.css
components/     Nav, Hero (signature toggle), TraceTicker, Exhibits,
                OrgGraph (canvas simulation), Sections (Record/OffRecord/Footer)
lib/content.ts  every word on the site — edit copy here only
DESIGN.md       the design brief; tokens mirror tailwind.config.ts
```

## Phase 2 hooks (living data)

- `TraceTicker` — replace `traceLog` with real events from the GitHub GraphQL
  API (contributions) fetched in a server component with `revalidate: 86400`.
- `Exhibits` — pull paper metadata/citations from the Semantic Scholar API
  (`api.semanticscholar.org`) instead of hardcoding; keep `content.ts` as fallback.
- Nothing else needs to change: both components already receive plain data.

## Phase 3 hook (interactive demo)

- Add `app/arena/page.tsx` + `app/api/argue/route.ts` for the mini
  moral-dumbfounding demo. Rate-limit the route (e.g. `@upstash/ratelimit`)
  before exposing any LLM call publicly.
