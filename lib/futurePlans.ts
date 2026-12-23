export type FuturePlanPhase =
  | "Planned"
  | "In Planning"
  | "In Development"
  | "Research"
  | "Concept"
  | "Growth";

export type FuturePlan = {
  id: string;
  name: string;
  synopsis: string;
  researchObjective: string;
  proposedStack: string[];
  phase: FuturePlanPhase;
  targetMilestone: string;
  dependencies: string;
  realWorldApplication: string;
  href: string;
  monogram: string;
};

export const FUTURE_PLANS: FuturePlan[] = [
  {
    id: "nuitnet",
    name: "NuitNet",
    synopsis: "AI-powered public safety and operations platform.",
    researchObjective:
      "Explore authorised public-safety operations support without mixing this work into 241Runners Awareness.",
    proposedStack: ["Unspecified"],
    phase: "Planned",
    targetMilestone: "Prototype target: 4 March 2027",
    dependencies: "Unspecified",
    realWorldApplication: "Public safety operations support.",
    href: "/future-plans/#nuitnet",
    monogram: "NN",
  },
  {
    id: "starmap",
    name: "StarMap",
    synopsis: "Geospatial intelligence and real-time awareness.",
    researchObjective:
      "Research geospatial awareness as an independent initiative, separate from 241Runners Awareness.",
    proposedStack: ["Unspecified"],
    phase: "Planned",
    targetMilestone: "Unspecified",
    dependencies: "Unspecified",
    realWorldApplication: "Geospatial awareness.",
    href: "/future-plans/#starmap",
    monogram: "SM",
  },
  {
    id: "project-prometheus",
    name: "Project Prometheus",
    synopsis: "Private infrastructure and home/lab ecosystem.",
    researchObjective: "Plan a private infrastructure and home/lab environment.",
    proposedStack: ["Unspecified"],
    phase: "In Planning",
    targetMilestone: "Unspecified",
    dependencies: "Unspecified",
    realWorldApplication: "Private infrastructure and lab operations.",
    href: "/future-plans/#project-prometheus",
    monogram: "PP",
  },
  {
    id: "oracle",
    name: "Oracle",
    synopsis: "Personal AI assistant research for life, business, and systems.",
    researchObjective: "Research a personal AI assistant for authorised personal and business workflows.",
    proposedStack: ["Unspecified"],
    phase: "Planned",
    targetMilestone: "Unspecified",
    dependencies: "Unspecified",
    realWorldApplication: "Personal and business assistance.",
    href: "/future-plans/#oracle",
    monogram: "OR",
  },
  {
    id: "roberta-rj",
    name: "Roberta RJ",
    synopsis: "Personal AI assistant initiative.",
    researchObjective: "Prepare the Roberta RJ kickoff as a planned assistant initiative.",
    proposedStack: ["Unspecified"],
    phase: "Planned",
    targetMilestone: "Kickoff target: 11 June 2027",
    dependencies: "Unspecified",
    realWorldApplication: "Personal AI assistance.",
    href: "/future-plans/#roberta-rj",
    monogram: "RJ",
  },
  {
    id: "veytrix-sanctum",
    name: "Veytrix Sanctum",
    synopsis: "Private AI trading and market intelligence.",
    researchObjective: "Continue private research into AI trading and market intelligence.",
    proposedStack: ["Unspecified"],
    phase: "In Development",
    targetMilestone: "Unspecified",
    dependencies: "Unspecified",
    realWorldApplication: "Private market intelligence research.",
    href: "/future-plans/#veytrix-sanctum",
    monogram: "VS",
  },
  {
    id: "crownvault-tcg",
    name: "CrownVault TCG",
    synopsis: "Collectibles, grading, and vendor commerce. One Piece and more.",
    researchObjective: "Plan a collectibles and vendor-commerce platform.",
    proposedStack: ["Unspecified"],
    phase: "In Planning",
    targetMilestone: "Vendor target: September 2027",
    dependencies: "Unspecified",
    realWorldApplication: "Collectibles commerce.",
    href: "/future-plans/#crownvault-tcg",
    monogram: "CV",
  },
  {
    id: "custom-smartphone",
    name: "Custom Smartphone",
    synopsis: "DekuWorks-engineered mobile device and OS research.",
    researchObjective: "Research a custom mobile device and operating system.",
    proposedStack: ["Unspecified"],
    phase: "Research",
    targetMilestone: "Unspecified",
    dependencies: "Unspecified",
    realWorldApplication: "Mobile hardware and OS research.",
    href: "/innovation/#custom-smartphone",
    monogram: "CS",
  },
  {
    id: "robotics-mechatronics",
    name: "Robotics & Mechatronics",
    synopsis: "Advanced STEM, electronics, and automation systems.",
    researchObjective: "Research robotics, electronics, and automation systems.",
    proposedStack: ["Unspecified"],
    phase: "Research",
    targetMilestone: "Unspecified",
    dependencies: "Unspecified",
    realWorldApplication: "STEM and automation research.",
    href: "/innovation/#robotics-mechatronics",
    monogram: "RM",
  },
  {
    id: "project-velocity",
    name: "Project Velocity",
    synopsis: "Experimental wearable engineering and performance systems.",
    researchObjective: "Explore wearable engineering concepts.",
    proposedStack: ["Unspecified"],
    phase: "Concept",
    targetMilestone: "Unspecified",
    dependencies: "Unspecified",
    realWorldApplication: "Wearable engineering research.",
    href: "/innovation/#project-velocity",
    monogram: "PV",
  },
  {
    id: "dekuworks-media",
    name: "DekuWorks Media",
    synopsis: "Gaming, tech, collectibles, and engineering content.",
    researchObjective: "Grow DekuWorks media around engineering and product work.",
    proposedStack: ["Unspecified"],
    phase: "Growth",
    targetMilestone: "Unspecified",
    dependencies: "Unspecified",
    realWorldApplication: "Engineering and product media.",
    href: "/future-plans/#dekuworks-media",
    monogram: "DM",
  },
  {
    id: "media-downloader-saas",
    name: "Media Downloader SaaS",
    synopsis: "URL-based media saver for supported platforms (OS).",
    researchObjective: "Explore a URL-based media saver for supported platforms.",
    proposedStack: ["Unspecified"],
    phase: "Concept",
    targetMilestone: "Unspecified",
    dependencies: "Unspecified",
    realWorldApplication: "Media utility software.",
    href: "/future-plans/#media-downloader-saas",
    monogram: "MD",
  },
];

export function getFuturePlanById(id: string): FuturePlan | undefined {
  return FUTURE_PLANS.find((plan) => plan.id === id);
}

export function getInnovationPlans(): FuturePlan[] {
  return FUTURE_PLANS.filter((plan) => plan.href.startsWith("/innovation/"));
}
