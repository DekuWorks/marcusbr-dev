import { FEATURED_PROJECTS, RETIRED_PROJECTS } from "@/lib/projects";
import { SHUCHU_ROUTES } from "@/lib/seo";

export const PUBLIC_STATIC_ROUTES = [
  { path: "/", priority: 1 },
  { path: "/portfolio/", priority: 0.9 },
  { path: "/future-plans/", priority: 0.8 },
  { path: "/innovation/", priority: 0.7 },
  { path: "/command/", priority: 0.4 },
] as const;

export function getSitemapPaths(): string[] {
  return [
    ...PUBLIC_STATIC_ROUTES.map((route) => route.path),
    ...FEATURED_PROJECTS.map((project) => `/projects/${project.id}/`),
    ...SHUCHU_ROUTES.map((route) => route.path),
  ];
}

export function isRetiredPublicPath(path: string): boolean {
  return RETIRED_PROJECTS.some((project) => project.path === path);
}
