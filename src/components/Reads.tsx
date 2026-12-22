"use client";

import { useMemo, useState } from "react";
import { ArrowUpRight, BookOpen } from "lucide-react";
import { readsData } from "@/data/portfolio";
import { cn } from "@/lib/utils";
import { Reveal } from "./Reveal";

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

  return (
    <section id="reads" className="scroll-mt-24 px-4 py-12 sm:px-6 md:py-24">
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
          <div className="bento-tile overflow-hidden">
            <div className="flex items-center justify-between border-b border-border px-6 py-4">
              <div className="flex items-center gap-2.5">
                <span className="inline-flex h-8 w-8 items-center justify-center rounded-[10px] border border-border bg-raised text-accent-text">
                  <BookOpen className="h-4 w-4" aria-hidden="true" />
                </span>
                <span className="text-sm font-semibold text-foreground">
                  Reading log
                </span>
              </div>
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
            </div>

            {filteredReads.length === 0 ? (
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
                {filteredReads.map((item) => (
                  <a
                    key={`${item.url}-${item.title}`}
                    href={item.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group flex flex-col justify-between gap-4 px-6 py-5 transition-colors hover:bg-raised/60 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-accent sm:flex-row sm:items-center"
                  >
                    <div className="min-w-0 space-y-1.5">
                      <div className="flex flex-wrap items-center gap-2">
                        {item.current ? (
                          <span className="inline-flex items-center gap-1.5 rounded-full border border-accent/40 bg-raised px-2.5 py-0.5 font-mono text-[11px] text-foreground">
                            <span
                              aria-hidden="true"
                              className="h-1.5 w-1.5 rounded-full bg-accent"
                            />
                            Current read
                          </span>
                        ) : null}
                        <span className="rounded-[6px] border border-border bg-raised px-2 py-0.5 font-mono text-[11px] text-accent-text">
                          {item.topic}
                        </span>
                        <span className="font-mono text-[11px] text-muted">
                          {item.source} · {item.author}
                        </span>
                        <span
                          aria-hidden="true"
                          className="font-mono text-[11px] text-muted"
                        >
                          ·
                        </span>
                        <span className="font-mono text-[11px] text-muted">
                          {item.dateRead}
                        </span>
                      </div>

                      <h3 className="text-base font-bold tracking-[-0.01em] text-foreground transition-colors group-hover:text-accent-text sm:text-lg">
                        {item.title}
                      </h3>

                      <p className="max-w-3xl text-sm leading-relaxed text-muted">
                        {item.takeaway}
                      </p>
                    </div>

                    <span className="inline-flex h-9 w-9 shrink-0 items-center justify-center self-start rounded-full border border-border bg-raised text-muted transition-colors group-hover:border-accent group-hover:bg-accent group-hover:text-accent-ink sm:self-center">
                      <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                    </span>
                  </a>
                ))}
              </div>
            )}
          </div>
        </Reveal>
      </div>
    </section>
  );
}
