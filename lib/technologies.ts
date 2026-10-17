export const stats = [
  { icon: "Code2", value: "8+", label: "Years Coding" },
  { icon: "FolderKanban", value: "15+", label: "Projects Built" },
  { icon: "Rocket", value: "7", label: "Platforms Launched" },
  { icon: "Brain", value: "100%", label: "Passion & Drive" },
] as const;

export const techStack = [
  {
    title: "Frontend",
    items: [
      "CSS",
      "HTML",
      "JavaScript",
      "Next.js",
      "React",
      "Redux Toolkit",
      "Tailwind CSS",
      "TypeScript",
      "Vite",
    ],
  },
  {
    title: "Mobile",
    items: [
      "Dart",
      "Expo",
      "Flutter",
      "React Native",
      "Swift",
      "SwiftUI",
    ],
  },
  {
    title: "Backend",
    items: [
      "ASP.NET Core 8",
      "C#",
      "Django",
      "Express",
      "FastAPI",
      "Node.js",
      "PostgreSQL",
      "Python",
      "Rails",
      "REST APIs",
      "Ruby",
      "SQL",
      "Supabase",
    ],
  },
  {
    title: "Cloud & DevOps",
    items: [
      "AWS",
      "Azure",
      "CI/CD",
      "Docker",
      "EAS",
      "GitHub Actions",
      "Nginx",
    ],
  },
  {
    title: "AI & Product Tools",
    items: [
      "AI Agents",
      "Firebase",
      "LLM Apps",
      "OpenAI API",
      "Plaid",
      "Prompt Engineering",
      "RAG",
      "Stripe",
    ],
  },
] as const;

export type TechStackGroup = (typeof techStack)[number];
