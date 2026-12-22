import {
  Cloud,
  Code2,
  Database,
  Layout,
  Server,
  Sparkles,
  Wrench,
  type LucideIcon,
} from "lucide-react";
import { skillsData, type SkillIconKey } from "@/data/portfolio";
import { cn } from "@/lib/utils";
import { Reveal } from "./Reveal";

const ICON_MAP: Record<SkillIconKey, LucideIcon> = {
  languages: Code2,
  frontend: Layout,
  backend: Server,
  databases: Database,
  devops: Cloud,
  tools: Wrench,
  other: Sparkles,
};

export function Skills() {
  const totalTools = skillsData.reduce(
    (sum, category) => sum + category.skills.length,
    0
  );

  return (
    <section id="stack" className="scroll-mt-24 px-4 py-10 sm:px-6 md:py-16">
      <div className="mx-auto max-w-[1240px]">
        <Reveal>
          <div className="mb-5 flex flex-col justify-between gap-2 sm:mb-6 sm:flex-row sm:items-end">
            <h2 className="text-3xl font-bold tracking-[-0.03em] text-foreground sm:text-5xl lg:text-6xl">
              Tools I build with
            </h2>
            <p className="font-mono text-xs text-muted">
              {skillsData.length} categories · {totalTools} tools
            </p>
          </div>
        </Reveal>

        <Reveal delay={0.05}>
          <div className="grid grid-cols-1 gap-3 md:grid-cols-2 lg:grid-cols-12">
            {skillsData.map((tile) => {
              const Icon = (tile.icon && ICON_MAP[tile.icon]) || Code2;
              return (
                <div
                  key={tile.name}
                  className={cn(
                    "bento-tile flex flex-col p-5 transition-all duration-200 hover:-translate-y-0.5 hover:border-border-hover",
                    tile.dotted && "bento-dots",
                    tile.span ?? "lg:col-span-4"
                  )}
                >
                  <div className="flex items-center justify-between gap-3">
                    <div className="flex min-w-0 items-center gap-2.5">
                      <span className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-[10px] border border-border bg-raised text-accent-text">
                        <Icon className="h-4 w-4" aria-hidden="true" />
                      </span>
                      <h3 className="truncate text-base font-bold tracking-[-0.02em] text-foreground sm:text-lg">
                        {tile.name}
                      </h3>
                    </div>

                    <span className="shrink-0 rounded-[8px] border border-border bg-raised px-2 py-0.5 font-mono text-xs text-muted">
                      {tile.skills.length}
                    </span>
                  </div>

                  <div className="mt-4 flex flex-wrap gap-1.5">
                    {tile.skills.map((tag) => (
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
