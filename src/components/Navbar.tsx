"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowUpRight, Menu, X } from "lucide-react";
import { siteConfig } from "@/data/portfolio";
import { cn } from "@/lib/utils";
import { ThemeToggle } from "./ThemeToggle";

const NAV_ITEMS = [
  { id: "projects", label: "Work" },
  { id: "about", label: "About" },
  { id: "stack", label: "Stack" },
  { id: "experience", label: "Experience" },
  { id: "education", label: "Education" },
] as const;

const OBSERVED_SECTION_IDS = [
  "projects",
  "about",
  "stack",
  "experience",
  "education",
  "contact",
] as const;

export function Navbar() {
  const pathname = usePathname();
  const isHome = pathname === "/";
  const [activeId, setActiveId] = useState<string>("projects");
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    if (!isHome) {
      if (pathname?.startsWith("/projects")) {
        setActiveId("projects");
      } else {
        setActiveId("");
      }
      return;
    }

    const sections = OBSERVED_SECTION_IDS.map((id) =>
      document.getElementById(id),
    ).filter((el): el is HTMLElement => Boolean(el));

    if (sections.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);
        if (visible[0]) {
          setActiveId(visible[0].target.id);
        }
      },
      {
        rootMargin: "-25% 0px -60% 0px",
        threshold: [0.05, 0.2],
      },
    );

    sections.forEach((s) => observer.observe(s));
    return () => observer.disconnect();
  }, [isHome, pathname]);

  useEffect(() => {
    if (!mobileOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setMobileOpen(false);
    };
    const prevBodyOverflow = document.body.style.overflow;
    const prevHtmlOverflow = document.documentElement.style.overflow;
    document.body.style.overflow = "hidden";
    document.documentElement.style.overflow = "hidden";
    window.addEventListener("keydown", onKeyDown);
    return () => {
      document.body.style.overflow = prevBodyOverflow;
      document.documentElement.style.overflow = prevHtmlOverflow;
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [mobileOpen]);

  return (
    <header className="pointer-events-none fixed inset-x-0 top-4 z-40 px-4 sm:px-6">
      <div className="mx-auto max-w-[1240px]">
        {/* Desktop Disconnected Floating Islands */}
        <nav
          aria-label="Primary navigation"
          className="hidden w-full items-center justify-between gap-4 md:flex"
        >
          {/* Left Island: Mine Avatar Logo */}
          <Link
            href="/#home"
            aria-label={`${siteConfig.name} home`}
            className="pointer-events-auto inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-full border border-border bg-surface/95 p-0.5 shadow-lg backdrop-blur-md transition-colors hover:border-border-hover focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent"
          >
            <Image
              src={siteConfig.avatar}
              alt={siteConfig.name}
              width={40}
              height={40}
              className="h-full w-full rounded-full object-cover object-top"
            />
          </Link>

          {/* Center Island: Nested Nav Links Pill */}
          <div className="pointer-events-auto flex items-center gap-0.5 rounded-full border border-border bg-surface/95 p-1.5 shadow-lg backdrop-blur-md">
            {NAV_ITEMS.map((item) => {
              const isActive = activeId === item.id;
              return (
                <Link
                  key={item.id}
                  href={`/#${item.id}`}
                  className={cn(
                    "inline-flex min-h-[36px] items-center rounded-full px-3.5 text-sm font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent lg:px-4",
                    isActive
                      ? "bg-raised text-foreground"
                      : "text-muted hover:text-foreground"
                  )}
                >
                  {item.label}
                </Link>
              );
            })}
          </div>

          {/* Right Island: Theme Toggle + Accent Contact CTA */}
          <div className="pointer-events-auto flex shrink-0 items-center gap-2 rounded-full border border-border bg-surface/95 p-1.5 shadow-lg backdrop-blur-md">
            <ThemeToggle />
            <Link
              href="/#contact"
              className="group inline-flex min-h-[38px] items-center gap-1.5 rounded-full bg-accent px-4 text-sm font-semibold text-accent-ink transition-opacity hover:opacity-90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent"
            >
              <span>Contact</span>
              <ArrowUpRight
                className="h-3.5 w-3.5 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                aria-hidden="true"
              />
            </Link>
          </div>
        </nav>

        {/* Mobile Disconnected Floating Islands */}
        <div className="relative z-40 flex w-full items-center justify-between gap-2 md:hidden">
          <Link
            href="/#home"
            aria-label={`${siteConfig.name} home`}
            className="pointer-events-auto inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-full border border-border bg-surface/95 p-0.5 shadow-lg backdrop-blur-md transition-colors hover:border-border-hover focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent"
          >
            <Image
              src={siteConfig.avatar}
              alt={siteConfig.name}
              width={40}
              height={40}
              className="h-full w-full rounded-full object-cover object-top"
            />
          </Link>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-expanded={mobileOpen}
            aria-controls="mobile-bento-nav"
            aria-label={mobileOpen ? "Close menu" : "Open menu"}
            className="pointer-events-auto inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-full border border-border bg-surface/95 text-foreground shadow-lg backdrop-blur-md transition-colors hover:border-border-hover focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent"
          >
            {mobileOpen ? (
              <X className="h-4 w-4" aria-hidden="true" />
            ) : (
              <Menu className="h-4 w-4" aria-hidden="true" />
            )}
          </button>
        </div>
      </div>

      <AnimatePresence>
        {mobileOpen ? (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setMobileOpen(false)}
              className="pointer-events-auto fixed inset-0 z-30 touch-none bg-black/60 backdrop-blur-[2px] md:hidden"
            />
            <motion.nav
              id="mobile-bento-nav"
              aria-label="Mobile navigation"
              initial={{ opacity: 0, y: -8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.18 }}
              className="pointer-events-auto relative z-40 mx-auto mt-2 flex max-w-[1240px] flex-col gap-1 rounded-[24px] border border-border bg-surface p-3 shadow-xl md:hidden"
            >
              {NAV_ITEMS.map((item) => {
                const isActive = activeId === item.id;
                return (
                  <Link
                    key={item.id}
                    href={`/#${item.id}`}
                    onClick={() => setMobileOpen(false)}
                    className={cn(
                      "flex min-h-[48px] items-center rounded-[12px] px-4 text-sm font-medium transition-colors",
                      isActive
                        ? "bg-raised text-accent-text"
                        : "text-foreground hover:bg-raised"
                    )}
                  >
                    <span>{item.label}</span>
                  </Link>
                );
              })}

              <div className="mt-2 flex items-center justify-between gap-3 border-t border-border px-2 pt-3">
                <ThemeToggle />

                <Link
                  href="/#contact"
                  onClick={() => setMobileOpen(false)}
                  className="inline-flex min-h-[40px] items-center gap-1.5 rounded-full bg-accent px-4 text-sm font-semibold text-accent-ink transition-opacity hover:opacity-90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent"
                >
                  <span>Contact</span>
                  <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                </Link>
              </div>
            </motion.nav>
          </>
        ) : null}
      </AnimatePresence>
    </header>
  );
}
