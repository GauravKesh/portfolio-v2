"use client";

import { useState } from "react";
import Image from "next/image";
import { AnimatePresence, motion } from "framer-motion";
import { ChevronDown } from "lucide-react";
import { experienceData } from "@/data/portfolio";
import { cn } from "@/lib/utils";
import { Reveal } from "./Reveal";

export function Experience() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <section
      id="experience"
      className="scroll-mt-6 px-4 py-10 sm:px-6 md:py-16"
    >
      <div className="mx-auto max-w-[1240px]">
        <Reveal>
          <div className="mb-6 sm:mb-8">
            <h2 className="text-3xl font-bold tracking-[-0.03em] text-foreground sm:text-5xl lg:text-6xl">
              Where I&apos;ve worked
            </h2>
          </div>
        </Reveal>

        <div className="relative space-y-3 pl-7 sm:pl-9">
          {/* Vertical Timeline Line */}
          <div
            aria-hidden="true"
            className="absolute bottom-6 left-[9px] top-6 w-px bg-border sm:left-[11px]"
          />

          {experienceData.map((item, idx) => {
            const isOpen = openIndex === idx;
            const isFirst = idx === 0;

            return (
              <Reveal key={`${item.company}-${item.period}`} delay={0.04 * idx}>
                <div className="relative">
                  {/* Accent Timeline Dot */}
                  <span
                    aria-hidden="true"
                    className={cn(
                      "absolute -left-7 top-7 flex h-5 w-5 items-center justify-center rounded-full border border-border bg-background sm:-left-9",
                      isOpen && "border-accent"
                    )}
                  >
                    <span
                      className={cn(
                        "h-2 w-2 rounded-full",
                        isOpen ? "bg-accent" : "bg-muted"
                      )}
                    />
                  </span>

                  <div
                    className={cn(
                      "bento-tile overflow-hidden transition-colors",
                      isFirst && isOpen && "border-l-2 border-l-accent"
                    )}
                  >
                    <button
                      type="button"
                      onClick={() => setOpenIndex(isOpen ? null : idx)}
                      aria-expanded={isOpen}
                      className="flex min-h-[76px] w-full flex-col justify-between gap-3 p-6 text-left transition-colors hover:bg-raised/40 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent sm:flex-row sm:items-center sm:px-7"
                    >
                      <div className="flex items-center gap-3.5 sm:gap-4">
                        {item.logo ? (
                          <div
                            className={cn(
                              "flex h-11 w-11 shrink-0 items-center justify-center overflow-hidden rounded-full border border-border sm:h-12 sm:w-12",
                              item.logoTheme === "dark" && "bg-black p-1.5",
                              item.logoTheme === "light" && "bg-white p-1.5",
                              (!item.logoTheme ||
                                item.logoTheme === "neutral") &&
                                "bg-raised p-0"
                            )}
                          >
                            <div className="relative h-full w-full">
                              <Image
                                src={item.logo}
                                alt={`${item.company} logo`}
                                fill
                                sizes="48px"
                                className={cn(
                                  item.logoTheme === "neutral" || !item.logoTheme
                                    ? "object-cover"
                                    : "object-contain"
                                )}
                              />
                            </div>
                          </div>
                        ) : null}

                        <div>
                          <div className="flex flex-wrap items-baseline gap-x-2.5 gap-y-1">
                            <h3 className="text-xl font-bold tracking-[-0.02em] text-foreground">
                              {item.company}
                            </h3>
                            <span className="text-sm text-muted">
                              {item.title}
                            </span>
                          </div>
                          <p className="mt-1 font-mono text-xs text-muted">
                            {item.location}
                          </p>
                        </div>
                      </div>

                      <div className="flex items-center gap-3 self-start sm:self-center">
                        <span className="rounded-full border border-border bg-raised px-3 py-1 font-mono text-xs text-foreground">
                          {item.period}
                        </span>
                        <ChevronDown
                          aria-hidden="true"
                          className={cn(
                            "h-4 w-4 text-muted transition-transform duration-200",
                            isOpen && "rotate-180 text-accent-text"
                          )}
                        />
                      </div>
                    </button>

                    <AnimatePresence initial={false}>
                      {isOpen ? (
                        <motion.div
                          initial={{ height: 0, opacity: 0 }}
                          animate={{ height: "auto", opacity: 1 }}
                          exit={{ height: 0, opacity: 0 }}
                          transition={{
                            duration: 0.24,
                            ease: [0.22, 1, 0.36, 1],
                          }}
                          className="overflow-hidden"
                        >
                          <div className="border-t border-border px-6 pb-6 pt-5 sm:px-7">
                            <ul className="space-y-2 text-sm leading-relaxed text-muted sm:text-base">
                              {item.description.map((bullet) => (
                                <li key={bullet} className="flex gap-3">
                                  <span
                                    aria-hidden="true"
                                    className="mt-2.5 h-1.5 w-1.5 shrink-0 rounded-full bg-accent"
                                  />
                                  <span>{bullet}</span>
                                </li>
                              ))}
                            </ul>

                            {item.skills.length > 0 ? (
                              <div className="mt-5 flex flex-wrap gap-1.5">
                                {item.skills.map((tag) => (
                                  <span
                                    key={tag}
                                    className="rounded-[8px] border border-border bg-raised px-2.5 py-1 font-mono text-xs text-foreground"
                                  >
                                    {tag}
                                  </span>
                                ))}
                              </div>
                            ) : null}
                          </div>
                        </motion.div>
                      ) : null}
                    </AnimatePresence>
                  </div>
                </div>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
