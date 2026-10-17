# MarcusBR.dev 3D Portfolio Progress

## Direction (July 2026)

Marcus OS / Three.js hero **removed** in favor of a lighter **motion-first** portfolio: tilt cards, magnetic CTAs, scroll reveals, command palette navigation, and a navbar effects toggle. ForgeOne and orbit 3D phases remain **out of scope** until real assets exist.

The site keeps the **jade green palette** (`#3EB489`, `#4ADE9A`, jade borders/glows) across all UI — command palette, navbar, buttons, and section accents.


**Upgrade:** Marcus OS — 3D Portfolio (motion-first pivot)  
**Started:** July 29, 2026  
**Last updated:** October 17, 2026 (app and platform progress sync)

---

## Overall Progress

- [x] Audit complete
- [x] Dependencies installed
- [x] Shared data created
- [x] Hero scene complete
- [ ] Project cards complete
- [ ] Active Builds complete
- [x] Tech System complete
- [x] Experience timeline complete
- [ ] ForgeOne 3D Lab complete
- [x] Accessibility complete
- [x] Performance optimization complete
- [x] Testing complete (minimal unit tests — vitest)
- [x] Documentation complete (progress tracker + `.env.example`)
- [ ] Production deployment complete

---

## Phase Checklist (1–44)

### Foundation

- [x] **Phase 1** — Audit the existing project
- [x] **Phase 2** — Install and configure required packages
- [x] **Phase 3** — Create the 3D component architecture
- [x] **Phase 4** — Create shared portfolio data

### Hero & Core 3D

- [x] **Phase 5** — Build the Marcus OS hero section
- [x] **Phase 6** — Add hero scene lazy loading
- [x] **Phase 7** — Create the scene fallback

### Motion & Cards

- [x] Phase 8 (lite) — CursorGlow on desktop
- [x] Phase 9 (lite) — TiltCard wrapper on featured carousel cards
- [x] **Phase 10** — Upgrade the project cards (motion polish, accent hover)
- [x] **Phase 11** — Build the Active Builds section (links, tilt, tracker)
- [x] **Phase 12** — Create magnetic buttons (hero + CTA bar)
- [x] **Phase 13** — Add scroll reveal animations (site-wide)

### Tech & Experience

- [x] **Phase 14** — Build the Technology System section
- [x] **Phase 15** — Add technology-to-project filtering
- [x] **Phase 16** — Build the Professional Journey timeline

### ForgeOne 3D Lab

- [ ] **Phase 17** — Build the ForgeOne 3D Lab
- [ ] **Phase 18** — Create the reusable 3D model viewer
- [ ] **Phase 19** — Add model measurement overlays
- [ ] **Phase 20** — Add a model scale demonstration
- [ ] **Phase 21** — Add wireframe and material controls

### Scroll & Performance

- [ ] **Phase 22** — Add a scroll-driven scene transition
- [ ] **Phase 23** — Add a visibility-based animation controller
- [ ] **Phase 24** — Add device performance detection
- [x] **Phase 25** — Add an effects toggle (`EffectsToggle` + `useEffectsPreference`)
- [x] **Phase 26** — Respect reduced motion (effects preference + CSS)

### Quality & Polish

- [x] **Phase 27** — Improve accessibility
- [x] **Phase 28** — Improve SEO
- [x] **Phase 29** — Optimize 3D assets (N/A — motion-first; image lazy-load + bundle splits)
- [x] **Phase 30** — Optimize runtime performance (dynamic imports, lazy images)
- [x] **Phase 31** — Add loading states (section skeletons for dynamic imports)
- [x] **Phase 32** — Add error boundaries (per-section `SectionErrorBoundary`)

### Navigation & Contact

- [x] **Phase 33** — Improve navigation
- [x] **Phase 34** — Add a command palette (⌘K / Ctrl+K, jade-themed)
- [x] **Phase 35** — Improve the contact section (CTABar polish, availability, recruiter actions)

### Analytics, Testing & Docs

- [x] **Phase 36** — Add analytics events (optional Plausible via `NEXT_PUBLIC_PLAUSIBLE_DOMAIN`)
- [x] **Phase 37** — Add testing (minimal vitest unit tests for `lib/seo`, `lib/techProjectMatch`)
- [ ] **Phase 38** — Test responsive layouts (manual QA — deferred)
- [ ] **Phase 39** — Test browsers and devices (manual QA — deferred)
- [x] **Phase 40** — Performance targets (theme-color, color-scheme meta; fonts self-hosted via `next/font`)
- [x] **Phase 41** — Create documentation (`.env.example`, progress tracker)
- [x] **Phase 42** — Add a progress tracker (this file)
- [ ] **Phase 43** — Add development rules
- [ ] **Phase 44** — Suggested implementation order (tracked via sprint below)

