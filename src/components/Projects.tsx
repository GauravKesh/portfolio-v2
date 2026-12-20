"use client";

import { useEffect, useMemo, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowUpRight, ChevronDown, ChevronUp, X } from "lucide-react";
import {
  projectsData,
  type ProjectCategory,
  type ProjectItem,
} from "@/data/portfolio";
import { cn } from "@/lib/utils";
import { Reveal } from "./Reveal";

const FILTER_TABS: { value: ProjectCategory | "all"; label: string }[] = [
  { value: "all", label: "All" },
  { value: "fullstack", label: "Fullstack" },
  { value: "systems", label: "Systems" },
  { value: "infra", label: "Infra" },
  { value: "ai", label: "AI" },
  { value: "frontend", label: "Frontend" },
];

const SHORTIFY_ID = "shortify-url-shortener";
const ROW_2_IDS = ["project-102", "project-201"] as const;
const ROW_3_IDS = ["project-0", "project-100", "project-1"] as const;
const FEATURED_ALL_SET = new Set<string>([
  SHORTIFY_ID,
  ...ROW_2_IDS,
  ...ROW_3_IDS,
]);

export function Projects() {
  const [activeCategory, setActiveCategory] = useState<ProjectCategory | "all">(
    "all"
  );
  const [showMoreProjects, setShowMoreProjects] = useState(false);
  const [selectedProject, setSelectedProject] = useState<ProjectItem | null>(
    null
  );

  const byId = useMemo(
    () => new Map(projectsData.map((p) => [p.id, p])),
    []
  );

  const filteredProjects = useMemo(() => {
    if (activeCategory === "all") return projectsData;
    return projectsData.filter((p) => p.category === activeCategory);
  }, [activeCategory]);

  const shortify = byId.get(SHORTIFY_ID);
  const row2 = ROW_2_IDS.map((id) => byId.get(id)).filter(
    (p): p is ProjectItem => Boolean(p)
  );
  const row3 = ROW_3_IDS.map((id) => byId.get(id)).filter(
    (p): p is ProjectItem => Boolean(p)
  );
  const moreProjects = projectsData.filter(
    (p) => !FEATURED_ALL_SET.has(p.id)
  );

  useEffect(() => {
    if (!selectedProject) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setSelectedProject(null);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [selectedProject]);

  return (
    <section id="projects" className="scroll-mt-24 px-4 py-12 sm:px-6 md:py-24">
      <div className="mx-auto max-w-[1240px]">
        <Reveal>
          <div className="mb-6 flex flex-col justify-between gap-5 sm:mb-8 lg:flex-row lg:items-end">
            <h2 className="text-[2.75rem] font-bold leading-none tracking-[-0.03em] text-foreground sm:text-6xl lg:text-[5rem]">
              Selected work
            </h2>

            {/* Segmented Filter */}
            <div
              role="tablist"
              aria-label="Filter projects by category"
              className="flex flex-wrap gap-1 rounded-[16px] border border-border bg-surface p-1.5 sm:inline-flex"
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
                      "inline-flex min-h-[40px] items-center gap-1.5 rounded-[12px] px-3 py-1.5 text-xs font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent sm:px-3.5",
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

        {activeCategory === "all" ? (
          <div className="space-y-3">
            {/* Row 1: Huge Featured Tile (12 cols) - Shortify */}
            {shortify ? (
              <Reveal>
                <article className="bento-tile group grid grid-cols-1 overflow-hidden transition-all duration-200 hover:-translate-y-0.5 hover:border-border-hover lg:grid-cols-12">
                  <div className="order-2 flex flex-col justify-between p-6 sm:p-10 lg:order-1 lg:col-span-7">
                    <div>
                      <span className="inline-flex rounded-[8px] border border-border bg-raised px-2.5 py-1 font-mono text-xs text-muted">
                        Fullstack · Infra
                      </span>
                      <h3 className="mt-4 text-2xl font-bold tracking-[-0.03em] text-foreground sm:mt-5 sm:text-4xl">
                        {shortify.title}
                      </h3>
                      <p className="mt-2.5 text-sm leading-relaxed text-muted sm:mt-3 sm:text-base">
                        Multi-tenant workspaces, RBAC and deep click analytics
                        with Redis caching.
                      </p>
                      <div className="mt-4 flex flex-wrap gap-1.5 sm:mt-5">
                        {["Next.js 16", "React 19", "Node.js", "TypeScript"].map(
                          (tag) => (
                            <span
                              key={tag}
                              className="rounded-[8px] border border-border bg-raised px-2.5 py-1 font-mono text-xs text-foreground"
                            >
                              {tag}
                            </span>
                          )
                        )}
                      </div>
                    </div>

                    <div className="mt-6 flex flex-wrap items-center gap-2.5 sm:mt-8">
                      {shortify.demoUrl ? (
                        <a
                          href={shortify.demoUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex min-h-[44px] flex-1 items-center justify-center gap-1.5 rounded-[12px] border border-btn-border bg-btn px-4 py-2 text-sm font-semibold text-btn-ink transition-colors hover:bg-btn-hover sm:flex-none"
                        >
                          Live demo
                          <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                        </a>
                      ) : null}
                      <Link
                        href={`/projects/${shortify.slug}`}
                        className="inline-flex min-h-[44px] flex-1 items-center justify-center gap-1.5 rounded-[12px] border border-border bg-raised px-4 py-2 text-sm font-medium text-foreground transition-colors hover:border-border-hover sm:flex-none"
                      >
                        Full view
                        <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                      </Link>
                      <button
                        type="button"
                        onClick={() => setSelectedProject(shortify)}
                        className="inline-flex min-h-[44px] items-center justify-center rounded-[12px] border border-border bg-surface px-4 py-2 text-sm font-medium text-muted transition-colors hover:border-border-hover hover:text-foreground"
                      >
                        Quick view
                      </button>
                    </div>
                  </div>

                  <Link
                    href={`/projects/${shortify.slug}`}
                    aria-label={`Open full explanation for ${shortify.title}`}
                    className="relative order-1 h-44 w-full overflow-hidden border-b border-border bg-raised sm:h-52 lg:order-2 lg:col-span-5 lg:h-full lg:min-h-[280px] lg:border-b-0 lg:border-l"
                  >
                    <Image
                      src={shortify.image}
                      alt={shortify.title}
                      fill
                      sizes="(max-width: 1024px) 100vw, 600px"
                      className="object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                    />
                  </Link>
                </article>
              </Reveal>
            ) : null}

            {/* Row 2: Two Large Tiles (6 cols each) - Devmate & E-Patrol */}
            <Reveal delay={0.05}>
              <div className="grid grid-cols-1 gap-3 lg:grid-cols-12">
                {row2.map((project) => (
                  <article
                    key={project.id}
                    className="bento-tile group flex flex-col overflow-hidden transition-all duration-200 hover:-translate-y-0.5 hover:border-border-hover lg:col-span-6"
                  >
                    <Link
                      href={`/projects/${project.slug}`}
                      aria-label={`Open full explanation for ${project.title}`}
                      className="relative h-44 w-full overflow-hidden border-b border-border bg-raised sm:h-52"
                    >
                      <Image
                        src={project.image}
                        alt={project.title}
                        fill
                        sizes="(max-width: 1024px) 100vw, 600px"
                        className="object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                      />
                    </Link>

                    <div className="flex flex-1 flex-col justify-between p-6 sm:p-8">
                      <div>
                        <div className="flex items-start justify-between gap-4">
                          <div>
                            <span className="font-mono text-xs text-muted">
                              {project.category}
                            </span>
                            <Link
                              href={`/projects/${project.slug}`}
                              className="mt-1 block text-2xl font-bold tracking-[-0.02em] text-foreground transition-colors hover:text-accent-text"
                            >
                              {project.title}
                            </Link>
                          </div>
                          <Link
                            href={`/projects/${project.slug}`}
                            aria-label={`Open full explanation for ${project.title}`}
                            className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-border bg-raised text-muted transition-colors group-hover:border-accent group-hover:bg-accent group-hover:text-accent-ink"
                          >
                            <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                          </Link>
                        </div>

                        <p className="mt-3 text-sm leading-relaxed text-muted sm:text-base">
                          {project.description}
                        </p>
                      </div>

                      <div className="mt-6 flex flex-wrap items-center justify-between gap-3">
                        <div className="flex flex-wrap gap-1.5">
                          {project.tags.slice(0, 4).map((tag) => (
                            <span
                              key={tag}
                              className="rounded-[8px] border border-border bg-raised px-2.5 py-1 font-mono text-xs text-foreground"
                            >
                              {tag}
                            </span>
                          ))}
                        </div>

                        <div className="flex flex-wrap items-center gap-2">
                          {project.demoUrl ? (
                            <a
                              href={project.demoUrl}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="inline-flex min-h-[38px] items-center gap-1 rounded-[12px] border border-btn-border bg-btn px-3.5 py-1.5 text-xs font-semibold text-btn-ink transition-colors hover:bg-btn-hover"
                            >
                              Live
                              <ArrowUpRight
                                className="h-3.5 w-3.5"
                                aria-hidden="true"
                              />
                            </a>
                          ) : null}
                          {project.githubUrl ? (
                            <a
                              href={project.githubUrl}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="inline-flex min-h-[38px] items-center rounded-[12px] border border-border bg-raised px-3.5 py-1.5 text-xs font-medium text-foreground hover:border-border-hover"
                            >
                              GitHub
                            </a>
                          ) : null}
                          <button
                            type="button"
                            onClick={() => setSelectedProject(project)}
                            className="inline-flex min-h-[38px] items-center rounded-[12px] border border-border bg-surface px-3.5 py-1.5 text-xs font-medium text-muted transition-colors hover:border-border-hover hover:text-foreground"
                          >
                            Quick view
                          </button>
                        </div>
                      </div>
                    </div>
                  </article>
                ))}
              </div>
            </Reveal>

            {/* Row 3: Three Medium Tiles (4 cols each) */}
            <Reveal delay={0.08}>
              <div className="grid grid-cols-1 gap-3 md:grid-cols-3 lg:grid-cols-12">
                {row3.map((project) => (
                  <article
                    key={project.id}
                    className="bento-tile group flex flex-col overflow-hidden transition-all duration-200 hover:-translate-y-0.5 hover:border-border-hover lg:col-span-4"
                  >
                    <Link
                      href={`/projects/${project.slug}`}
                      aria-label={`Open full explanation for ${project.title}`}
                      className="relative h-36 w-full overflow-hidden border-b border-border bg-raised sm:h-40"
                    >
                      <Image
                        src={project.image}
                        alt={project.title}
                        fill
                        sizes="(max-width: 768px) 100vw, 400px"
                        className="object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                      />
                    </Link>

                    <div className="flex flex-1 flex-col justify-between p-6">
                      <div>
                        <div className="flex items-start justify-between gap-3">
                          <div>
                            <span className="font-mono text-xs text-muted">
                              {project.category}
                            </span>
                            <Link
                              href={`/projects/${project.slug}`}
                              className="mt-1 block text-xl font-bold tracking-[-0.02em] text-foreground transition-colors hover:text-accent-text"
                            >
                              {project.title}
                            </Link>
                          </div>
                          <Link
                            href={`/projects/${project.slug}`}
                            aria-label={`Open full explanation for ${project.title}`}
                            className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-border bg-raised text-muted transition-colors group-hover:border-accent group-hover:bg-accent group-hover:text-accent-ink"
                          >
                            <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                          </Link>
                        </div>

                        <p className="mt-2.5 text-sm leading-relaxed text-muted">
                          {project.description}
                        </p>
                      </div>

                      <div className="mt-5 flex flex-wrap items-center justify-between gap-2">
                        <div className="flex flex-wrap gap-1.5">
                          {project.tags.slice(0, 3).map((tag) => (
                            <span
                              key={tag}
                              className="rounded-[8px] border border-border bg-raised px-2 py-0.5 font-mono text-xs text-foreground"
                            >
                              {tag}
                            </span>
                          ))}
                        </div>

                        <button
                          type="button"
                          onClick={() => setSelectedProject(project)}
                          className="font-mono text-xs text-muted transition-colors hover:text-foreground"
                        >
                          Quick view
                        </button>
                      </div>
                    </div>
                  </article>
                ))}
              </div>
            </Reveal>

            {/* Row 4: More projects toggle tile / expanded bento grid */}
            <AnimatePresence initial={false}>
              {showMoreProjects ? (
                <motion.div
                  key="more-projects-grid"
                  initial={{ opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: 8 }}
                  transition={{ duration: 0.24 }}
                  className="grid grid-cols-1 gap-3 md:grid-cols-2 lg:grid-cols-12"
                >
                  {moreProjects.map((project) => (
                    <ProjectCard
                      key={project.id}
                      project={project}
                      onSelect={setSelectedProject}
                    />
                  ))}
                </motion.div>
              ) : null}
            </AnimatePresence>

            <Reveal delay={0.1}>
              <div className="bento-tile flex flex-col justify-between gap-4 p-5 sm:flex-row sm:items-center sm:p-7">
                <div>
                  <h3 className="text-xl font-bold tracking-[-0.02em] text-foreground">
                    More projects
                  </h3>
                  <p className="mt-1 text-sm text-muted">
                    {showMoreProjects
                      ? `Showing all ${moreProjects.length} additional projects.`
                      : `${moreProjects.length} more builds across systems, infra, fullstack and frontend.`}
                  </p>
                </div>

                <button
                  type="button"
                  onClick={() => setShowMoreProjects((prev) => !prev)}
                  aria-expanded={showMoreProjects}
                  className={cn(
                    "inline-flex min-h-[44px] w-full shrink-0 items-center justify-center gap-2 rounded-[12px] px-5 py-2.5 text-sm font-semibold transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent sm:w-auto",
                    showMoreProjects
                      ? "border border-border bg-raised text-foreground hover:border-border-hover"
                      : "border border-btn-border bg-btn text-btn-ink hover:bg-btn-hover"
                  )}
                >
                  <span>
                    {showMoreProjects
                      ? "Show less"
                      : `More projects (${moreProjects.length})`}
                  </span>
                  {showMoreProjects ? (
                    <ChevronUp className="h-4 w-4" aria-hidden="true" />
                  ) : (
                    <ChevronDown className="h-4 w-4" aria-hidden="true" />
                  )}
                </button>
              </div>
            </Reveal>
          </div>
        ) : (
          /* Filtered Bento Grid */
          <motion.div
            layout
            className="grid grid-cols-1 gap-3 md:grid-cols-2 lg:grid-cols-12"
          >
            <AnimatePresence mode="popLayout">
              {filteredProjects.map((project) => (
                <ProjectCard
                  key={project.id}
                  project={project}
                  onSelect={setSelectedProject}
                />
              ))}
            </AnimatePresence>
          </motion.div>
        )}
      </div>

      {/* Project Details Modal (bottom-sheet on mobile, centered dialog on desktop) */}
      <AnimatePresence>
        {selectedProject ? (
          <div
            role="dialog"
            aria-modal="true"
            aria-labelledby="bento-project-title"
            className="fixed inset-0 z-50 flex items-end justify-center p-0 sm:items-center sm:p-6"
          >
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setSelectedProject(null)}
              className="fixed inset-0 bg-black/75"
            />

            <motion.div
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 24 }}
              transition={{ duration: 0.22 }}
              className="relative z-10 max-h-[88vh] w-full max-w-2xl overflow-y-auto rounded-t-[24px] border border-border bg-surface p-5 shadow-[inset_0_1px_0_0_rgba(255,255,255,0.05)] sm:rounded-[24px] sm:p-8"
            >
              <div className="flex items-start justify-between gap-4">
                <div>
                  <span className="rounded-[8px] border border-border bg-raised px-2.5 py-1 font-mono text-xs text-accent-text">
                    {selectedProject.category}
                  </span>
                  <h3
                    id="bento-project-title"
                    className="mt-3 text-2xl font-bold tracking-[-0.02em] text-foreground sm:text-3xl"
                  >
                    {selectedProject.title}
                  </h3>
                </div>

                <button
                  type="button"
                  onClick={() => setSelectedProject(null)}
                  aria-label="Close project details"
                  className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-border bg-raised text-muted transition-colors hover:border-accent hover:text-foreground"
                >
                  <X className="h-4 w-4" aria-hidden="true" />
                </button>
              </div>

              <div className="relative mt-5 h-44 w-full overflow-hidden rounded-[16px] border border-border bg-raised sm:h-56">
                <Image
                  src={selectedProject.image}
                  alt={selectedProject.title}
                  fill
                  sizes="(max-width: 768px) 100vw, 640px"
                  className="object-cover"
                />
              </div>

              <p className="mt-5 text-sm leading-relaxed text-muted sm:text-base">
                {selectedProject.description}
              </p>

              <div className="mt-6">
                <p className="font-mono text-xs text-muted">Key features</p>
                <ul className="mt-2.5 grid gap-2 sm:grid-cols-2">
                  {selectedProject.features.map((feature) => (
                    <li
                      key={feature}
                      className="rounded-[12px] border border-border bg-raised p-3 text-xs leading-relaxed text-foreground sm:text-sm"
                    >
                      {feature}
                    </li>
                  ))}
                </ul>
              </div>

              <div className="mt-6">
                <p className="font-mono text-xs text-muted">Tech stack</p>
                <div className="mt-2.5 flex flex-wrap gap-1.5">
                  {selectedProject.tags.map((tag) => (
                    <span
                      key={tag}
                      className="rounded-[8px] border border-border bg-raised px-2.5 py-1 font-mono text-xs text-foreground"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </div>

              <div className="mt-7 flex flex-wrap gap-3 border-t border-border pt-5">
                <Link
                  href={`/projects/${selectedProject.slug}`}
                  className="inline-flex min-h-[44px] items-center gap-1.5 rounded-[12px] border border-btn-border bg-btn px-5 py-2.5 text-sm font-semibold text-btn-ink transition-colors hover:bg-btn-hover"
                >
                  Full view
                  <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                </Link>

                {selectedProject.demoUrl ? (
                  <a
                    href={selectedProject.demoUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex min-h-[44px] items-center gap-1.5 rounded-[12px] border border-border bg-raised px-5 py-2.5 text-sm font-medium text-foreground transition-colors hover:border-border-hover"
                  >
                    Live demo
                    <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                  </a>
                ) : null}

                {selectedProject.githubUrl ? (
                  <a
                    href={selectedProject.githubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex min-h-[44px] items-center gap-1.5 rounded-[12px] border border-border bg-raised px-5 py-2.5 text-sm font-medium text-foreground hover:border-border-hover"
                  >
                    GitHub
                    <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                  </a>
                ) : null}
              </div>
            </motion.div>
          </div>
        ) : null}
      </AnimatePresence>
    </section>
  );
}

function ProjectCard({
  project,
  onSelect,
}: {
  project: ProjectItem;
  onSelect: (project: ProjectItem) => void;
}) {
  return (
    <motion.article
      layout
      initial={{ opacity: 0, scale: 0.97 }}
      animate={{ opacity: 1, scale: 1 }}
      exit={{ opacity: 0, scale: 0.97 }}
      transition={{ duration: 0.22 }}
      className="bento-tile group flex flex-col overflow-hidden transition-all duration-200 hover:-translate-y-0.5 hover:border-[#3A3A42] lg:col-span-4"
    >
      <Link
        href={`/projects/${project.slug}`}
        aria-label={`Open full explanation for ${project.title}`}
        className="relative h-36 w-full overflow-hidden border-b border-border bg-raised sm:h-40"
      >
        <Image
          src={project.image}
          alt={project.title}
          fill
          sizes="(max-width: 768px) 100vw, 400px"
          className="object-cover transition-transform duration-500 group-hover:scale-[1.03]"
        />
      </Link>

      <div className="flex flex-1 flex-col justify-between p-6">
        <div>
          <div className="flex items-start justify-between gap-3">
            <div>
              <span className="font-mono text-xs text-muted">
                {project.category}
              </span>
              <Link
                href={`/projects/${project.slug}`}
                className="mt-1 block text-xl font-bold tracking-[-0.02em] text-foreground transition-colors hover:text-accent-text"
              >
                {project.title}
              </Link>
            </div>
            <Link
              href={`/projects/${project.slug}`}
              aria-label={`Open full explanation for ${project.title}`}
              className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-border bg-raised text-muted transition-colors group-hover:border-accent group-hover:bg-accent group-hover:text-accent-ink"
            >
              <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>
          <p className="mt-2.5 line-clamp-3 text-sm leading-relaxed text-muted">
            {project.description}
          </p>
        </div>

        <div className="mt-5 flex flex-wrap items-center justify-between gap-2">
          <div className="flex flex-wrap gap-1.5">
            {project.tags.slice(0, 3).map((tag) => (
              <span
                key={tag}
                className="rounded-[8px] border border-border bg-raised px-2 py-0.5 font-mono text-xs text-foreground"
              >
                {tag}
              </span>
            ))}
          </div>

          <button
            type="button"
            onClick={() => onSelect(project)}
            className="font-mono text-xs text-muted transition-colors hover:text-foreground"
          >
            Quick view
          </button>
        </div>
      </div>
    </motion.article>
  );
}
