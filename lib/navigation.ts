/**
 * @fileoverview Site navigation and command palette data.
 *
 * Homepage hashes stay in sync with section `id` attributes.
 * Dedicated routes use trailing slashes for GitHub Pages.
 */

import { SITE } from "./site";

export const PAGE_SECTIONS = [
  {
    id: "home",
    label: "Home",
    href: "/#home",
    hash: "#home",
    keywords: ["hero", "top"],
  },
  {
    id: "about",
    label: "About",
    href: "/#about",
    hash: "#about",
    keywords: ["stats", "bio"],
  },
  {
    id: "projects",
    label: "Projects",
    href: "/#projects",
    hash: "#projects",
    keywords: ["work", "featured", "portfolio"],
  },
  {
    id: "experience",
    label: "Experience",
    href: "/#experience",
    hash: "#experience",
    keywords: ["career", "jobs", "timeline", "journey"],
  },
  {
    id: "skills",
    label: "Skills",
    href: "/#skills",
    hash: "#skills",
    keywords: ["tech", "technology", "stack"],
  },
  {
    id: "future-plans",
    label: "Future Plans",
    href: "/future-plans/",
    hash: "#future-plans",
    keywords: ["roadmap", "initiatives", "vision"],
  },
  {
    id: "contact",
    label: "Contact",
    href: "/#contact",
    hash: "#contact",
    keywords: ["email", "reach", "footer", "connect"],
  },
] as const;

export const SITE_NAV = [
  { id: "home", label: "Home", href: "/", hash: "#home" },
  { id: "about", label: "About", href: "/#about", hash: "#about" },
  { id: "projects", label: "Projects", href: "/#projects", hash: "#projects" },
  { id: "experience", label: "Experience", href: "/#experience", hash: "#experience" },
  { id: "skills", label: "Skills", href: "/#skills", hash: "#skills" },
  { id: "future-plans", label: "Future Plans", href: "/future-plans/" },
  { id: "contact", label: "Contact", href: "/#contact", hash: "#contact" },
  { id: "command", label: "Command Center", href: "/command/" },
] as const;

export const PUBLIC_ROUTE_LINKS = [
  { id: "portfolio", label: "Portfolio", href: "/portfolio/" },
  { id: "future-plans", label: "Future Plans", href: "/future-plans/" },
  { id: "innovation", label: "Innovation Lab", href: "/innovation/" },
  { id: "command", label: "Command Center", href: "/command/" },
] as const;

export const ACTION_COMMANDS = [
  {
    id: "resume",
    label: "Download Resume",
    href: SITE.resumePath,
    download: SITE.resumeFilename,
    keywords: ["cv", "pdf"],
  },
  {
    id: "email",
    label: "Email Marcus",
    href: `mailto:${SITE.email}`,
    keywords: ["contact", "reach", "message"],
  },
  {
    id: "portfolio",
    label: "Open Portfolio",
    href: "/portfolio/",
    keywords: ["projects", "work"],
  },
  {
    id: "innovation",
    label: "Open Innovation Lab",
    href: "/innovation/",
    keywords: ["research", "hardware"],
  },
  {
    id: "command",
    label: "Command Center",
    href: "/command/",
    keywords: ["sign in", "private", "gate"],
  },
] as const;
