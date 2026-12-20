"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ChevronDown } from "lucide-react";
import { cn } from "@/lib/utils";
import { Reveal } from "./Reveal";

const ROLES = [
  {
    company: "Deloitte",
    role: "Full Stack Developer Intern",
    location: "Bengaluru",
    period: "Jun 2026 to Aug 2026",
    bullets: [
      "Scalable features for an internal enterprise platform using microservices and micro-frontends.",
      "Frontend modules integrated with backend services and deployed on AWS.",
    ],
    tags: ["React.js", "Next.js", "TypeScript", "Node.js", "AWS"],
  },
  {
    company: "Clinichat.ai",
    role: "SDE Intern",
    location: "Remote (Rome, Italy)",
    period: "Apr 2025 to Apr 2026",
    bullets: [
      "Healthcare SaaS with Django, Next.js, PostgreSQL.",
      "Implemented secure REST APIs with Django REST Framework.",
    ],
    tags: ["Django", "Django REST Framework", "Next.js", "PostgreSQL"],
  },
  {
    company: "Eloquente AI",
    role: "SDE Intern",
    location: "Remote",
    period: "Feb 2025 to Apr 2025",
    bullets: [
      "Full-stack modules with Django, PostgreSQL, React.js.",
      "Built responsive UI with Tailwind CSS.",
    ],
    tags: ["Django", "PostgreSQL", "React.js", "Tailwind CSS"],
  },
  {
    company: "Accura Tequipment",
    role: "Full Stack Web Developer Intern",
    location: "Bengaluru",
    period: "Jun 2024 to Sep 2024",
    bullets: [
      "Led backend for a custom LMS with Node.js and MongoDB.",
      "Improved SEO by 50%.",
    ],
    tags: ["Node.js", "MongoDB", "Next.js", "SEO"],
  },
] as const;

export function Experience() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <section
      id="experience"
      className="scroll-mt-24 px-4 py-12 sm:px-6 md:py-24"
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

          {ROLES.map((item, idx) => {
            const isOpen = openIndex === idx;
            const isFirst = idx === 0;

            return (
              <Reveal key={item.company} delay={0.04 * idx}>
                <div className="relative">
                  {/* Lime Timeline Dot */}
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
                      <div>
                        <div className="flex flex-wrap items-baseline gap-x-2.5 gap-y-1">
                          <h3 className="text-xl font-bold tracking-[-0.02em] text-foreground">
                            {item.company}
                          </h3>
                          <span className="text-sm text-muted">
                            {item.role}
                          </span>
                        </div>
                        <p className="mt-1 font-mono text-xs text-muted">
                          {item.location}
                        </p>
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
                              {item.bullets.map((bullet) => (
                                <li key={bullet} className="flex gap-3">
                                  <span
                                    aria-hidden="true"
                                    className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-accent"
                                  />
                                  <span className="text-foreground/90">
                                    {bullet}
                                  </span>
                                </li>
                              ))}
                            </ul>

                            <div className="mt-5 flex flex-wrap gap-1.5">
                              {item.tags.map((tag) => (
                                <span
                                  key={tag}
                                  className="rounded-[8px] border border-border bg-raised px-2.5 py-1 font-mono text-xs text-foreground"
                                >
                                  {tag}
                                </span>
                              ))}
                            </div>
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
