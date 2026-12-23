export type EducationRecord = {
  id: string;
  school: string;
  credential: string;
  period: string;
  status: "listed" | "in-progress";
  monogram: string;
};

/** Existing public education records only. Do not mark unfinished credentials as awarded. */
export const EDUCATION: EducationRecord[] = [
  {
    id: "wgu",
    school: "Western Governors University",
    credential: "B.S. Computer Science",
    period: "Expected 2026",
    status: "in-progress",
    monogram: "WGU",
  },
  {
    id: "full-sail",
    school: "Full Sail University",
    credential: "Application Development Fundamentals",
    period: "",
    status: "listed",
    monogram: "FS",
  },
  {
    id: "codecademy",
    school: "Codecademy",
    credential: "Front-End Engineer Certificate",
    period: "",
    status: "listed",
    monogram: "CC",
  },
];
