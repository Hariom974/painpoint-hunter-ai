# PainPoint Hunter AI — Phase 1 (Frontend Preview)

Premium dark SaaS frontend for discovering customer pain points and turning them into startup opportunities.

> **Status:** Phase 1 only. All data shown in the dashboard is clearly labelled **DEMO**. No real AI analysis, authentication, database, or Reddit fetching is implemented yet.

## Pages

| Route | Page |
|---|---|
| `/` | Landing page (hero, how it works, features, example, FAQ, footer) |
| `/dashboard` | Overview (DEMO stats, categories, top opportunities) |
| `/dashboard/discover` | Discover Problems |
| `/dashboard/import` | Import Content (paste text, Reddit URL validation, CSV/TXT upload, queue) |
| `/dashboard/pain-points` | Pain Points (search, category/potential filters, sort) |
| `/dashboard/duplicates` | Duplicate Detection (merge/keep/related/ignore — local UI only) |
| `/dashboard/opportunities` | Opportunity Scoring (formula, ranked list) |
| `/dashboard/ideas` | Idea Generator (select pain points; generation needs Phase 3) |
| `/dashboard/reports` | Research Reports (structure preview; exports disabled) |
| `/dashboard/saved` | Saved Items (pain points / ideas tabs) |
| `/dashboard/history` | Analysis History |
| `/dashboard/settings` | Settings (profile, account, appearance, AI status, data) |

## Project structure

```
src/
  app/
    layout.tsx, globals.css, page.tsx (landing)
    dashboard/
      layout.tsx          sidebar + mobile nav shell
      page.tsx            overview
      discover/ import/ pain-points/ duplicates/ opportunities/
      ideas/ reports/ saved/ history/ settings/
  components/
    ui.tsx                Card, Badge, PageHeader, StatCard, ScoreBar, EmptyState, DemoBanner
    dashboard-shell.tsx   Sidebar, MobileNav, nav config
    pain-point-table.tsx  Reusable table
  lib/
    utils.ts              cn(), classifyScore(), formatCompact()
    demo-data.ts          All DEMO sample records (single source of sample data)
```

## Setup on Windows (PowerShell)

Prerequisite: Node.js 20.9 or newer (https://nodejs.org), which includes npm.

```powershell
cd "C:\Users\<you>\<your-dev-folder>\painpoint-hunter"
npm install
npm run dev
```

Open http://localhost:3000.

Production build check:

```powershell
npm run typecheck
npm run build
npm run start
```

Environment variables: copy `.env.example` to `.env.local`. Phase 1 needs none of them.

## Known limitations (Phase 1)

- Not yet verified by a build in the authoring environment (npm registry was blocked there). Run `npm run build` locally and send any errors back.
- Auth, database, AI analysis, duplicate similarity, scoring persistence, PDF/CSV export, and Reddit fetching are not implemented. Pages that depend on them say so and show DEMO or disabled states.
- Light theme not implemented (dark only).

## Next phases

- Phase 2: Prisma + PostgreSQL, Auth.js, API routes, user-scoped data.
- Phase 3: Claude integration (server-side), structured extraction, embeddings for duplicates, scoring, idea generation.
- Phase 4: Reports (PDF/CSV), analytics from real data, tests, deployment.
