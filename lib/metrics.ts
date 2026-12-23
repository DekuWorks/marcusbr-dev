import { EDUCATION } from "@/lib/education";
import { FUTURE_PLANS } from "@/lib/futurePlans";
import { getPortfolioProjects } from "@/lib/projects";
import { ROADMAP_YEARS } from "@/lib/roadmap";

export type VerifiedMetric = {
  id: string;
  value: string;
  label: string;
};

export function getVerifiedMetrics(): VerifiedMetric[] {
  const projects = getPortfolioProjects();
  const liveCount = projects.filter((project) => {
    const phase = project.trackerPhase.toLowerCase();
    return phase.includes("live") || phase === "app store";
  }).length;

  return [
    {
      id: "projects",
      value: String(projects.length),
      label: "Public projects",
    },
    {
      id: "live",
      value: String(liveCount),
      label: "Live or store-listed",
    },
    {
      id: "roadmap",
      value: `${ROADMAP_YEARS[0]?.year} – ${ROADMAP_YEARS[ROADMAP_YEARS.length - 1]?.year}`,
      label: "Build timeline",
    },
    {
      id: "initiatives",
      value: String(FUTURE_PLANS.length),
      label: "Future initiatives",
    },
    {
      id: "education",
      value: String(EDUCATION.length),
      label: "Listed credentials",
    },
  ];
}
