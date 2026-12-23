import Link from "next/link";
import { ArrowRight } from "lucide-react";
import PortfolioContainer from "@/components/layout/PortfolioContainer";
import ProjectAppIcon from "@/components/projects/ProjectAppIcon";
import ProjectTrackerProgress from "@/components/projects/ProjectTrackerProgress";
import { getFeaturedProjects } from "@/lib/projects";

export default function ProductPortfolioGrid() {
  const projects = getFeaturedProjects();

  return (
    <section
      id="projects"
      aria-labelledby="featured-projects-heading"
      className="w-full section-spacing"
    >
      <PortfolioContainer>
        <div className="mb-10 flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="v2-kicker">Product portfolio</p>
            <h2
              id="featured-projects-heading"
              className="mt-2 text-3xl font-bold tracking-tight text-cream sm:text-4xl"
            >
              Public products
            </h2>
            <p className="mt-3 max-w-2xl text-muted">
              Official icons and previously published status. 241 Admin stays on
              the full portfolio listing.
            </p>
          </div>
          <Link
            href="/portfolio/"
            className="inline-flex min-h-11 items-center gap-1 text-sm font-medium text-jade transition-colors hover:text-jade-bright focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-jade rounded-sm"
          >
            View full portfolio
            <ArrowRight className="h-4 w-4" aria-hidden />
          </Link>
        </div>

        <ul className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
          {projects.map((project) => (
            <li key={project.id}>
              <article className="featured-product-card flex h-full flex-col rounded-2xl border border-jade-border p-5">
                <div className="flex items-start gap-4">
                  <ProjectAppIcon
                    src={project.icon}
                    alt={`${project.name} icon`}
                    size="md"
                  />
                  <div className="min-w-0">
                    <h3 className="text-lg font-semibold text-cream">{project.name}</h3>
                    <p className="mt-1 text-sm text-muted">{project.category}</p>
                  </div>
                </div>
                <p className="mt-4 flex-1 text-sm leading-relaxed text-muted">
                  {project.synopsis}
                </p>
                <ProjectTrackerProgress
                  className="mt-4"
                  phase={project.trackerPhase}
                  progress={project.trackerProgress}
                  label={project.name}
                  size="sm"
                  showPercentage={project.status !== "Client Project"}
                />
                <Link
                  href={`/projects/${project.id}/`}
                  className="mt-4 inline-flex min-h-11 items-center gap-1 text-sm font-medium text-jade-bright focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-jade rounded-sm"
                >
                  Case study
                  <ArrowRight className="h-4 w-4" aria-hidden />
                </Link>
              </article>
            </li>
          ))}
        </ul>
      </PortfolioContainer>
    </section>
  );
}