---

## Current Sprint

### In Progress

- (none — optional 3D lab deferred)

### Completed

- [x] October 17, 2026 — Synced progress from public repos and the App Store. DayPilot Daily 1.0.1 is live (1.0.2 build 22 queued). Bookmarked Reading Room and feed are in production. 241 iOS build 169 and Shuchu Focus build 5 are not listed. Legend of Waya apex domain resolves. Added Pull Syndicate (pullsyn.co) and NexGrail.
- [x] August 9, 2026 — Synced Active Builds / featured project progress from live repos; Questbound live on marcusbr.dev; 241 Runners Awareness stack tags include HTML/CSS/JavaScript (website)
- [x] August 9, 2026 — Alphabetical Platforms + Focus Areas; added linked 241 Admin project (icon, dashboard screenshot, synopsis) with bidirectional case-study links
- [x] Phase 1 — Full codebase audit (`docs/3d-portfolio-audit.md`)
- [x] Phase 2 — Installed `three`, `@react-three/fiber`, `@react-three/drei`; build verified
- [x] Phase 3 — `components/three/` + `components/motion/` scaffold
- [x] Phase 4 — `lib/technologies.ts`, `lib/experience.ts` extracted
- [x] Phase 5–7 — ~~MarcusOSHero~~ (reverted — motion-first hero)
- [x] Phase 24 (lite) — `useDevicePerformance` tier detection
- [x] Phase 25–26 (lite) — `useReducedMotionPreference` (full/reduced/off)
- [x] Phase 42 — Progress tracker created
- [x] Phase 41 (partial) — Architecture, asset guidelines, maintenance doc outlines
- [x] Phase 14 — Technology System section (filter chips, project linking)
- [x] Phase 15 — Technology-to-project filtering (`lib/techProjectMatch.ts`)
- [x] Phase 16 — Professional Journey timeline polish
- [x] Phase 27 — Accessibility pass (skip link, aria, keyboard nav, focus styles)
- [x] Phase 28 — SEO improvements (JSON-LD, sitemap, robots, metadata)
- [x] Phase 33 — Navbar Skills link to `#skills`
- [x] Phase 29–30 — Runtime performance (dynamic section imports, lazy images, hero `sizes`)
- [x] Phase 31 — Loading skeletons for FeaturedProjects, TechnologySystem, Experience (jade pulse, reduced-motion aware)
- [x] Phase 32 — Section error boundaries (isolated chunk failures)
- [x] Phase 34 — Command palette (`⌘K` / `Ctrl+K`, jade-themed, accessible dialog + navbar hint)
- [x] Phase 35 — Contact section (availability indicator, recruiter quick actions, jade accents, styled mailto)
- [x] Phase 36 — Optional Plausible analytics (`components/Analytics.tsx`, env-gated)
- [x] Phase 37 — Vitest unit tests for SEO URL helpers and tech-project matching
- [x] Phase 40 (partial) — Lighthouse-friendly `theme-color` / `color-scheme` meta; Geist fonts self-hosted (no external preconnect needed)
- [x] Footer polish — Skills link, command palette hint, resume link, `id="contact"` on CTABar

### Blocked

- (none)

### Next

- [ ] Phase 17+ — ForgeOne 3D Lab (deferred until real assets exist)
- [ ] Phase 38–39 — Manual responsive / cross-browser QA
- [ ] Phase 43–44 — Development rules doc, implementation order refresh

---

## Notes

- Audit found **no blockers** for R3F on static export. All canvas must use `dynamic(..., { ssr: false })`.
- **Skip separate `motion` package** — project already uses `framer-motion` v12 throughout.
- **ForgeOne not in `lib/projects.ts`** — do not invent; add when real data/assets exist.
- **ForgeOne phases 17–21, scroll-driven 3D (22–24), full E2E/Playwright suite** — intentionally deferred.
- **Analytics** — set `NEXT_PUBLIC_PLAUSIBLE_DOMAIN` in production env to enable; no secrets in repo.
- **Fonts** — `next/font` self-hosts Geist; no Google Fonts CDN preconnect required.
- **Featured / focus order:** alphabetical by name — 241 Admin, 241 Runners Awareness, Avryo, Bookmarked, DayPilot, Gridlock, Legend of Waya, NexGrail, Pull Syndicate, Questbound, RigScout, Shuchu. 241 Admin stays off the homepage carousels.
- **241 Admin** is a linked companion project to 241 Runners Awareness (shared API; related-project strip on both case studies).
- **11 orphaned components** exist (e.g. `ApexBanner`, `Contact`) — reuse patterns, don't delete yet.
- Shuchu marketing pages (`/shuchu/*`) use a separate light theme — out of scope for Marcus OS hero.
