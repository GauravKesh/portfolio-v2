import {
  Cloud,
  Code2,
  Database,
  Layout,
  Server,
  Sparkles,
  Wrench,
} from "lucide-react";
import { cn } from "@/lib/utils";
import { Reveal } from "./Reveal";

const STACK_TILES = [
  {
    name: "Languages",
    icon: Code2,
    span: "lg:col-span-6",
    dotted: true,
    tags: ["C++", "C", "JavaScript", "TypeScript", "Go", "Java", "Python", "R"],
  },
  {
    name: "Frontend",
    icon: Layout,
    span: "lg:col-span-6",
    dotted: false,
    tags: ["HTML5", "CSS3", "React", "Next.js", "Tailwind CSS"],
  },
  {
    name: "Backend",
    icon: Server,
    span: "lg:col-span-5",
    dotted: false,
    tags: ["Node.js", "Express.js", "Django", "Flask", "REST API", "GraphQL"],
  },
  {
    name: "Databases",
    icon: Database,
    span: "lg:col-span-4",
    dotted: false,
    tags: ["PostgreSQL", "MongoDB", "MySQL", "Redis"],
  },
  {
    name: "DevOps and Hosting",
    icon: Cloud,
    span: "lg:col-span-3",
    dotted: false,
    tags: ["Vercel", "Netlify", "GitHub Actions", "Docker"],
  },
  {
    name: "Tools",
    icon: Wrench,
    span: "lg:col-span-8",
    dotted: false,
    tags: [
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
    icon: Sparkles,
    span: "lg:col-span-4",
    dotted: false,
    tags: ["SEO", "Performance Optimization"],
  },
] as const;

export function Skills() {
  return (
    <section id="stack" className="scroll-mt-24 px-4 py-12 sm:px-6 md:py-24">
      <div className="mx-auto max-w-[1240px]">
        <Reveal>
          <div className="mb-6 flex flex-col justify-between gap-3 sm:mb-8 sm:flex-row sm:items-end">
            <h2 className="text-3xl font-bold tracking-[-0.03em] text-foreground sm:text-5xl lg:text-6xl">
              Tools I build with
            </h2>
            <p className="font-mono text-xs text-muted">
              7 categories · 39 tools
            </p>
          </div>
        </Reveal>

        <Reveal delay={0.05}>
          <div className="grid grid-cols-1 gap-3 md:grid-cols-2 lg:grid-cols-12">
            {STACK_TILES.map((tile) => {
              const Icon = tile.icon;
              return (
                <div
                  key={tile.name}
                  className={cn(
                    "bento-tile flex flex-col justify-between p-5 transition-all duration-200 hover:-translate-y-0.5 hover:border-border-hover sm:p-7",
                    tile.dotted && "bento-dots min-h-[160px] lg:min-h-[220px]",
                    tile.span
                  )}
                >
                  <div className="flex items-center justify-between gap-3">
                    <div className="flex items-center gap-3">
                      <span className="inline-flex h-9 w-9 items-center justify-center rounded-[10px] border border-border bg-raised text-accent-text">
                        <Icon className="h-4 w-4" aria-hidden="true" />
                      </span>
                      <h3 className="text-lg font-bold tracking-[-0.02em] text-foreground">
                        {tile.name}
                      </h3>
                    </div>

                    <span className="rounded-[8px] border border-border bg-raised px-2 py-0.5 font-mono text-xs text-muted">
                      {tile.tags.length}
                    </span>
                  </div>

                  <div className="mt-6 flex flex-wrap gap-1.5">
                    {tile.tags.map((tag) => (
                      <span
                        key={tag}
                        className="rounded-[8px] border border-border bg-raised px-2.5 py-1 font-mono text-xs text-foreground"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>
              );
            })}
          </div>
        </Reveal>
      </div>
    </section>
  );
}
