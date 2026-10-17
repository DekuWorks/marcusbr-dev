export type ProjectStatus =
  | "Planning"
  | "In Development"
  | "Active"
  | "Client Project";

export type ProjectFilter =
  | "all"
  | "mobile"
  | "saas"
  | "ai"
  | "client"
  | "planning";

export type FeaturedProject = {
  id: string;
  name: string;
  category: string;
  synopsis: string;
  longDescription: string;
  icon: string;
  screenshots: string[];
  screenshotAlts: string[];
  technologies: string[];
  status: ProjectStatus;
  statusLabel: string;
  accent: string;
  liveUrl?: string;
  repositoryUrl?: string;
  caseStudyUrl?: string;
  featured: boolean;
  filters: Exclude<ProjectFilter, "all">[];
  conceptUI: boolean;
  /** Zero-based screenshot indices that show the app icon instead of a mockup. */
  conceptScreenshotIndices?: number[];
  problem: string;
  solution: string;
  features: string[];
  architecture: string;
  developmentFocus: string;
  trackerPhase: string;
  trackerProgress: number;
  trackerDetail?: string;
  lessonsLearned: string;
  disclaimer?: string;
  deviceFrame?: boolean;
  /** Studio / brand shown on the featured card container. */
  studio?: string;
  /** Featured carousel uses the first screenshot full-bleed instead of the app icon. */
  featuredCover?: boolean;
  /** Optional 3D orbit position [x, y, z] for hero scene nodes. */
  orbitPosition?: [number, number, number];
  /** Sibling / companion products shown as linked projects on the case study. */
  relatedProjectIds?: string[];
};

const asset = (id: string, file: string) => `/projects/${id}/${file}`;

