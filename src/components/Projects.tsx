"use client";

import { useMemo, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowUpRight, ChevronDown, ChevronUp } from "lucide-react";
import {
  projectCategories,
  projectsData,
  type ProjectCategory,
  type ProjectItem,
} from "@/data/portfolio";
import { cn } from "@/lib/utils";
import { Reveal } from "./Reveal";

const FILTER_TABS = projectCategories.filter(
  (cat) =>
    cat.value === "all" || projectsData.some((p) => p.category === cat.value)
);

const FEATURED_IDS = [
  "shortify-url-shortener",
  "project-102",
  "project-201",
  "project-0",
  "project-100",
  "project-1",
] as const;

const FEATURED_SET = new Set<string>(FEATURED_IDS);

export function Projects() {
  const [activeCategory, setActiveCategory] = useState<ProjectCategory | "all">(
    "all"
  );
  const [showMoreProjects, setShowMoreProjects] = useState(false);

  const byId = useMemo(
    () => new Map(projectsData.map((p) => [p.id, p])),
    []
  );

  const featuredProjects = useMemo(
    () =>
      FEATURED_IDS.map((id) => byId.get(id)).filter(
        (p): p is ProjectItem => Boolean(p)
      ),
    [byId]
  );

  const moreProjects = useMemo(
    () => projectsData.filter((p) => !FEATURED_SET.has(p.id)),
    []
  );

  const visibleProjects = useMemo(() => {
    if (activeCategory === "all") {
      return showMoreProjects
        ? [...featuredProjects, ...moreProjects]
        : featuredProjects;
    }
    return projectsData.filter((p) => p.category === activeCategory);
  }, [activeCategory, featuredProjects, moreProjects, showMoreProjects]);

  return (
    <section id="projects" className="scroll-mt-6 px-4 py-10 sm:px-6 md:py-16">
      <div className="mx-auto max-w-[1240px]">
        <Reveal>
          <div className="mb-5 flex flex-col justify-between gap-4 sm:mb-6 lg:flex-row lg:items-end">
            <h2 className="text-3xl font-bold leading-none tracking-[-0.03em] text-foreground sm:text-5xl lg:text-6xl">
              Selected work
            </h2>

            {/* Segmented Filter */}
            <div
              role="tablist"
              aria-label="Filter projects by category"
              className="flex flex-wrap gap-1 rounded-[14px] border border-border bg-surface p-1 sm:inline-flex"
            >
              {FILTER_TABS.map((tab) => {
                const isActive = activeCategory === tab.value;
                const count =
                  tab.value === "all"
                    ? projectsData.length
                    : projectsData.filter((p) => p.category === tab.value)
                        .length;
                return (
                  <button
                    key={tab.value}
                    type="button"
                    role="tab"
                    aria-selected={isActive}
                    onClick={() => setActiveCategory(tab.value)}
                    className={cn(
                      "inline-flex min-h-[34px] items-center gap-1.5 rounded-[10px] px-2.5 py-1 text-xs font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent sm:px-3",
                      isActive
                        ? "border border-btn-border bg-btn font-semibold text-btn-ink"
                        : "text-muted hover:text-foreground"
                    )}
                  >
                    <span>{tab.label}</span>
                    <span className="font-mono text-[11px] opacity-80">
                      {count}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>
        </Reveal>

        <motion.div
          layout
          className="group/projects grid grid-cols-1 gap-4 md:grid-cols-2"
        >
          <AnimatePresence mode="popLayout" initial={false}>
            {visibleProjects.map((project) => (
              <ProjectCard key={project.id} project={project} />
            ))}
          </AnimatePresence>
        </motion.div>

        {activeCategory === "all" ? (
          <Reveal delay={0.08}>
            <div className="mt-6 flex justify-center">
              {showMoreProjects ? (
                <button
                  type="button"
                  onClick={() => setShowMoreProjects(false)}
                  aria-expanded={true}
                  className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-[12px] border border-border bg-surface px-6 py-2.5 text-sm font-semibold text-foreground shadow-[inset_0_1px_0_0_var(--tile-highlight)] transition-colors hover:border-border-hover hover:bg-raised focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent"
                >
                  <span>Show less</span>
                  <ChevronUp className="h-4 w-4" aria-hidden="true" />
                </button>
              ) : (
                <button
                  type="button"
                  onClick={() => setShowMoreProjects(true)}
                  aria-expanded={false}
                  className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-[12px] border border-btn-border bg-btn px-6 py-2.5 text-sm font-semibold text-btn-ink transition-colors hover:bg-btn-hover focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent"
                >
                  <span>More projects ({moreProjects.length})</span>
                  <ChevronDown className="h-4 w-4" aria-hidden="true" />
                </button>
              )}
            </div>
          </Reveal>
        ) : null}
      </div>
    </section>
  );
}

function ProjectCard({ project }: { project: ProjectItem }) {
  return (
    <motion.article
      layout
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, scale: 0.98 }}
      transition={{ duration: 0.22 }}
      className="bento-tile group relative flex flex-col overflow-hidden rounded-[20px] p-3 transition-[opacity,transform,border-color] duration-200 hover:-translate-y-0.5 hover:border-border-hover [&:has(:focus-visible)]:opacity-100 md:group-hover/projects:[&:not(:hover)]:opacity-70"
    >
      <div className="relative aspect-[16/10] w-full overflow-hidden rounded-[12px] border border-border bg-raised">
        <Image
          src={project.image}
          alt={project.title}
          fill
          sizes="(max-width: 768px) 100vw, 600px"
          className="object-cover transition-transform duration-500 group-hover:scale-[1.03]"
        />
      </div>

      <div className="flex flex-1 flex-col justify-between px-1.5 pb-1.5 pt-3.5 sm:px-2 sm:pb-2 sm:pt-4">
        <div>
          <div className="flex items-start justify-between gap-3">
            <Link
              href={`/projects/${project.slug}`}
              className="text-lg font-semibold tracking-[-0.02em] text-foreground transition-colors after:absolute after:inset-0 after:rounded-[20px] group-hover:text-accent-text focus-visible:outline-none focus-visible:after:ring-2 focus-visible:after:ring-accent sm:text-xl"
            >
              {project.title}
            </Link>
            <ArrowUpRight
              className="mt-1 h-4 w-4 shrink-0 text-muted transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-foreground"
              aria-hidden="true"
            />
          </div>

          <p className="mt-1.5 line-clamp-2 text-sm leading-relaxed text-muted">
            {project.description}
          </p>
        </div>

        <div className="mt-3.5 flex flex-wrap gap-1.5">
          {project.tags.slice(0, 8).map((tag) => (
            <span
              key={tag}
              className="rounded-[8px] border border-border bg-raised px-2.5 py-0.5 text-xs font-medium text-muted transition-colors group-hover:text-foreground"
            >
              {tag}
            </span>
          ))}
        </div>
      </div>
    </motion.article>
  );
}
