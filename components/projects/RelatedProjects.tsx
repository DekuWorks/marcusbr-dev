import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import {
  getRelatedProjects,
  type FeaturedProject,
} from "@/lib/projects";
import ProjectAppIcon from "@/components/projects/ProjectAppIcon";

interface RelatedProjectsProps {
  project: FeaturedProject;
}

/** Flush linked companion cards (icon + synopsis) under a case study. */
export default function RelatedProjects({ project }: RelatedProjectsProps) {
  const related = getRelatedProjects(project);
  if (related.length === 0) return null;

  return (
    <section className="glass-card rounded-2xl p-6 sm:p-8">
      <h2 className="text-xl font-bold text-cream">Linked Projects</h2>
      <p className="mt-2 text-sm text-muted">
        Part of the same product family — open a companion for the full story.
      </p>
      <ul className="mt-5 space-y-3">
        {related.map((item) => (
          <li key={item.id}>
            <Link
              href={`/projects/${item.id}/`}
              className="group flex items-start gap-4 rounded-xl border border-jade-border/70 bg-background-secondary/40 p-3.5 transition-all hover:border-jade/35 hover:bg-card/55 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-jade focus-visible:ring-offset-2 focus-visible:ring-offset-background sm:p-4"
              style={
                {
                  "--project-accent": item.accent,
                } as React.CSSProperties
              }
            >
              <ProjectAppIcon
                src={item.icon}
                alt={`${item.name} app icon`}
                size="md"
                hoverGlow={false}
                className="shrink-0"
              />
              <div className="min-w-0 flex-1">
                <div className="flex items-start justify-between gap-2">
                  <div>
                    <p className="text-xs font-medium tracking-wide text-jade-bright uppercase">
                      {item.statusLabel}
                    </p>
                    <h3 className="mt-0.5 text-base font-semibold text-cream group-hover:text-jade-bright">
                      {item.name}
                    </h3>
                  </div>
                  <ArrowUpRight
                    className="mt-1 h-4 w-4 shrink-0 text-muted transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-jade-bright"
                    aria-hidden
                  />
                </div>
                <p className="mt-2 text-sm leading-relaxed text-muted">
                  {item.synopsis}
                </p>
              </div>
            </Link>
          </li>
        ))}
      </ul>
    </section>
  );
}