export const FEATURED_PROJECTS: FeaturedProject[] = [
  {
    id: "shuchu",
    name: "Shuchu",
    category: "Focus, Goals, and Personal Productivity Platform",
    synopsis:
      "Shuchu is a modern productivity platform that helps users turn goals into clear tasks, build consistent routines, track progress, and stay focused without unnecessary complexity.",
    longDescription:
      "Shuchu combines tasks, personal goals, routines, progress tracking, focus tools, reminders, and intelligent insights into a simple experience designed to help users consistently complete meaningful real-world objectives.",
    icon: asset("shuchu", "icon.webp"),
    screenshots: [asset("shuchu", "screenshot-01.webp")],
    screenshotAlts: [
      "Shuchu Today home dashboard with focus session card",
    ],
    technologies: [
      "Swift",
      "SwiftUI",
      "SwiftData",
      "Supabase",
      "PostgreSQL",
      "StoreKit",
      "Edge Functions",
    ],
    status: "In Development",
    statusLabel: "Focus & Goal Management",
    accent: "#4ADE9A",
    caseStudyUrl: "/projects/shuchu/",
    featured: true,
    filters: ["mobile", "saas", "ai"],
    conceptUI: false,
    deviceFrame: true,
    problem:
      "Most productivity apps overwhelm users with features, jargon, and complex workflows — making it harder to stay consistent with real goals.",
    solution:
      "Shuchu keeps the experience simple: clear tasks, personal goals, routines, and progress tracking in one focused mobile app with optional AI-assisted insights.",
    features: [
      "Today dashboard with tasks and focus overview",
      "Personal goals with measurable progress",
      "Routines and recurring task support",
      "Focus sessions and distraction protection",
      "Reminders and push notifications",
      "AI-assisted insights for habit patterns",
    ],
    architecture:
      "Native SwiftUI client (local-first SwiftData) with Supabase for auth, PostgreSQL, RLS, Edge Functions, and StoreKit subscriptions.",
    developmentFocus:
      "Not on the App Store. The last public binary was Shuchu Focus 1.0 build 5, after Screen Time APIs were removed for Guideline 2.5.1.",
    trackerPhase: "Pre-release",
    trackerProgress: 90,
    trackerDetail:
      "Not listed — Family Controls stays a later Focus Protection release.",
    lessonsLearned:
      "App Store review forces hard product trade-offs — Focus Protection as Unavailable beats blocking the whole 1.0 submission.",
  },
  {
    id: "daypilot",
    name: "DayPilot",
    category: "AI-Powered Calendar and Scheduling Platform",
    synopsis:
      "DayPilot is an AI-powered calendar and scheduling platform for individuals, teams, and businesses.",
    longDescription:
      "DayPilot combines intelligent scheduling, automated workflows, and AI-driven productivity tools to help individuals, teams, and businesses reduce manual coordination and scale operations. DayPilot Daily 1.0.1 is on the App Store.",
    icon: asset("daypilot", "icon.webp"),
    screenshots: [asset("daypilot", "screenshot-01.webp")],
    screenshotAlts: [
      "DayPilot dashboard with tasks, schedule, and Pilot Brief AI",
    ],
    technologies: [
      "Next.js",
      "React",
      "TypeScript",
      "Supabase",
      "Flutter",
      "Tailwind CSS",
    ],
    status: "Active",
    statusLabel: "AI Scheduling SaaS",
    accent: "#818CF8",
    liveUrl: "https://www.daypilot.co",
    caseStudyUrl: "/projects/daypilot/",
    featured: true,
    filters: ["saas", "ai"],
    conceptUI: false,
    problem:
      "Teams waste hours coordinating schedules, rescheduling meetings, and juggling calendars across tools — manual scheduling does not scale.",
    solution:
      "DayPilot uses AI to automate scheduling workflows, surface optimal meeting times, and unify calendars for individuals, teams, and businesses in one platform.",
    features: [
      "One calendar for native events, Google Calendar, and booking links",
      "Sign in with Google, Apple, or email",
      "Month, week, and day views plus a Today dashboard",
      "Tasks, Insights, Booking, and Founder Hub",
      "AI schedule help through Pilot Brief",
      "App Store subscriptions and Stripe on the web",
    ],
    architecture:
      "Next.js 16 web and Flutter iOS on Supabase Auth. A NestJS and Prisma API stores calendar events. Pilot Brief runs as a Supabase Edge Function. Billing is Stripe on the web and App Store subscriptions on iOS.",
    developmentFocus:
      "DayPilot Daily 1.0.1 is on the App Store. iOS 1.0.2 build 22 is ready for review with the Today, Calendar, Booking, and Insights redesign.",
    trackerPhase: "App Store",
    trackerProgress: 94,
    trackerDetail:
      "1.0.1 shipped 12 Oct 2026 — Google sign-in and calendar sync are live.",
    lessonsLearned:
      "A single daily view and Google sign-in made 1.0.1 reviewable before the rest of the Nest cutover was finished.",
  },
  {
    id: "rigscout",
    name: "RigScout",
    category: "PC Parts Price Tracking and Build Platform",
    synopsis:
      "RigScout helps PC builders find components, compare retailer prices, track complete builds, monitor price history, and receive deal alerts.",
    longDescription:
      "RigScout combines a dark-first hardware dashboard, market analytics, and a beginner build assistant so builders can discover parts, compare prices across retailers, plan compatible builds, and catch deal alerts without juggling tabs.",
    icon: asset("rigscout", "icon.webp"),
    screenshots: [asset("rigscout", "screenshot-01.webp")],
    screenshotAlts: [
      "RigScout dashboard with build tracking and market analytics",
    ],
    technologies: [
      "React",
      "TypeScript",
      "Vite",
      "Tailwind CSS",
      "Supabase",
      "PostgreSQL",
      "FastAPI",
      "Python",
      "TanStack Query",
    ],
    status: "In Development",
    statusLabel: "PC Build Intelligence",
    accent: "#00C2FF",
    liveUrl: "https://rigscout.co",
    caseStudyUrl: "/projects/rigscout/",
    featured: true,
    filters: ["saas"],
    conceptUI: false,
    problem:
      "PC builders bounce between retailer sites, spreadsheets, and forums to track prices, check compatibility, and catch deals — losing time and missing drops.",
    solution:
      "RigScout unifies part discovery, retailer price comparison, build planning, price history, and deal alerts in one approachable dashboard for beginners and enthusiasts.",
    features: [
      "Discover parts with search, filters, and deal scoring",
      "Retailer price comparison and 90-day history charts",
      "Build Lab with compatibility guidance and shareable builds",
      "Watchlists and deal alert notifications",
      "Beginner Learn guides for PC building basics",
      "Dashboard with market analytics and build summaries",
    ],
    architecture:
      "React + Vite web app with Supabase auth/Postgres/RLS, a FastAPI Python service for retailer sync and alert jobs, and GitHub Pages for the frontend.",
    developmentFocus:
      "Live at rigscout.co — multi-retailer price ingestion (Newegg/Micro Center) wired with credential-gated live adapters; catalog no longer demo-only in prod.",
    trackerPhase: "Live Beta",
    trackerProgress: 92,
    trackerDetail:
      "Platform live — retailer feed adapters + Build Lab/alerts shipped; expand live retailer keys.",
    lessonsLearned:
      "A production-safe empty catalog beats demo data in prod — real retailer feeds must be explicit before the product feels trustworthy.",
    orbitPosition: [0.95, -0.25, 0.7],
  },
  {
    id: "bookmarked",
    name: "Bookmarked",
    category: "Social Reading and Book Discovery Platform",
    synopsis:
      "Bookmarked is a social reading platform that helps readers track books, write reviews, discover events, join book clubs, communicate with other readers, and build communities around the stories they love.",
    longDescription:
      "Bookmarked combines book tracking, reviews, reading progress, community groups, event discovery, chat, author and affiliate links, and reader-focused social features in one modern platform.",
    icon: asset("bookmarked", "icon.webp"),
    screenshots: [asset("bookmarked", "screenshot-01.webp")],
    screenshotAlts: [
      "Bookmarked Library page with bookshelf view and reading shelves",
    ],
    technologies: [
      "Next.js",
      "React",
      "TypeScript",
      "Supabase",
      "PostgreSQL",
      "React Native",
      "Expo",
      "Stripe",
    ],
    status: "Client Project",
    statusLabel: "Social Reading Platform",
    accent: "#E8B86D",
    liveUrl: "https://www.bookmarked.online",
    caseStudyUrl: "/projects/bookmarked/",
    featured: true,
    filters: ["saas", "client"],
    conceptUI: false,
    problem:
      "Readers use fragmented tools for tracking, reviews, clubs, and events — losing community connection and discovery opportunities.",
    solution:
      "Bookmarked unifies book tracking, social reviews, clubs, events, and messaging into one community-driven reading platform.",
    features: [
      "Book tracking and reading progress",
      "Reviews and reader discovery",
      "Book clubs and community groups",
      "Event discovery and RSVPs",
      "Real-time reader messaging",
      "Author and affiliate link integration",
      "Reading Room with a goal, shelf previews, and Challenges",
      "Feed tagging, moods, streaks, and a quote vault",
    ],
    architecture:
      "React + TypeScript SPA with Supabase backend, PostgreSQL for relational data, and real-time channels for chat and community updates.",
    developmentFocus:
      "Reading Room, feed sync, streaks, and the quote vault are live at bookmarked.online. Stripe and iOS receipt checks are still being polished.",
    trackerPhase: "Live in Production",
    trackerProgress: 100,
    trackerDetail:
      "Reading Room and social feed live — premium billing still polishing.",
    lessonsLearned:
      "A live client platform proves community features drive retention — readers stay when they connect around shared stories.",
  },
  {
    id: "avryo",
    name: "Avryo",
    category: "AI-Powered Personal Financial Command Center",
    synopsis:
      "Avryo is a unified financial platform that helps users understand bank accounts, cards, trusts, recurring expenses, cash flow, credit, and overall financial health from one dashboard.",
    longDescription:
      "Avryo brings checking, savings, prepaid cards, trust distributions, credit cards, bills, spending, net worth, and AI-powered financial explanations into one secure platform.",
    icon: asset("avryo", "icon.webp"),
    screenshots: [asset("avryo", "screenshot-01.webp")],
    screenshotAlts: ["Avryo net-worth dashboard overview"],
    technologies: [
      "React Native",
      "Expo",
      "TypeScript",
      "Supabase",
      "PostgreSQL",
      "Plaid",
      "Secure authentication",
      "AI-generated explanations",
    ],
    status: "In Development",
    statusLabel: "Unified Financial Intelligence",
    accent: "#2DD4BF",
    caseStudyUrl: "/projects/avryo/",
    featured: true,
    filters: ["mobile", "saas", "ai"],
    conceptUI: false,
    deviceFrame: true,
    disclaimer:
      "Avryo provides informational insights only and is not financial, legal, or investment advice.",
    problem:
      "Personal finances are scattered across banks, cards, trusts, and bills — making it hard to see cash flow, net worth, and financial health in one place.",
    solution:
      "Avryo aggregates accounts, spending, bills, and credit into a unified dashboard with AI-powered explanations of financial health.",
    features: [
      "Unified account dashboard",
      "Total available balance and net-worth overview",
      "Spending breakdowns and recurring bills",
      "Credit-card and trust visibility",
      "Real-time account alerts",
      "AI-powered financial health explanations",
      "Color-coded charts and percentage breakdowns",
    ],
    architecture:
      "React Native + Expo mobile client, Supabase for auth and data, Plaid for financial account aggregation, and AI layer for natural-language financial insights.",
    developmentFocus:
      "Local MVP ~75% — auth, onboarding, Plaid Link, bills, goals, Safe to Spend, credit monitor, and marketing site live; hosted Supabase/Stripe/TestFlight still owner-gated.",
    trackerPhase: "In Development",
    trackerProgress: 75,
    trackerDetail:
      "Local financial MVP + marketing site — hosted deploy integrations next.",
    lessonsLearned:
      "Empty states beat fake balances — Plaid-linked truth has to land before AI explanations earn trust.",
  },
  {
    id: "241runners",
    name: "241 Runners Awareness",
    category: "Missing Person Awareness Platform",
    synopsis:
      "241 Runners Awareness is a community safety platform — public website, mobile app, and light staff admin — for missing person cases, sighting reports, and real-time alerts that help families and responders act faster.",
    longDescription:
      "241 Runners Awareness connects families, volunteers, and responders around active missing person cases. The public site is built with HTML, CSS, and JavaScript; the community mobile app adds secure profiles, map-based sightings, photo evidence, push alerts, and Apple/Google sign-in. A companion staff admin app supports case review without splitting the product story.",
    icon: asset("241runners", "icon.webp"),
    screenshots: [asset("241runners", "screenshot-01.webp")],
    screenshotAlts: [
      "241 Runners mobile sign-in screen with Apple and Google authentication",
    ],
    technologies: [
      "HTML",
      "CSS",
      "JavaScript",
      "React Native",
      "Expo",
      "TypeScript",
      ".NET 8",
      "Azure",
      "Azure SQL",
      "Push notifications",
      "Maps & location",
    ],
    status: "Client Project",
    statusLabel: "Missing Person Safety Platform",
    accent: "#C1392B",
    liveUrl: "https://241runnersawareness.org",
    caseStudyUrl: "/projects/241runners/",
    featured: true,
    filters: ["mobile", "client"],
    conceptUI: false,
    deviceFrame: true,
    problem:
      "Families and communities lack a fast, connected way to share verified missing person information, report sightings, and alert nearby helpers in real time.",
    solution:
      "241 Runners Awareness puts a public awareness site, case browsing, GPS sighting reports, secure auth, and push alerts in one platform so communities can respond faster and help reunite families.",
    features: [
      "Public awareness website (HTML, CSS, JavaScript)",
      "Active missing person case browsing",
      "Sighting reports with photos and GPS location",
      "Interactive map of nearby cases and alerts",
      "Push notifications for new cases and updates",
      "Apple Sign-In and Google Sign-In",
      "Role-aware profiles for parents, guardians, and responders",
      "Linked staff ops via the 241 Admin companion app",
    ],
    architecture:
      "Static HTML/CSS/JavaScript public site, React Native + Expo community app, and the linked 241 Admin Expo companion on a shared .NET 8 API (Azure + Azure SQL) with secure auth and push notifications.",
    developmentFocus:
      "The awareness site is live. iOS 1.0.1 build 169 is not on the App Store after the August review submission.",
    trackerPhase: "Public site live",
    trackerProgress: 92,
    trackerDetail:
      "241runnersawareness.org is live — iOS build 169 is not listed.",
    lessonsLearned:
      "Mission-critical safety apps need privacy-first auth and clear emergency disclaimers before feature expansion earns trust.",
    orbitPosition: [-0.9, 0.45, -0.35],
    relatedProjectIds: ["241admin"],
  },
  {
    id: "241admin",
    name: "241 Admin",
    category: "Staff Operations Companion for 241 Runners Awareness",
    synopsis:
      "241 Admin is the internal operations app for 241 Runners Awareness staff — a secure mobile command center to review missing-person cases, runners, sightings, users, and live operational alerts.",
    longDescription:
      "Built for authorized 241 Runners Awareness administrators only, 241 Admin shares the same production API as the public community app. Staff get a dashboard of active cases and urgent actions, runner and case-status tools, sighting verification, user invite/account controls, and optional Face ID unlock for faster secure sign-in.",
    icon: asset("241admin", "icon.webp"),
    screenshots: [asset("241admin", "screenshot-01.webp")],
    screenshotAlts: [
      "241 Admin dashboard with active cases, sightings, and urgent staff actions",
    ],
    technologies: [
      "React Native",
      "Expo",
      "TypeScript",
      ".NET 8",
      "Azure",
      "Azure SQL",
      "Secure storage",
      "Face ID",
      "Maps & location",
    ],
    status: "Client Project",
    statusLabel: "Staff Ops Companion",
    accent: "#B83A2F",
    liveUrl: "https://241runnersawareness.org",
    caseStudyUrl: "/projects/241admin/",
    featured: false,
    filters: ["mobile", "client"],
    conceptUI: false,
    deviceFrame: true,
    disclaimer:
      "241 Admin is for authorized 241 Runners Awareness staff only. For emergencies, contact 911 or local law enforcement.",
    problem:
      "Staff needed a dedicated, role-gated mobile surface to review cases, verify sightings, and manage users without mixing ops workflows into the public community app.",
    solution:
      "241 Admin is a linked companion to 241 Runners Awareness — same backend, admin-only auth, and focused ops screens for case and community management on the go.",
    features: [
      "Dashboard with active cases, sightings, and urgent actions",
      "Manage runners and case status",
      "Review and verify sighting tips",
      "User invite and account status controls",
      "Optional Face ID unlock for secure re-entry",
      "Role gate — non-admins land on Access Denied",
    ],
    architecture:
      "Standalone Expo/React Native admin client on the shared 241 Runners .NET 8 API and Azure SQL backend, with SecureStore session keys, biometric unlock, and Maps for operational context.",
    developmentFocus:
      "iOS 1.0.0 build 9 is not on the App Store. Staff ops still share the public app's production API.",
    trackerPhase: "Not listed",
    trackerProgress: 90,
    trackerDetail:
      "Build 9 is not listed. Linked companion to 241 Runners Awareness.",
    lessonsLearned:
      "Admin companions need a visible first paint and the same production API as the public app — separate databases create drift and review risk.",
    orbitPosition: [-1.05, 0.55, -0.15],
    relatedProjectIds: ["241runners"],
  },
  {
    id: "gridlock",
    name: "Gridlock",
    category: "Secure Firearm Inventory and Ownership Management App",
    synopsis:
      "Gridlock is a mobile-first firearm inventory and ownership management platform that helps responsible owners organize their collection, document equipment, manage loadouts, store records, and generate private-sale documentation.",
    longDescription:
      "Gridlock is designed as a secure digital vault for firearm records, accessories, maintenance history, loadouts, receipts, serial-number documentation, and ownership-transfer paperwork.",
    icon: asset("gridlock", "icon.webp"),
    screenshots: [
      asset("gridlock", "screenshot-01.webp"),
      asset("gridlock", "screenshot-02.webp"),
    ],
    screenshotAlts: [
      "Gridlock sign-in screen for secure armory access",
      "Gridlock welcome landing screen with brand identity",
    ],
    technologies: [
      "React Native",
      "Expo",
      "TypeScript",
      "Supabase",
      "PostgreSQL",
      "Stripe",
      "Secure storage",
      "Biometric authentication",
    ],
    status: "Active",
    statusLabel: "Digital Armory",
    accent: "#6B8CAE",
    liveUrl: "https://apps.apple.com/us/app/gridlock-inventory/id6792421805",
    caseStudyUrl: "/projects/gridlock/",
    featured: true,
    filters: ["mobile", "saas"],
    conceptUI: false,
    deviceFrame: true,
    disclaimer:
      "Gridlock is an inventory and documentation tool — not a marketplace. Firearm laws vary by jurisdiction; users are responsible for compliance.",
    problem:
      "Responsible owners lack a secure, organized way to document collections, maintenance, loadouts, and ownership-transfer records.",
    solution:
      "Gridlock provides a biometric-protected digital vault for inventory records, accessories, maintenance history, and private-sale documentation.",
    features: [
      "Secure inventory dashboard",
      "Individual item profiles with documentation",
      "Loadout and accessory organization",
      "Maintenance and receipt history",
      "Bill-of-sale document generator",
      "Biometric authentication and encrypted storage",
    ],
    architecture:
      "React Native + Expo with Supabase backend, encrypted local storage for sensitive fields, and biometric gate for app access.",
    developmentFocus:
      "Live on the App Store as GRIDLOCK Inventory 1.0 since 2 August 2026. Maintenance is auth and session reliability.",
    trackerPhase: "Live / Maintenance",
    trackerProgress: 100,
    trackerDetail:
      "App Store 1.0 — sign-in persistence and stability polish ongoing.",
    lessonsLearned:
      "Privacy-first inventory needs encrypted serials and sanitized shares before any social or billing surface ships.",
  },
  {
    id: "questbound",
    name: "Questbound",
    category: "Social Dating App for Gamers",
    synopsis:
      "Questbound is a social and dating app for gamers — swipe to discover players, join lobbies and communities, and find your player two.",
    longDescription:
      "Questbound brings gamer matchmaking, lobby discovery, communities, and chat into one iOS app with a dark cyberpunk-lite brand. Built as an Expo/React Native monorepo so product surfaces can ship together without splitting the stack early.",
    icon: asset("questbound", "icon.webp"),
    screenshots: [asset("questbound", "screenshot-01.webp")],
    screenshotAlts: [
      "Questbound Browse Lobbies screen with game lobbies and join actions",
    ],
    technologies: [
      "React Native",
      "Expo",
      "TypeScript",
      "Expo Router",
      "Supabase",
      "PostgreSQL",
      "Turborepo",
    ],
    status: "In Development",
    statusLabel: "Gamer Social & Dating",
    accent: "#E84A8A",
    caseStudyUrl: "/projects/questbound/",
    featured: true,
    filters: ["mobile", "saas"],
    conceptUI: false,
    deviceFrame: true,
    problem:
      "Gamers looking for teammates or a partner bounce between Discord servers, LFG posts, and dating apps that ignore how people actually play.",
    solution:
      "Questbound combines swipe-based player discovery with lobbies, communities, and chat so matching starts from shared games and play style.",
    features: [
      "Swipe-based player discovery",
      "Browse lobbies by game, platform, and vibe",
      "Communities and events for recurring groups",
      "In-app chat for matches and lobbies",
      "Gamer profiles with games, roles, and preferences",
      "Dark cyberpunk-lite brand with pink-to-purple accents",
    ],
    architecture:
      "Expo/React Native iOS client in a Turborepo monorepo with shared TypeScript packages; Supabase planned for auth, Postgres, and realtime as the product leaves mock-data prototyping.",
    developmentFocus:
      "iOS Expo MVP advancing — lobbies with live game cover art, discover swipe physics, chat/profile shells, and custom app icon; Supabase auth/backend still next.",
    trackerPhase: "In Development",
    trackerProgress: 55,
    trackerDetail:
      "Mobile monorepo MVP — lobbies, covers, and swipe discover live; auth/backend next.",
    lessonsLearned:
      "Shared packages pay off early in a social app — types and UI tokens keep swipe, lobbies, and chat from drifting while the product is still mock-driven.",
    orbitPosition: [0.4, 0.95, 0.55],
  },
  {
    id: "legend-of-waya",
    name: "The Legend of Waya",
    category: "Cinematic Book and Ecommerce Website",
    synopsis:
      "A cinematic book and commerce site for D.C. Wolf's Afro-Indigenous fantasy — identity, healing, and legacy, with preview, shop, and author world-building in one experience.",
    longDescription:
      "The Legend of Waya is a premium responsive site for the book: cinematic hero art, character and world pages, artwork gallery, author story, newsletter, and a modular checkout path for paperback, hardcover, and special editions.",
    icon: asset("legend-of-waya", "icon.webp"),
    screenshots: [asset("legend-of-waya", "screenshot-01.webp")],
    screenshotAlts: [
      "The Legend of Waya cinematic homepage hero with Preview the Book and Buy the Book",
    ],
    technologies: [
      "React",
      "TypeScript",
      "Vite",
      "Tailwind CSS",
      "Supabase",
      "PostgreSQL",
      "Stripe",
    ],
    status: "Active",
    statusLabel: "DekuWorks · Cinematic Book Site",
    accent: "#1AB3AB",
    liveUrl: "https://legendofwaya.com",
    repositoryUrl: "https://github.com/DekuWorks/legend-of-waya",
    caseStudyUrl: "/projects/legend-of-waya/",
    featured: true,
    featuredCover: true,
    studio: "DekuWorks",
    filters: ["saas"],
    conceptUI: false,
    problem:
      "A cinematic book needs a site that carries the world, the author, and a path to buy — without flattening the story into a generic shop template.",
    solution:
      "DekuWorks built a dark, art-led React site: hero and gallery from the approved mockup, character/world pages, and commerce hooks that can run Stripe, Shopify, or an external retailer link.",
    features: [
      "Cinematic homepage hero with preview and buy paths",
      "Artwork gallery and world/character pages",
      "Author story for D.C. Wolf",
      "Newsletter capture and contact",
      "Shop grid with modular Stripe / Shopify / external checkout",
      "Custom domain on GitHub Pages (legendofwaya.com)",
    ],
    architecture:
      "React + TypeScript + Vite on Tailwind, with Framer Motion and React Three Fiber for atmosphere. Supabase for auth, Postgres, storage, and RLS. Checkout is abstracted so Stripe, Shopify, or an external link can swap without rewriting the UI. Hosted on GitHub Pages at legendofwaya.com.",
    developmentFocus:
      "Live at legendofwaya.com on the apex domain. Gallery and the buy path are in the build; payment keys are still the gate.",
    trackerPhase: "Live",
    trackerProgress: 92,
    trackerDetail:
      "Apex domain is live — checkout keys are still wiring.",
    lessonsLearned:
      "Apex DNS and GoDaddy forwarding cannot share the zone — GitHub Pages only stays healthy when the domain answers on GitHub A records, not DPS forwards.",
    orbitPosition: [0.72, 0.15, -0.52],
  },
  {
    id: "nexgrail",
    name: "NexGrail",
    category: "Trading-Card Collection Tracker for iPhone",
    synopsis:
      "NexGrail is an iPhone app for tracking a Pokémon trading-card collection — vault, binders, want lists, trade lists, and price alerts.",
    longDescription:
      "Signed-in collectors keep cards, binders, lists, and price alerts on their account. A guest share page can publish a show without an account. The app does not use ads or cross-app tracking.",
    icon: asset("nexgrail", "icon.webp"),
    screenshots: [asset("nexgrail", "screenshot-01.webp")],
    screenshotAlts: [
      "NexGrail mark. App screenshots are not public yet.",
    ],
    technologies: ["iOS", "Apple Push Notifications"],
    status: "In Development",
    statusLabel: "Card Collection Tracker",
    accent: "#C9A15B",
    liveUrl: "https://dekuworks.github.io/nexgrail-privacy/",
    repositoryUrl: "https://github.com/DekuWorks/nexgrail-privacy",
    caseStudyUrl: "/projects/nexgrail/",
    featured: true,
    filters: ["mobile"],
    conceptUI: false,
    problem:
      "Collectors split their vault, want lists, and show lists across notes, spreadsheets, and shop tabs.",
    solution:
      "NexGrail keeps the collection, binders, trade lists, and price alerts on one account, with a guest page for a show.",
    features: [
      "Vault, binders, want lists, and trade lists",
      "Price alerts for cards the collector is watching",
      "Optional email account, or a guest share page for a show",
      "Apple push for alerts the user asked for, such as a show opening",
      "No ads and no cross-app tracking",
    ],
    architecture:
      "Native iPhone client with optional email accounts and Apple push. Public privacy and support pages ship from the nexgrail-privacy repo. The app source is not in that repo.",
    developmentFocus:
      "Privacy and support pages are public. NexGrail is not on the App Store yet.",
    trackerPhase: "Pre-release",
    trackerProgress: 60,
    trackerDetail:
      "Legal pages live since 12 Oct 2026 — no App Store listing yet.",
    lessonsLearned:
      "A public privacy page has to match the actual vault and share flows before review, not after.",
    orbitPosition: [1.05, -0.85, 0.15],
    relatedProjectIds: ["pull-syndicate"],
  },
  {
    id: "pull-syndicate",
    name: "Pull Syndicate",
    category: "Collectibles Brand and Community Site",
    synopsis:
      "Pull Syndicate is the collectibles brand at pullsyn.co — cards, LEGO, and community, with commerce still behind the brand site.",
    longDescription:
      "Phase 1 is a public brand site: homepage, about, community, events, and contact. Shop chrome is hidden. Stripe checkout, accounts, and admin are later phases. A future collection app stays a separate brand.",
    icon: asset("pull-syndicate", "icon.webp"),
    screenshots: [asset("pull-syndicate", "screenshot-01.webp")],
    screenshotAlts: ["Pull Syndicate metal mark on a black field"],
    technologies: [
      "React",
      "TypeScript",
      "Vite",
      "Tailwind CSS",
      "Supabase",
    ],
    status: "Active",
    statusLabel: "Collectibles Brand",
    accent: "#D4AF37",
    liveUrl: "https://pullsyn.co",
    repositoryUrl: "https://github.com/DekuWorks/pull-syndicate",
    caseStudyUrl: "/projects/pull-syndicate/",
    featured: true,
    filters: ["saas"],
    conceptUI: false,
    studio: "DekuWorks",
    problem:
      "A collectibles brand needs a fast public home before a cart, or the shop launches with nowhere for people to land.",
    solution:
      "Pull Syndicate shipped the brand site first: Collect, Build, Belong, with events and contact. Checkout stays Phase 2.",
    features: [
      "Public brand site at pullsyn.co",
      "About, community, events, and contact",
      "Official metal PS mark and design system",
      "Supabase-ready events and contact, with a local fallback",
      "Shop, cart, and Stripe held for Phase 2",
    ],
    architecture:
      "React 19, TypeScript, and Vite on Tailwind, deployed to GitHub Pages. Supabase is wired for events and contact. Stripe and server-priced checkout are Phase 2.",
    developmentFocus:
      "Brand site is live at pullsyn.co. Shop chrome is hidden and Stripe checkout is Phase 2.",
    trackerPhase: "Live brand site",
    trackerProgress: 55,
    trackerDetail:
      "Phase 1 shipped 21 Sep 2026 — commerce and accounts are next.",
    lessonsLearned:
      "Hiding the shop until prices are server-authoritative is cleaner than a cart that cannot charge.",
    orbitPosition: [-0.15, 0.35, -0.95],
    relatedProjectIds: ["nexgrail"],
  },
];

