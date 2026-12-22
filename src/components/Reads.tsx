"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { ArrowUpRight, BookOpen } from "lucide-react";
import { readsData } from "@/data/portfolio";
import { cn } from "@/lib/utils";
import { ReadEntryRow } from "./ReadEntryRow";
import { Reveal } from "./Reveal";

const PREVIEW_LIMIT = 4;

export function Reads() {
  const [selectedTopic, setSelectedTopic] = useState<string>("All");

  const topics = useMemo(() => {
    const unique = Array.from(new Set(readsData.map((item) => item.topic)));
    return ["All", ...unique];
  }, []);

  const filteredReads = useMemo(() => {
    if (selectedTopic === "All") return readsData;
    return readsData.filter((item) => item.topic === selectedTopic);
  }, [selectedTopic]);

  const visibleReads = useMemo(
    () => filteredReads.slice(0, PREVIEW_LIMIT),
    [filteredReads]
  );

  const remainingCount = Math.max(0, filteredReads.length - PREVIEW_LIMIT);

  return (
    <section id="reads" className="scroll-mt-6 px-4 py-10 sm:px-6 md:py-16">
      <div className="mx-auto max-w-[1240px] space-y-6">
        <Reveal>
          <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <h2 className="text-3xl font-bold tracking-[-0.03em] text-foreground sm:text-5xl lg:text-6xl">
                Recent reads
              </h2>
              <p className="mt-2 max-w-xl text-sm text-muted sm:text-base">
                Articles, engineering docs, and technical deep dives worth
                revisiting.
              </p>
            </div>

            {topics.length > 2 ? (
              <div
                role="tablist"
                aria-label="Filter reads by topic"
                className="flex flex-wrap items-center gap-1.5 rounded-[14px] border border-border bg-surface p-1.5"
              >
                {topics.map((topic) => {
                  const isActive = selectedTopic === topic;
                  return (
                    <button
                      key={topic}
                      type="button"
                      role="tab"
                      aria-selected={isActive}
                      onClick={() => setSelectedTopic(topic)}
                      className={cn(
                        "min-h-[34px] rounded-[10px] px-3 py-1 font-mono text-xs transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent",
                        isActive
                          ? "bg-accent font-semibold text-accent-ink"
                          : "text-muted hover:text-foreground"
                      )}
                    >
                      {topic}
                    </button>
                  );
                })}
              </div>
            ) : null}
          </div>
        </Reveal>

        <Reveal delay={0.06}>
          <div className="bento-tile">
            <div className="flex flex-wrap items-center justify-between gap-3 rounded-t-[23px] border-b border-border px-6 py-4">
              <div className="flex items-center gap-2.5">
                <span className="inline-flex h-8 w-8 items-center justify-center rounded-[10px] border border-border bg-raised text-accent-text">
                  <BookOpen className="h-4 w-4" aria-hidden="true" />
                </span>
                <span className="text-sm font-semibold text-foreground">
                  Reading log
                </span>
              </div>

              <div className="flex items-center gap-2.5">
                {readsData.length === 0 ? (
                  <span className="inline-flex items-center gap-1.5 rounded-full border border-border bg-raised px-3 py-1 font-mono text-[11px] text-foreground">
                    <span
                      aria-hidden="true"
                      className="h-1.5 w-1.5 rounded-full bg-accent"
                    />
                    Coming soon
                  </span>
                ) : (
                  <span className="font-mono text-xs text-muted">
                    {filteredReads.length}{" "}
                    {filteredReads.length === 1 ? "article" : "articles"}
                  </span>
                )}

                <Link
                  href="/blogs"
                  className="inline-flex min-h-[32px] items-center gap-1 rounded-[10px] border border-border bg-raised px-3 py-1 font-mono text-xs text-foreground transition-colors hover:border-border-hover hover:text-accent-text focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent"
                >
                  <span>All blogs</span>
                  <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                </Link>
              </div>
            </div>

            {visibleReads.length === 0 ? (
              <div className="bento-dots flex flex-col items-start justify-between gap-3 px-6 py-10 sm:flex-row sm:items-center">
                <div>
                  <p className="text-base font-semibold text-foreground">
                    Coming soon
                  </p>
                  <p className="mt-1 text-sm text-muted">
                    Curating engineering articles, papers, and technical notes
                    I&apos;ve read.
                  </p>
                </div>
                <span className="rounded-[8px] border border-border bg-raised px-3 py-1.5 font-mono text-[11px] text-muted">
                  In progress
                </span>
              </div>
            ) : (
              <div className="divide-y divide-border">
                {visibleReads.map((item) => (
                  <ReadEntryRow
                    key={`${item.url}-${item.title}`}
                    item={item}
                  />
                ))}
              </div>
            )}

            {remainingCount > 0 ? (
              <div className="flex justify-center border-t border-border px-6 py-4">
                <Link
                  href="/blogs"
                  className="inline-flex min-h-[40px] items-center gap-1.5 rounded-[12px] border border-btn-border bg-btn px-5 py-2 text-xs font-semibold text-btn-ink transition-colors hover:bg-btn-hover focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent sm:text-sm"
                >
                  <span>View all blogs ({remainingCount} more)</span>
                  <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                </Link>
              </div>
            ) : null}
          </div>
        </Reveal>
      </div>
    </section>
  );
}
