# QA report — Public V2

## Baseline on `main` before UI changes (23 Dec 2026)

- `npm run lint`: pass
- `npm run typecheck`: pass
- `npm test`: 8 files, 28 tests, pass
- `npm run build`: pass, 22 static pages
- Live sitemap still listed `/projects/legend-of-waya/` and `/projects/pull-syndicate/`
- Homepage order: Hero, Currently Building, Featured Projects, About, Skills, Experience, Contact
- Education component existed but was not mounted
- No Playwright suite
- No branded `not-found` page
- Unused legacy components remain in `components/` (About, Projects, Skills, Contact, Education unused on the homepage)

## Public V2 results (23 Dec 2026)

Measured on branch `feat/portfolio-future-roadmap`.

### Commands

- `npm run lint`: pass
- `npm run typecheck`: pass
- `npm test`: 14 files, 43 tests, pass
- `npm run build`: pass, 26 static pages
- `npm run test:e2e`: 5 Playwright tests, pass

### Browser checks (`http://localhost:3000/`)

- Homepage order: nav, hero, verified metrics, about, ecosystem cards, product grid, future plans, Vision 2032, experience, education, skills, contact, footer
- Verified metrics: 10 public projects, 5 live or store-listed, 2027–2032, 12 future initiatives, 3 listed credentials
- 241 Admin is absent from the homepage grid and present on `/portfolio/`
- Pull Syndicate and The Legend of Waya are absent from homepage, portfolio, sitemap, and command palette
- `/projects/pull-syndicate/` and `/projects/legend-of-waya/` return retirement pages instead of HTTP 500
- `/command/` is a public gate and does not render dashboard records
- Vision 2032 year tabs update the hash (`#2029`) and the detail panel
- WGU remains `Expected 2026 · In progress`
- Mobile menu lists Home, About, Projects, Experience, Skills, Future Plans, Contact, Command Center
- `/shuchu/` still returns 200

### Lighthouse

Measured locally with Lighthouse against the Next.js dev server at `http://localhost:3000/`. These are development-server scores, not production GitHub Pages scores.

Homepage:

- Performance: 71
- Accessibility: 97
- Best practices: 100
- SEO: 100
- FCP 1.1 s, LCP 1.1 s, TBT 1,950 ms, CLS 0, Speed Index 3.5 s

`/portfolio/`:

- Performance: 84
- Accessibility: 97
- Best practices: 100
- SEO: 100
- FCP 1.0 s, LCP 1.0 s, TBT 630 ms, CLS 0, Speed Index 1.5 s

Lighthouse colour-contrast audit failed on both pages. Several reported samples used a white background, which does not match the rendered cinematic page. Treat the 97 accessibility score as measured, not as a WCAG sign-off.

A static-export Lighthouse run against `out/` did not complete.

### Remaining blockers

- Official employer, school, and some brand logos are still monogram fallbacks
- WGU award status after the 2026 expected date is unconfirmed
- Search Console / Bing tokens are not available
- Higgsfield generation was not used; existing `public/cinematic/` assets were reused
- No merge or deploy in this slice