/** Alphabetical display order for Platforms / featured projects. */
export const FEATURED_PROJECT_ORDER = [
  "241runners",
  "avryo",
  "bookmarked",
  "daypilot",
  "gridlock",
  "legend-of-waya",
  "nexgrail",
  "pull-syndicate",
  "questbound",
  "rigscout",
  "shuchu",
] as const;

/** Alphabetical display order for Active Focus Areas / Currently Building. */
export const CURRENTLY_BUILDING_ORDER = [
  "241runners",
  "avryo",
  "bookmarked",
  "daypilot",
  "gridlock",
  "nexgrail",
  "pull-syndicate",
  "questbound",
  "rigscout",
  "shuchu",
] as const;

export const PROJECT_FILTERS: {
  id: ProjectFilter;
  label: string;
}[] = [
  { id: "all", label: "All" },
  { id: "ai", label: "AI" },
  { id: "client", label: "Client" },
  { id: "mobile", label: "Mobile" },
  { id: "planning", label: "Planning" },
  { id: "saas", label: "SaaS" },
];

export function getFeaturedProjects(): FeaturedProject[] {
  return FEATURED_PROJECT_ORDER.map(
    (id) => FEATURED_PROJECTS.find((p) => p.id === id)!,
  );
}

export function getCurrentlyBuildingProjects(): FeaturedProject[] {
  return CURRENTLY_BUILDING_ORDER.map(
    (id) => FEATURED_PROJECTS.find((p) => p.id === id)!,
  );
}

