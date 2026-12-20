"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import {
  ArrowLeft,
  ArrowUpRight,
  CheckCircle2,
  FileText,
  Layers,
} from "lucide-react";
import type { ProjectItem } from "@/data/portfolio";
import { cn } from "@/lib/utils";
import { ReadmeViewer } from "./ReadmeViewer";
import { GitHubIcon } from "./SocialIcons";

interface ProjectDetailViewProps {
  project: ProjectItem;
  relatedProjects: ProjectItem[];
}

export function ProjectDetailView({
  project,
  relatedProjects,
}: ProjectDetailViewProps) {
  const [activeTab, setActiveTab] = useState<"overview" | "readme">("overview");

  return (
    <div className="px-4 pb-16 pt-24 sm:px-6 md:pb-24 md:pt-28">
      <div className="mx-auto max-w-[1240px] space-y-3">
        {/* Top Back Navigation Row */}
        <div className="flex flex-wrap items-center justify-between gap-3 pb-2">
          <Link
            href="/#projects"
            className="inline-flex min-h-[42px] items-center gap-2 rounded-[12px] border border-border bg-surface px-4 py-2 text-sm font-medium text-foreground transition-colors hover:border-border-hover"
          >
            <ArrowLeft className="h-4 w-4" aria-hidden="true" />
            Back to projects
          </Link>

          <span className="rounded-[8px] border border-border bg-surface px-3 py-1.5 font-mono text-xs text-muted">
            /projects/{project.slug}
          </span>
        </div>

        {/* Row 1: Hero Bento (12 cols: 7 text + 5 image) */}
        <div className="bento-tile grid grid-cols-1 overflow-hidden lg:grid-cols-12">
          <div className="order-2 flex flex-col justify-between p-6 sm:p-10 lg:order-1 lg:col-span-7">
            <div>
              <div className="flex flex-wrap items-center gap-2">
                <span className="rounded-[8px] border border-border bg-raised px-2.5 py-1 font-mono text-xs text-accent-text">
                  {project.category}
                </span>
                {project.docUrl ? (
                  <span className="rounded-[8px] border border-border bg-raised px-2.5 py-1 font-mono text-xs text-muted">
                    README available
                  </span>
                ) : null}
              </div>

              <h1 className="mt-5 text-3xl font-bold leading-[1.06] tracking-[-0.03em] text-foreground sm:text-5xl">
                {project.title}
              </h1>

              <p className="mt-4 text-base leading-relaxed text-muted sm:text-lg">
                {project.description}
              </p>
            </div>

            <div className="mt-8 flex flex-wrap items-center gap-3">
              {project.demoUrl ? (
                <a
                  href={project.demoUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-[44px] flex-1 items-center justify-center gap-2 rounded-[12px] border border-btn-border bg-btn px-5 py-2.5 text-sm font-semibold text-btn-ink transition-colors hover:bg-btn-hover sm:flex-none"
                >
                  Live demo
                  <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                </a>
              ) : null}

              {project.githubUrl ? (
                <a
                  href={project.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-[44px] flex-1 items-center justify-center gap-2 rounded-[12px] border border-border bg-raised px-5 py-2.5 text-sm font-medium text-foreground transition-colors hover:border-border-hover sm:flex-none"
                >
                  <GitHubIcon className="h-4 w-4" />
                  Source code
                </a>
              ) : null}
            </div>
          </div>

          <div className="relative order-1 h-52 w-full overflow-hidden border-b border-border bg-raised sm:h-64 lg:order-2 lg:col-span-5 lg:h-full lg:min-h-[340px] lg:border-b-0 lg:border-l">
            <Image
              src={project.image}
              alt={project.title}
              fill
              priority
              sizes="(max-width: 1024px) 100vw, 520px"
              className="object-cover"
            />
          </div>
        </div>

        {/* Row 2: Snapshot Stat Tiles (4 x 3 cols) */}
        <div className="grid grid-cols-2 gap-3 lg:grid-cols-12">
          <div className="bento-tile p-5 sm:p-6 lg:col-span-3">
            <p className="font-mono text-xs text-muted">Category</p>
            <p className="mt-3 font-display text-2xl font-bold capitalize text-foreground sm:text-3xl">
              {project.category}
            </p>
          </div>
          <div className="bento-tile p-5 sm:p-6 lg:col-span-3">
            <p className="font-mono text-xs text-muted">Technologies</p>
            <p className="mt-3 font-display text-2xl font-bold text-accent-text sm:text-3xl">
              {project.tags.length}
            </p>
          </div>
          <div className="bento-tile p-5 sm:p-6 lg:col-span-3">
            <p className="font-mono text-xs text-muted">Key features</p>
            <p className="mt-3 font-display text-2xl font-bold text-foreground sm:text-3xl">
              {project.features.length}
            </p>
          </div>
          <div className="bento-tile p-5 sm:p-6 lg:col-span-3">
            <p className="font-mono text-xs text-muted">Documentation</p>
            <p className="mt-3 font-display text-2xl font-bold text-foreground sm:text-3xl">
              {project.docUrl ? "README" : "Overview"}
            </p>
          </div>
        </div>

        {/* Row 3: Overview / README Switcher */}
        <div className="bento-tile p-5 sm:p-8">
          <div className="mb-6 flex flex-wrap items-center justify-between gap-4 border-b border-border pb-5">
            <div>
              <h2 className="text-xl font-bold tracking-[-0.02em] text-foreground sm:text-2xl">
                Project breakdown
              </h2>
              <p className="mt-1 text-sm text-muted">
                Architecture highlights, implemented features, and repository documentation.
              </p>
            </div>

            <div
              role="tablist"
              aria-label="Project explanation tabs"
              className="inline-flex gap-1 rounded-[14px] border border-border bg-raised p-1"
            >
              <button
                type="button"
                role="tab"
                aria-selected={activeTab === "overview"}
                onClick={() => setActiveTab("overview")}
                className={cn(
                  "inline-flex min-h-[38px] items-center gap-2 rounded-[10px] px-4 py-1.5 text-xs font-semibold transition-colors",
                  activeTab === "overview"
                    ? "border border-btn-border bg-btn text-btn-ink"
                    : "text-muted hover:text-foreground"
                )}
              >
                <Layers className="h-3.5 w-3.5" aria-hidden="true" />
                Overview
              </button>

              <button
                type="button"
                role="tab"
                aria-selected={activeTab === "readme"}
                disabled={!project.docUrl}
                onClick={() => project.docUrl && setActiveTab("readme")}
                className={cn(
                  "inline-flex min-h-[38px] items-center gap-2 rounded-[10px] px-4 py-1.5 text-xs font-semibold transition-colors",
                  !project.docUrl
                    ? "cursor-not-allowed text-muted/40"
                    : activeTab === "readme"
                      ? "border border-btn-border bg-btn text-btn-ink"
                      : "text-muted hover:text-foreground"
                )}
              >
                <FileText className="h-3.5 w-3.5" aria-hidden="true" />
                README
              </button>
            </div>
          </div>

          <AnimatePresence mode="wait">
            {activeTab === "overview" ? (
              <motion.div
                key="overview"
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -6 }}
                transition={{ duration: 0.18 }}
                className="grid grid-cols-1 gap-6 lg:grid-cols-12"
              >
                <div className="space-y-4 lg:col-span-7">
                  <h3 className="font-mono text-xs text-muted">
                    Implemented features
                  </h3>
                  <ul className="grid gap-2.5 sm:grid-cols-2">
                    {project.features.map((feature) => (
                      <li
                        key={feature}
                        className="flex items-start gap-2.5 rounded-[12px] border border-border bg-raised p-4 text-sm leading-relaxed text-foreground"
                      >
                        <CheckCircle2
                          className="mt-0.5 h-4 w-4 shrink-0 text-accent-text"
                          aria-hidden="true"
                        />
                        <span>{feature}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="space-y-6 lg:col-span-5">
                  <div className="rounded-[16px] border border-border bg-raised p-5">
                    <h3 className="font-mono text-xs text-muted">
                      Technology stack
                    </h3>
                    <div className="mt-3 flex flex-wrap gap-1.5">
                      {project.tags.map((tag) => (
                        <span
                          key={tag}
                          className="rounded-[8px] border border-border bg-surface px-2.5 py-1 font-mono text-xs text-foreground"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>
                  </div>

                  <div className="rounded-[16px] border border-border bg-raised p-5">
                    <h3 className="font-mono text-xs text-muted">
                      Project links
                    </h3>
                    <div className="mt-3 flex flex-wrap gap-2.5">
                      {project.demoUrl ? (
                        <a
                          href={project.demoUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex min-h-[40px] items-center gap-1.5 rounded-[12px] border border-btn-border bg-btn px-4 py-2 text-xs font-semibold text-btn-ink transition-colors hover:bg-btn-hover"
                        >
                          Live demo
                          <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                        </a>
                      ) : null}

                      {project.githubUrl ? (
                        <a
                          href={project.githubUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex min-h-[40px] items-center gap-1.5 rounded-[12px] border border-border bg-surface px-4 py-2 text-xs font-medium text-foreground transition-colors hover:border-border-hover"
                        >
                          <GitHubIcon className="h-3.5 w-3.5" />
                          GitHub
                        </a>
                      ) : null}
                    </div>
                  </div>
                </div>
              </motion.div>
            ) : (
              <motion.div
                key="readme"
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -6 }}
                transition={{ duration: 0.18 }}
              >
                {project.docUrl ? <ReadmeViewer docUrl={project.docUrl} /> : null}
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        {/* Row 4: Related Projects (2 x 6 cols) */}
        {relatedProjects.length > 0 ? (
          <div className="pt-4">
            <h2 className="mb-4 text-2xl font-bold tracking-[-0.02em] text-foreground">
              More projects
            </h2>
            <div className="grid grid-cols-1 gap-3 md:grid-cols-2 lg:grid-cols-12">
              {relatedProjects.map((related) => (
                <Link
                  key={related.id}
                  href={`/projects/${related.slug}`}
                  className="bento-tile group flex flex-col overflow-hidden transition-all duration-200 hover:-translate-y-0.5 hover:border-border-hover lg:col-span-6"
                >
                  <div className="relative h-40 w-full overflow-hidden border-b border-border bg-raised">
                    <Image
                      src={related.image}
                      alt={related.title}
                      fill
                      sizes="(max-width: 768px) 100vw, 600px"
                      className="object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                    />
                  </div>
                  <div className="flex flex-1 items-start justify-between gap-4 p-6">
                    <div>
                      <span className="font-mono text-xs text-muted">
                        {related.category}
                      </span>
                      <h3 className="mt-1 text-xl font-bold tracking-[-0.02em] text-foreground">
                        {related.title}
                      </h3>
                      <p className="mt-2 line-clamp-2 text-sm text-muted">
                        {related.description}
                      </p>
                    </div>
                    <span className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-border bg-raised text-muted transition-colors group-hover:border-accent group-hover:bg-accent group-hover:text-accent-ink">
                      <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                    </span>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        ) : null}
      </div>
    </div>
  );
}
