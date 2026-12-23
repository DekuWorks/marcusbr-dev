"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import ProjectAppIcon from "@/components/projects/ProjectAppIcon";
import { queryPortfolio, type PortfolioSort } from "@/lib/portfolioQuery";
import {
  PROJECT_FILTERS,
  getPortfolioProjects,
  type ProjectFilter,
  type ProjectStatus,
} from "@/lib/projects";

const STATUSES: Array<ProjectStatus | "all"> = [
  "all",
  "Planning",
  "In Development",
  "Active",
  "Client Project",
];

export default function PortfolioExplorer() {
  const projects = getPortfolioProjects();
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState<ProjectFilter>("all");
  const [status, setStatus] = useState<ProjectStatus | "all">("all");
  const [sort, setSort] = useState<PortfolioSort>("alphabetical");

  const results = useMemo(
    () => queryPortfolio(projects, { search, category, status, sort }),
    [projects, search, category, status, sort],
  );

  return (
    <div>
      <form
        className="grid gap-3 md:grid-cols-2 xl:grid-cols-4"
        onSubmit={(event) => event.preventDefault()}
      >
        <label className="block text-sm text-muted">
          Search
          <input
            type="search"
            value={search}
            onChange={(event) => setSearch(event.target.value)}
            className="mt-1 min-h-11 w-full rounded-lg border border-jade-border bg-card/80 px-3 text-cream focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-jade"
          />
        </label>
        <label className="block text-sm text-muted">
          Category
          <select
            value={category}
            onChange={(event) => setCategory(event.target.value as ProjectFilter)}
            className="mt-1 min-h-11 w-full rounded-lg border border-jade-border bg-card/80 px-3 text-cream focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-jade"
          >
            {PROJECT_FILTERS.map((filter) => (
              <option key={filter.id} value={filter.id}>
                {filter.label}
              </option>
            ))}
          </select>
        </label>
        <label className="block text-sm text-muted">
          Status
          <select
            value={status}
            onChange={(event) =>
              setStatus(event.target.value as ProjectStatus | "all")
            }
            className="mt-1 min-h-11 w-full rounded-lg border border-jade-border bg-card/80 px-3 text-cream focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-jade"
          >
            {STATUSES.map((item) => (
              <option key={item} value={item}>
                {item === "all" ? "All statuses" : item}
              </option>
            ))}
          </select>
        </label>
        <label className="block text-sm text-muted">
          Sort
          <select
            value={sort}
            onChange={(event) => setSort(event.target.value as PortfolioSort)}
            className="mt-1 min-h-11 w-full rounded-lg border border-jade-border bg-card/80 px-3 text-cream focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-jade"
          >
            <option value="alphabetical">Alphabetical</option>
            <option value="featured">Featured first</option>
          </select>
        </label>
      </form>

      <p className="mt-4 text-sm text-muted" aria-live="polite">
        {results.length} public {results.length === 1 ? "project" : "projects"}
      </p>

      {results.length === 0 ? (
        <p className="mt-8 rounded-2xl border border-jade-border bg-card/70 p-6 text-muted">
          No public projects match that search.
        </p>
      ) : (
        <ul className="mt-6 grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
          {results.map((project) => (
            <li key={project.id}>
              <article className="glass-card flex h-full flex-col rounded-2xl p-5">
                <div className="flex items-start gap-3">
                  <ProjectAppIcon
                    src={project.icon}
                    alt={`${project.name} icon`}
                  />
                  <div>
                    <h2 className="text-lg font-semibold text-cream">{project.name}</h2>
                    <p className="text-sm text-muted">{project.statusLabel}</p>
                  </div>
                </div>
                <p className="mt-3 flex-1 text-sm text-muted">{project.synopsis}</p>
                <p className="mt-3 text-xs font-semibold tracking-wide text-jade-bright uppercase">
                  {project.trackerPhase}
                </p>
                <Link
                  href={`/projects/${project.id}/`}
                  className="mt-4 inline-flex min-h-11 items-center text-sm font-medium text-jade-bright focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-jade rounded-sm"
                >
                  Open case study
                </Link>
              </article>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