export function getProjectById(id: string): FeaturedProject | undefined {
  return FEATURED_PROJECTS.find((p) => p.id === id);
}

/** Linked companion / sibling projects, sorted alphabetically by name. */
export function getRelatedProjects(
  project: Pick<FeaturedProject, "relatedProjectIds">,
): FeaturedProject[] {
  if (!project.relatedProjectIds?.length) return [];
  return project.relatedProjectIds
    .map((id) => getProjectById(id))
    .filter((related): related is FeaturedProject => Boolean(related))
    .sort((a, b) => a.name.localeCompare(b.name));
}

export function getProjectLiveUrlLabel(
  project: Pick<FeaturedProject, "liveUrl">,
): string {
  return project.liveUrl ? "Link" : "Live Demo";
}

export function isConceptScreenshot(
  project: Pick<FeaturedProject, "conceptScreenshotIndices">,
  index: number,
): boolean {
  return project.conceptScreenshotIndices?.includes(index) ?? false;
}

export function getProjectMetadata(project: FeaturedProject) {
  const title = `${project.name} | ${project.statusLabel} by Marcus Brown`;
  const description = project.synopsis;
  const url = `${process.env.NEXT_PUBLIC_SITE_URL ?? "https://marcusbr.dev"}/projects/${project.id}/`;
  const image = project.screenshots[0];

  return {
    title,
    description,
    url,
    image,
    openGraph: {
      title,
      description,
      url,
      images: [{ url: image, alt: project.screenshotAlts[0] }],
    },
    twitter: {
      card: "summary_large_image" as const,
      title,
      description,
      images: [image],
    },
  };
}
