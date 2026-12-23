export type RoadmapYear = {
  year: 2027 | 2028 | 2029 | 2030 | 2031 | 2032;
  title: string;
  summary: string;
  milestones: string[];
  projectIds: string[];
  status: "planned";
};

export const ROADMAP_YEARS: RoadmapYear[] = [
  {
    year: 2027,
    title: "Execution & Commercialization",
    summary: "Execution and commercialization targets.",
    milestones: [
      "NuitNet prototype target: 4 March 2027",
      "Roberta RJ kickoff target: 11 June 2027",
      "CrownVault vendor target: September 2027",
    ],
    projectIds: ["nuitnet", "roberta-rj", "crownvault-tcg"],
    status: "planned",
  },
  {
    year: 2028,
    title: "Engineering Expansion",
    summary: "Engineering expansion and education.",
    milestones: ["Engineering expansion and education"],
    projectIds: [],
    status: "planned",
  },
  {
    year: 2029,
    title: "Hardware Development",
    summary: "Hardware development and robotics research.",
    milestones: ["Hardware development and robotics research"],
    projectIds: ["custom-smartphone", "robotics-mechatronics"],
    status: "planned",
  },
  {
    year: 2030,
    title: "Systems Integration",
    summary: "Systems integration and intelligent automation.",
    milestones: ["Systems integration and intelligent automation"],
    projectIds: ["project-prometheus"],
    status: "planned",
  },
  {
    year: 2031,
    title: "Research & Scaling",
    summary: "Research, commercial expansion and scaling.",
    milestones: ["Research, commercial expansion and scaling"],
    projectIds: [],
    status: "planned",
  },
  {
    year: 2032,
    title: "DekuWorks LLC Full Ecosystem",
    summary: "Long-term multidisciplinary engineering ecosystem.",
    milestones: ["Long-term multidisciplinary engineering ecosystem"],
    projectIds: [],
    status: "planned",
  },
];
