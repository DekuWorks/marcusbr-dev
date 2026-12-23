# Architecture — Public V2

MarcusBR.dev remains a Next.js 16 static export deployed to GitHub Pages.

## Runtime

- Build: `next build` writes `out/`
- Hosting: GitHub Pages, custom domain `marcusbr.dev`
- Images: `unoptimized: true`
- Trailing slashes: enabled

## Public routes

- `/` homepage
- `/portfolio/`
- `/projects/[slug]/`
- `/future-plans/`
- `/innovation/`
- `/command/` public sign-in gate
- `/shuchu/`, `/shuchu/privacy/`, `/shuchu/support/`

## Data

- `lib/projects.ts` — kept public projects
- `lib/futurePlans.ts` — planned initiatives
- `lib/roadmap.ts` — Vision 2032 targets
- `lib/education.ts` — verified education records
- `lib/assets.ts` — local asset registry
- `lib/experience.ts` — existing employment records

## Constraints

GitHub Pages cannot host authenticated private data. The Command Center route explains that access is private and does not render operational records.
