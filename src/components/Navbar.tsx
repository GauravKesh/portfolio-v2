"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { AnimatePresence, motion } from "framer-motion";
import { Menu, X } from "lucide-react";
import { siteConfig } from "@/data/portfolio";
import { cn } from "@/lib/utils";
import { ThemeToggle } from "./ThemeToggle";

const NAV_ITEMS = [
  { id: "projects", label: "Work" },
  { id: "about", label: "About" },
  { id: "stack", label: "Stack" },
  { id: "experience", label: "Experience" },
  { id: "education", label: "Education" },
  { id: "contact", label: "Contact" },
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

    const sections = NAV_ITEMS.map((item) =>
      document.getElementById(item.id),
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
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [mobileOpen]);

  return (
    <header className="fixed inset-x-0 top-4 z-40 px-4">
      <div className="mx-auto flex max-w-[1240px] items-center justify-center">
        {/* Desktop Floating Pill */}
        <nav
          aria-label="Primary navigation"
          className="hidden items-center gap-1 rounded-full border border-border bg-surface p-1.5 shadow-[inset_0_1px_0_0_var(--tile-highlight)] md:flex"
        >
          <Link
            href="/#home"
            aria-label={`${siteConfig.name} home`}
            className="mr-1 inline-flex min-h-[38px] items-center  rounded-full border border-border bg-raised p-1 transition-colors hover:border-border-hover focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent"
          >
            <Image
              src={siteConfig.avatar}
              alt={siteConfig.name}
              width={28}
              height={28}
              className="h-7 w-7 rounded-full object-cover object-top"
            />
            {/* <span className="font-mono text-xs font-semibold tracking-wider text-foreground">
              {siteConfig.shortName}
            </span> */}
          </Link>

          {NAV_ITEMS.map((item) => {
            const isActive = activeId === item.id;
            return (
              <Link
                key={item.id}
                href={`/#${item.id}`}
                className={cn(
                  "inline-flex min-h-[38px] items-center rounded-full px-3 text-sm font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent lg:px-4",
                  isActive
                    ? "bg-raised text-foreground"
                    : "text-muted hover:text-foreground",
                )}
              >
                {item.label}
              </Link>
            );
          })}

          <div className="ml-1 flex items-center">
            <ThemeToggle />
          </div>
        </nav>

        {/* Mobile Floating Bar */}
        <div className="flex w-full items-center justify-between gap-2 rounded-full border border-border bg-surface p-1.5 shadow-[inset_0_1px_0_0_var(--tile-highlight)] md:hidden">
          <Link
            href="/#home"
            aria-label={`${siteConfig.name} home`}
            className="inline-flex min-h-[40px] shrink-0 items-center gap-2 rounded-full border border-border bg-raised pl-1 pr-3 transition-colors hover:border-border-hover focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent"
          >
            <Image
              src={siteConfig.avatar}
              alt={siteConfig.name}
              width={28}
              height={28}
              className="h-7 w-7 rounded-full object-cover object-top"
            />
            <span className="font-mono text-xs font-semibold tracking-wider text-foreground">
              {siteConfig.shortName}
            </span>
          </Link>

          <div className="flex shrink-0 items-center gap-1.5">
            <ThemeToggle />
            <button
              type="button"
              onClick={() => setMobileOpen((prev) => !prev)}
              aria-expanded={mobileOpen}
              aria-controls="mobile-bento-nav"
              aria-label={mobileOpen ? "Close menu" : "Open menu"}
              className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-border bg-raised text-foreground"
            >
              {mobileOpen ? (
                <X className="h-4 w-4" aria-hidden="true" />
              ) : (
                <Menu className="h-4 w-4" aria-hidden="true" />
              )}
            </button>
          </div>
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
              className="fixed inset-0 top-[76px] z-30 bg-black/60 md:hidden"
            />
            <motion.nav
              id="mobile-bento-nav"
              aria-label="Mobile navigation"
              initial={{ opacity: 0, y: -8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.18 }}
              className="relative z-40 mx-auto mt-2 flex max-w-[1240px] flex-col gap-1 rounded-[24px] border border-border bg-surface p-3 md:hidden"
            >
              {NAV_ITEMS.map((item) => {
                const isActive = activeId === item.id;
                return (
                  <Link
                    key={item.id}
                    href={`/#${item.id}`}
                    onClick={() => setMobileOpen(false)}
                    className={cn(
                      "flex min-h-[48px] items-center justify-between rounded-[12px] px-4 text-sm font-medium transition-colors",
                      isActive
                        ? "bg-raised text-accent-text"
                        : "text-foreground hover:bg-raised",
                    )}
                  >
                    <span>{item.label}</span>
                    <span className="font-mono text-xs text-muted">↗</span>
                  </Link>
                );
              })}
            </motion.nav>
          </>
        ) : null}
      </AnimatePresence>
    </header>
  );
}
