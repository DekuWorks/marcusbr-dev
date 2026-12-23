import type { FeaturedProject, ProjectFilter, ProjectStatus } from "@/lib/projects";

export type PortfolioSort = "alphabetical" | "featured";

export type PortfolioQuery = {
  search?: string;
  category?: ProjectFilter;
  status?: ProjectStatus | "all";
  sort?: PortfolioSort;
};

function matchesSearch(project: FeaturedProject, search: string): boolean {
  const haystack = [
    project.name,
    project.category,
    project.synopsis,
    project.statusLabel,
    project.trackerPhase,
    ...project.technologies,
  ]
    .join(" ")
    .toLowerCase();
  return haystack.includes(search);
}

export function queryPortfolio(
  projects: FeaturedProject[],
  query: PortfolioQuery = {},
): FeaturedProject[] {
  const search = query.search?.trim().toLowerCase() ?? "";
  const category = query.category ?? "all";
  const status = query.status ?? "all";
  const sort = query.sort ?? "alphabetical";

  const filtered = projects.filter((project) => {
    if (search && !matchesSearch(project, search)) return false;
    if (category !== "all" && !project.filters.includes(category)) return false;
    if (status !== "all" && project.status !== status) return false;
    return true;
  });

  return [...filtered].sort((a, b) => {
    if (sort === "featured") {
      if (a.featured !== b.featured) return a.featured ? -1 : 1;
    }
    return a.name.localeCompare(b.name);
  });
}
