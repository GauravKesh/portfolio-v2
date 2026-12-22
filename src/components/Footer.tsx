import Image from "next/image";
import Link from "next/link";
import { ArrowUp } from "lucide-react";
import { heroData, siteConfig } from "@/data/portfolio";
import { BengaluruTime } from "./BengaluruTime";
import { FooterConnectPills } from "./FooterConnectPills";
import { ThemeToggle } from "./ThemeToggle";
import { VisitorCounter } from "./VisitorCounter";

export function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="px-4 pb-8 pt-0 sm:px-6">
      <div className="mx-auto max-w-[1240px]">
        <div className="bento-tile bento-dots px-6 py-8 sm:px-10 sm:py-10">
          <div className="grid grid-cols-1 gap-6 lg:grid-cols-12 lg:items-end">
            {/* Left Identity & Headline */}
            <div className="lg:col-span-5">
              <div className="flex flex-wrap items-center gap-2.5">
                <Link
                  href="/#home"
                  className="inline-flex min-h-[34px] items-center gap-2 rounded-full border border-border bg-raised py-1 pl-1 pr-3 transition-colors hover:border-border-hover focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent"
                >
                  <Image
                    src={siteConfig.avatar}
                    alt={siteConfig.name}
                    width={24}
                    height={24}
                    className="h-6 w-6 rounded-full object-cover object-top"
                  />
                  <span className="font-mono text-[11px] font-semibold tracking-wider text-foreground">
                    {siteConfig.shortName}
                  </span>
                </Link>

                <span className="inline-flex items-center gap-1.5 rounded-full border border-border bg-raised px-3 py-1 font-mono text-[11px] text-foreground">
                  <span className="relative flex h-1.5 w-1.5" aria-hidden="true">
                    <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-accent opacity-75" />
                    <span className="relative inline-flex h-1.5 w-1.5 rounded-full bg-accent" />
                  </span>
                  {heroData.status}
                </span>
              </div>

              <h2 className="mt-4 font-display text-3xl font-bold leading-[1.1] tracking-[-0.03em] text-foreground sm:text-4xl">
                Ready when <span className="text-accent-text">you</span> are.
              </h2>
              <p className="mt-2 max-w-md text-sm text-muted">
                Open to product engineering, AI systems, and select freelance
                builds.
              </p>
            </div>

            {/* Right Interactive Platform Buttons */}
            <div className="lg:col-span-7">
              <FooterConnectPills />
            </div>
          </div>

          <div className="my-7 border-t border-border sm:my-8" />

          <div className="flex flex-wrap items-center justify-between gap-4">
            <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-xs text-muted">
              <span className="font-mono">
                © {year} {siteConfig.name}
              </span>
              <span aria-hidden="true">·</span>
              <BengaluruTime />
              <span aria-hidden="true">·</span>
              <Link
                href="/blogs"
                className="font-mono transition-colors hover:text-accent-text focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent"
              >
                /blogs
              </Link>
              <span aria-hidden="true">·</span>
              <Link
                href="/llm.txt"
                className="font-mono transition-colors hover:text-accent-text focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent"
              >
                /llm.txt
              </Link>
            </div>

            <div className="flex items-center gap-3">
              <VisitorCounter />
              <div className="hidden md:inline-flex">
                <ThemeToggle />
              </div>
              <Link
                href="/#home"
                aria-label="Back to top"
                className="inline-flex min-h-[32px] items-center gap-1 rounded-[10px] border border-border bg-raised px-3 py-1 font-mono text-[11px] text-muted transition-colors hover:border-border-hover hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent"
              >
                <span>Top</span>
                <ArrowUp className="h-3 w-3" aria-hidden="true" />
              </Link>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
