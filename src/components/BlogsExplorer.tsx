"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { ArrowLeft, Search, X } from "lucide-react";
import { readsData } from "@/data/portfolio";
import { cn } from "@/lib/utils";
import { ReadEntryRow } from "./ReadEntryRow";

export function BlogsExplorer() {
  const [selectedTopic, setSelectedTopic] = useState<string>("All");
  const [query, setQuery] = useState("");

  const topics = useMemo(() => {
    const unique = Array.from(new Set(readsData.map((item) => item.topic)));
    return ["All", ...unique];
  }, []);

  const filteredReads = useMemo(() => {
    const normalized = query.trim().toLowerCase();
    return readsData.filter((item) => {
      const matchesTopic =
        selectedTopic === "All" || item.topic === selectedTopic;
      if (!matchesTopic) return false;
      if (!normalized) return true;
      return (
        item.title.toLowerCase().includes(normalized) ||
        item.author.toLowerCase().includes(normalized) ||
        item.source.toLowerCase().includes(normalized) ||
        item.topic.toLowerCase().includes(normalized) ||
        item.takeaway.toLowerCase().includes(normalized)
      );
    });
  }, [query, selectedTopic]);

  const hasFilters = selectedTopic !== "All" || query.trim().length > 0;

  return (
    <section className="px-4 pb-16 pt-24 sm:px-6 md:pb-24 md:pt-28">
      <div className="mx-auto max-w-[1240px] space-y-3">
        {/* Top Navigation Row */}
        <div className="flex flex-wrap items-center justify-between gap-3 pb-2">
          <Link
            href="/#reads"
            className="inline-flex min-h-[42px] items-center gap-2 rounded-[12px] border border-border bg-surface px-4 py-2 text-sm font-medium text-foreground transition-colors hover:border-border-hover focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent"
          >
            <ArrowLeft className="h-4 w-4" aria-hidden="true" />
            Back to reads
          </Link>

          <span className="rounded-[8px] border border-border bg-surface px-3 py-1.5 font-mono text-xs text-muted">
            /blogs
          </span>
        </div>

        {/* Hero & Filter Bento Tile */}
        <div className="bento-tile p-5 sm:p-6">
          <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
            <div className="min-w-0">
              <h1 className="text-2xl font-bold leading-tight tracking-[-0.03em] text-foreground sm:text-4xl">
                Blogs &amp; Reads
              </h1>
              <p className="mt-1 text-sm text-muted">
                Articles, threads, and technical notes worth revisiting.
              </p>
            </div>

            {/* Search Input */}
            <div className="relative w-full shrink-0 lg:w-80">
              <Search
                className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-muted"
                aria-hidden="true"
              />
              <input
                type="search"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search title, author, or topic..."
                aria-label="Search blogs and reads"
                className="min-h-[40px] w-full rounded-[12px] border border-border bg-raised py-2 pl-10 pr-9 text-sm text-foreground placeholder:text-muted focus:border-border-hover focus:outline-none focus:ring-2 focus:ring-accent"
              />
              {query ? (
                <button
                  type="button"
                  onClick={() => setQuery("")}
                  aria-label="Clear search"
                  className="absolute right-2.5 top-1/2 -translate-y-1/2 rounded-md p-1 text-muted hover:text-foreground"
                >
                  <X className="h-3.5 w-3.5" aria-hidden="true" />
                </button>
              ) : null}
            </div>
          </div>

          {topics.length > 2 ? (
            <div className="mt-4 border-t border-border pt-4">
              <div
                role="tablist"
                aria-label="Filter reads by topic"
                className="inline-flex flex-wrap items-center gap-1 rounded-[12px] border border-border bg-raised p-1"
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
                        "min-h-[32px] rounded-[8px] px-3 py-1 font-mono text-xs transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent",
                        isActive
                          ? "border border-btn-border bg-btn font-semibold text-btn-ink"
                          : "text-muted hover:text-foreground"
                      )}
                    >
                      {topic}
                    </button>
                  );
                })}
              </div>
            </div>
          ) : null}
        </div>

        {/* All Reads List Tile */}
        <div className="bento-tile">
          <div className="flex items-center justify-between rounded-t-[23px] border-b border-border px-6 py-4">
            <span className="font-mono text-xs text-muted">
              Showing {filteredReads.length} of {readsData.length}{" "}
              {readsData.length === 1 ? "read" : "reads"}
            </span>
            {hasFilters ? (
              <button
                type="button"
                onClick={() => {
                  setSelectedTopic("All");
                  setQuery("");
                }}
                className="font-mono text-xs text-accent-text hover:underline"
              >
                Reset filters
              </button>
            ) : null}
          </div>

          {filteredReads.length === 0 ? (
            <div className="bento-dots flex flex-col items-start justify-between gap-3 px-6 py-12 sm:flex-row sm:items-center">
              <div>
                <p className="text-base font-semibold text-foreground">
                  {readsData.length === 0
                    ? "Coming soon"
                    : "No matching reads found"}
                </p>
                <p className="mt-1 text-sm text-muted">
                  {readsData.length === 0
                    ? "Curating engineering articles, papers, and technical notes I've read."
                    : "Try another keyword or clear your active topic filter."}
                </p>
              </div>
              {hasFilters ? (
                <button
                  type="button"
                  onClick={() => {
                    setSelectedTopic("All");
                    setQuery("");
                  }}
                  className="inline-flex min-h-[38px] items-center rounded-[10px] border border-border bg-raised px-4 py-1.5 text-xs font-medium text-foreground transition-colors hover:border-border-hover"
                >
                  Clear filters
                </button>
              ) : null}
            </div>
          ) : (
            <div className="divide-y divide-border">
              {filteredReads.map((item) => (
                <ReadEntryRow
                  key={`${item.url}-${item.title}`}
                  item={item}
                />
              ))}
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
