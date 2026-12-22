import type { SkillCategory } from "./types";

export const skillsData: SkillCategory[] = [
  {
    name: "Languages",
    icon: "languages",
    span: "lg:col-span-6",
    dotted: true,
    skills: ["C++", "C", "JavaScript", "TypeScript", "Go", "Java", "Python", "R"],
  },
  {
    name: "Frontend",
    icon: "frontend",
    span: "lg:col-span-6",
    dotted: false,
    skills: ["HTML5", "CSS3", "React", "Next.js", "Tailwind CSS"],
  },
  {
    name: "Backend",
    icon: "backend",
    span: "lg:col-span-4",
    dotted: false,
    skills: ["Node.js", "Express.js", "Django", "Flask", "REST API", "GraphQL"],
  },
  {
    name: "Databases",
    icon: "databases",
    span: "lg:col-span-4",
    dotted: false,
    skills: ["PostgreSQL", "MongoDB", "MySQL", "Redis"],
  },
  {
    name: "DevOps and Hosting",
    icon: "devops",
    span: "lg:col-span-4",
    dotted: false,
    skills: ["Vercel", "Netlify", "GitHub Actions", "Docker"],
  },
  {
    name: "Tools",
    icon: "tools",
    span: "lg:col-span-8",
    dotted: false,
    skills: [
      "Git",
      "GitHub",
      "Figma",
      "Vite",
      "Postman",
      "Pandas",
      "NumPy",
      "CLion",
      "IntelliJ IDEA",
      "PyCharm",
    ],
  },
  {
    name: "Other",
    icon: "other",
    span: "lg:col-span-4",
    dotted: false,
    skills: ["SEO", "Performance Optimization"],
  },
];
