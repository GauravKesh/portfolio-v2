"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import {
  aboutData,
  contactData,
  heroData,
  projectsData,
  siteConfig,
} from "@/data/portfolio";
import { SOCIAL_ICON_MAP } from "./SocialIcons";

export function Hero() {
  const mentoredStat = aboutData.stats.find((s) =>
    s.label.toLowerCase().includes("mentored")
  ) ?? { value: "80+", label: "Students mentored" };

  return (
    <section id="home" className="px-4 pb-12 pt-24 sm:px-6 md:pb-16 md:pt-28">
      <motion.div
        initial={{ opacity: 0, y: 14 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
        className="mx-auto grid max-w-[1240px] grid-cols-2 gap-3 md:grid-cols-6 lg:grid-cols-12"
      >
        {/* Large Hero Tile (8 cols x 2 rows) */}
        <div className="bento-tile col-span-2 flex flex-col justify-between p-6 sm:p-10 md:col-span-6 lg:col-span-8 lg:row-span-2">
          <div>
            <span className="inline-flex items-center gap-2 rounded-full border border-border bg-raised px-3.5 py-1.5 font-mono text-xs font-medium text-foreground">
              <span
                aria-hidden="true"
                className="h-2 w-2 rounded-full bg-accent"
              />
              {heroData.status}
            </span>

            <h1 className="mt-6 text-[2.35rem] font-bold leading-[1.04] tracking-[-0.03em] text-foreground sm:mt-8 sm:text-5xl lg:text-[4.25rem]">
              {heroData.greetingPrefix}{" "}
              <span className="text-accent-text">{heroData.headlineAccent}</span>
            </h1>

            <p className="mt-4 text-sm text-muted sm:mt-5 sm:text-lg">
              {heroData.roleLine}
            </p>
          </div>

          <div className="mt-8 flex flex-wrap items-center gap-3 sm:mt-10">
            <a
              href="#projects"
              className="inline-flex min-h-[44px] flex-1 items-center justify-center gap-2 rounded-[12px] border border-btn-border bg-btn px-5 py-2.5 text-sm font-semibold text-btn-ink transition-colors hover:bg-btn-hover focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2 focus-visible:ring-offset-surface sm:flex-none"
            >
              View work
              <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
            </a>

            <a
              href="#contact"
              className="inline-flex min-h-[44px] flex-1 items-center justify-center rounded-[12px] border border-border bg-raised px-5 py-2.5 text-sm font-medium text-foreground transition-colors hover:border-border-hover focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent sm:flex-none"
            >
              Contact
            </a>
          </div>
        </div>

        {/* Portrait Tile (4 cols x 2 rows) */}
        <div className="bento-tile group relative col-span-2 aspect-[4/3] overflow-hidden sm:aspect-[16/10] md:col-span-6 lg:col-span-4 lg:row-span-2 lg:aspect-auto lg:min-h-[360px]">
          <Image
            src={siteConfig.avatar}
            alt={siteConfig.name}
            fill
            priority
            sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 400px"
            className="object-cover object-top transition-transform duration-500 ease-out group-hover:scale-[1.03]"
          />
          <div className="absolute bottom-3 left-3 rounded-[12px] border border-border bg-surface/90 px-3 py-1.5 font-mono text-xs text-foreground sm:bottom-4 sm:left-4">
            {contactData.location}
          </div>
        </div>

        {/* Daily Stack Tile */}
        <div className="bento-tile col-span-2 flex flex-col justify-between p-5 sm:p-6 md:col-span-3 lg:col-span-3">
          <p className="font-mono text-xs text-muted">Daily stack</p>
          <div className="mt-4 flex flex-wrap gap-1.5">
            {heroData.quickStack.map((tech) => (
              <span
                key={tech}
                className="rounded-[8px] border border-border bg-raised px-2.5 py-1 font-mono text-xs text-foreground"
              >
                {tech}
              </span>
            ))}
          </div>
        </div>

        {/* Stat Tile: Projects shipped (dynamic count) */}
        <div className="bento-tile col-span-1 flex flex-col justify-between p-5 sm:p-6 md:col-span-3 lg:col-span-2">
          <p className="font-display text-5xl font-bold leading-none tracking-[-0.04em] text-foreground sm:text-6xl xl:text-7xl">
            {projectsData.length}
          </p>
          <p className="mt-4 font-mono text-xs text-muted">Projects shipped</p>
        </div>

        {/* Stat Tile: Students mentored */}
        <div className="bento-tile col-span-1 flex flex-col justify-between p-5 sm:p-6 md:col-span-3 lg:col-span-2">
          <p className="font-display text-5xl font-bold leading-none tracking-[-0.04em] text-accent-text sm:text-6xl xl:text-7xl">
            {mentoredStat.value}
          </p>
          <p className="mt-4 font-mono text-xs text-muted">
            {mentoredStat.label}
          </p>
        </div>

        {/* Latest Role Tile */}
        <a
          href="#experience"
          className="bento-tile group col-span-2 flex flex-col justify-between p-5 transition-all duration-200 hover:-translate-y-0.5 hover:border-border-hover focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent sm:p-6 md:col-span-3 lg:col-span-3"
        >
          <div className="flex items-center justify-between">
            <span className="font-mono text-xs text-muted">Latest role</span>
            <span className="inline-flex h-8 w-8 items-center justify-center rounded-full border border-border bg-raised text-muted transition-colors group-hover:border-accent group-hover:bg-accent group-hover:text-accent-ink">
              <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
            </span>
          </div>
          <div className="mt-4">
            <p className="text-base font-semibold tracking-tight text-foreground">
              {heroData.latestRole.label}
            </p>
            <p className="mt-1 font-mono text-xs text-muted">
              {heroData.latestRole.period}
            </p>
          </div>
        </a>

        {/* Social Tile */}
        <div className="bento-tile col-span-2 flex flex-col justify-between p-5 md:col-span-6 lg:col-span-2">
          <p className="font-mono text-xs text-muted">Socials</p>
          <div className="mt-3 grid grid-cols-4 gap-2 lg:grid-cols-2">
            {contactData.socials.map((social) => {
              const Icon = SOCIAL_ICON_MAP[social.name];
              return (
                <a
                  key={social.name}
                  href={social.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={social.name}
                  className="inline-flex h-11 items-center justify-center rounded-[12px] border border-border bg-raised text-muted transition-colors hover:border-accent hover:bg-accent hover:text-accent-ink focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent"
                >
                  <Icon className="h-4 w-4" aria-hidden="true" />
                </a>
              );
            })}
          </div>
        </div>
      </motion.div>
    </section>
  );
}
