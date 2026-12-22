"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowUpRight, Info } from "lucide-react";
import type { ReadItem } from "@/data/portfolio";

interface ReadEntryRowProps {
  item: ReadItem;
}

/** Shared single-line reading log entry with hover/focus details popover. */
export function ReadEntryRow({ item }: ReadEntryRowProps) {
  const [showInfo, setShowInfo] = useState(false);

  return (
    <div className="relative flex items-center justify-between gap-3 px-6 py-4 transition-colors last:rounded-b-[23px] hover:z-20 hover:bg-raised/60 focus-within:z-20">
      <a
        href={item.url}
        target="_blank"
        rel="noopener noreferrer"
        className="group/link flex min-w-0 flex-1 items-center gap-2.5 focus-visible:outline-none"
      >
        {item.current ? (
          <span className="inline-flex shrink-0 items-center gap-1.5 rounded-full border border-accent/40 bg-raised px-2.5 py-0.5 font-mono text-[11px] text-foreground">
            <span
              aria-hidden="true"
              className="h-1.5 w-1.5 rounded-full bg-accent"
            />
            Current read
          </span>
        ) : null}

        <h3 className="truncate text-sm font-semibold tracking-[-0.01em] text-foreground transition-colors group-hover/link:text-accent-text sm:text-base">
          {item.title}
        </h3>
      </a>

      <div className="flex shrink-0 items-center gap-2">
        <div
          className="relative"
          onMouseEnter={() => setShowInfo(true)}
          onMouseLeave={() => setShowInfo(false)}
        >
          <button
            type="button"
            onClick={() => setShowInfo((prev) => !prev)}
            onFocus={() => setShowInfo(true)}
            onBlur={() => setShowInfo(false)}
            aria-label={`Details for ${item.title}`}
            aria-expanded={showInfo}
            className="inline-flex h-8 w-8 items-center justify-center rounded-full border border-border bg-raised text-muted transition-colors hover:border-border-hover hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent"
          >
            <Info className="h-3.5 w-3.5" aria-hidden="true" />
          </button>

          <AnimatePresence>
            {showInfo ? (
              <motion.div
                role="tooltip"
                initial={{ opacity: 0, y: 6, scale: 0.98 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, y: 6, scale: 0.98 }}
                transition={{ duration: 0.16, ease: "easeOut" }}
                className="pointer-events-auto absolute bottom-full right-0 z-30 mb-2.5 w-72 rounded-[16px] border border-border bg-surface p-4 shadow-xl sm:w-96"
              >
                <div className="flex flex-wrap items-center gap-2">
                  <span className="rounded-[6px] border border-border bg-raised px-2 py-0.5 font-mono text-[11px] text-accent-text">
                    {item.topic}
                  </span>
                  <span className="font-mono text-[11px] text-muted">
                    {item.source} · {item.dateRead}
                  </span>
                </div>

                <p className="mt-2 font-mono text-xs text-foreground">
                  {item.author}
                </p>

                <p className="mt-2.5 border-t border-border pt-2.5 text-xs leading-relaxed text-muted sm:text-sm">
                  {item.takeaway}
                </p>
              </motion.div>
            ) : null}
          </AnimatePresence>
        </div>

        <a
          href={item.url}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={`Open ${item.title}`}
          className="inline-flex h-8 w-8 items-center justify-center rounded-full border border-border bg-raised text-muted transition-colors hover:border-accent hover:bg-accent hover:text-accent-ink focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent"
        >
          <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
        </a>
      </div>
    </div>
  );
}
