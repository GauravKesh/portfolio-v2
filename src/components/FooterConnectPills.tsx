"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { ArrowUpRight, FileText, Mail, Paperclip } from "lucide-react";
import {
  contactData,
  educationData,
  experienceData,
  siteConfig,
} from "@/data/portfolio";
import { cn } from "@/lib/utils";
import {
  GitHubIcon,
  InstagramIcon,
  LinkedInIcon,
  XIcon,
} from "./SocialIcons";

type PillId =
  | "GitHub"
  | "X"
  | "LinkedIn"
  | "Instagram"
  | "Mail"
  | "Resume";

interface GitHubStats {
  live: boolean;
  followers?: number;
  following?: number;
  publicRepos?: number;
  bio?: string | null;
}

interface PillItem {
  id: PillId;
  label: string;
  href: string;
  external?: boolean;
  internal?: boolean;
  handle: string;
  previewImage?: string;
  bio: string;
  meta: string;
  align?: "left" | "center" | "right";
}

export function FooterConnectPills() {
  const [hovered, setHovered] = useState<PillId | null>(null);
  const [githubStats, setGithubStats] = useState<GitHubStats>({ live: false });
  const reduceMotion = useReducedMotion();

  useEffect(() => {
    let active = true;
    fetch("/api/integrations/github")
      .then((res) => (res.ok ? res.json() : null))
      .then((data: GitHubStats | null) => {
        if (active && data?.live) {
          setGithubStats(data);
        }
      })
      .catch(() => {
        // Fallback metadata already shown cleanly
      });

    return () => {
      active = false;
    };
  }, []);

  const socialItem = (name: "GitHub" | "X" | "LinkedIn" | "Instagram") =>
    contactData.socials.find((s) => s.name === name);
  const socialUrl = (name: "GitHub" | "X" | "LinkedIn" | "Instagram") =>
    socialItem(name)?.url ?? "#";

  const githubMeta =
    githubStats.live &&
    typeof githubStats.followers === "number" &&
    typeof githubStats.following === "number"
      ? `${githubStats.followers} followers · ${githubStats.following.toLocaleString()} following`
      : "408 followers · 1.4k following";

  const pills: PillItem[] = [
    {
      id: "GitHub",
      label: "GitHub",
      href: socialUrl("GitHub"),
      external: true,
      handle: `github.com/${siteConfig.handles.github}`,
      previewImage: "/images/previews/github.jpg",
      bio: githubStats.bio || "Building something...",
      meta: githubMeta,
      align: "left",
    },
    {
      id: "X",
      label: "X",
      href: socialUrl("X"),
      external: true,
      handle: socialItem("X")?.handle ?? siteConfig.handles.x,
      previewImage: "/images/previews/x.jpg",
      bio: "you're looking at my profile | Builder | dmb | Building @kylix_studio",
      meta: "1,344 Following · 123 Followers",
      align: "center",
    },
    {
      id: "LinkedIn",
      label: "LinkedIn",
      href: socialUrl("LinkedIn"),
      external: true,
      handle: socialItem("LinkedIn")?.handle ?? siteConfig.handles.linkedin,
      previewImage: "/images/previews/linkedin.jpg",
      bio: "Ex-Intern @ Deloitte | Ex-Tech Lead @ GDG on Campus PU | Ex-SDE Intern @ CliniChat AI",
      meta: "11K followers · 500+ connections",
      align: "center",
    },
    {
      id: "Instagram",
      label: "Instagram",
      href: socialUrl("Instagram"),
      external: true,
      handle: socialItem("Instagram")?.handle ?? siteConfig.handles.instagram,
      bio: "Campus life, builder updates, and snapshots from Bengaluru.",
      meta: contactData.location,
      align: "center",
    },
    {
      id: "Mail",
      label: "Mail",
      href: `mailto:${contactData.email}`,
      handle: contactData.email,
      bio: "Available for freelance builds, consulting, and full-time software engineering roles.",
      meta: "Direct email · Replies within 24h",
      align: "right",
    },
    {
      id: "Resume",
      label: "Resume",
      href: "/resume",
      internal: true,
      handle: "/resume · Embedded PDF",
      bio: "Inspect experience, technical stack, education, and shipped projects in one view.",
      meta: "Interactive viewer + download",
      align: "right",
    },
  ];

  const renderIcon = (id: PillId) => {
    const iconClass =
      "h-4 w-4 text-muted transition-colors group-hover:text-accent-text";
    switch (id) {
      case "GitHub":
        return <GitHubIcon className={iconClass} />;
      case "X":
        return <XIcon className={iconClass} />;
      case "LinkedIn":
        return <LinkedInIcon className={iconClass} />;
      case "Instagram":
        return <InstagramIcon className={iconClass} />;
      case "Mail":
        return <Mail className={iconClass} aria-hidden="true" />;
      case "Resume":
        return <Paperclip className={iconClass} aria-hidden="true" />;
    }
  };

  const getAlignmentClass = (align: PillItem["align"]) => {
    switch (align) {
      case "right":
        return "right-0";
      case "center":
        return "left-1/2 -translate-x-1/2";
      default:
        return "left-0";
    }
  };

  return (
    <div
      className="flex flex-wrap items-center gap-2 lg:justify-end"
      onMouseLeave={() => setHovered(null)}
    >
      {pills.map((pill) => {
        const isActive = hovered === pill.id;
        const iconOnly = pill.id === "X";
        const pillClasses = cn(
          "group inline-flex min-h-[42px] items-center justify-center rounded-[14px] border border-border bg-raised py-2 text-sm font-medium text-foreground transition-all duration-150 hover:-translate-y-0.5 hover:border-border-hover hover:bg-surface focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent",
          iconOnly ? "w-[42px] px-0" : "gap-2 px-3.5"
        );

        return (
          <div
            key={pill.id}
            className="relative"
            onMouseEnter={() => setHovered(pill.id)}
            onFocus={() => setHovered(pill.id)}
            onBlur={() => setHovered((prev) => (prev === pill.id ? null : prev))}
          >
            {pill.internal ? (
              <Link
                href={pill.href}
                aria-label={iconOnly ? pill.label : undefined}
                className={pillClasses}
              >
                {renderIcon(pill.id)}
                {!iconOnly ? <span>{pill.label}</span> : null}
              </Link>
            ) : (
              <a
                href={pill.href}
                target={pill.external ? "_blank" : undefined}
                rel={pill.external ? "noopener noreferrer" : undefined}
                aria-label={iconOnly ? pill.label : undefined}
                className={pillClasses}
              >
                {renderIcon(pill.id)}
                {!iconOnly ? <span>{pill.label}</span> : null}
              </a>
            )}

            <AnimatePresence>
              {isActive && (
                <motion.div
                  role="tooltip"
                  initial={reduceMotion ? { opacity: 1 } : { opacity: 0, y: 8, scale: 0.98 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={reduceMotion ? { opacity: 0 } : { opacity: 0, y: 4, scale: 0.98 }}
                  transition={{ duration: 0.16, ease: [0.22, 1, 0.36, 1] }}
                  className={cn(
                    "pointer-events-none absolute bottom-full z-30 mb-3 hidden rounded-[18px] border border-border bg-surface shadow-2xl md:block",
                    pill.id === "GitHub"
                      ? "w-[250px] p-2"
                      : pill.previewImage || pill.id === "Resume"
                        ? "w-[330px] p-2"
                        : "w-[295px] p-4",
                    getAlignmentClass(pill.align)
                  )}
                >
                  {pill.previewImage ? (
                    <div className="space-y-2">
                      <div className="overflow-hidden rounded-[12px] border border-border bg-raised">
                        <Image
                          src={pill.previewImage}
                          alt={`${pill.label} profile preview for ${siteConfig.name}`}
                          width={660}
                          height={460}
                          className="h-auto w-full object-cover"
                        />
                      </div>
                      <div className="flex items-center justify-between gap-2 px-1.5 pb-0.5">
                        <div className="min-w-0">
                          <p className="truncate font-mono text-[11px] font-medium text-foreground">
                            {pill.handle}
                          </p>
                          <p className="truncate font-mono text-[10px] text-muted">
                            {pill.meta}
                          </p>
                        </div>
                        <span className="inline-flex h-6 w-6 shrink-0 items-center justify-center rounded-full border border-border bg-raised text-accent-text">
                          <ArrowUpRight className="h-3 w-3" aria-hidden="true" />
                        </span>
                      </div>
                    </div>
                  ) : pill.id === "Mail" ? (
                    <div className="space-y-3">
                      <div className="flex items-center justify-between">
                        <span className="inline-flex items-center gap-1.5 font-mono text-[10px] uppercase tracking-wider text-muted">
                          <Mail
                            className="h-3.5 w-3.5 text-accent-text"
                            aria-hidden="true"
                          />
                          Direct email
                        </span>
                        <span className="rounded-full border border-border bg-raised px-2 py-0.5 font-mono text-[10px] text-accent-text">
                          Inbox
                        </span>
                      </div>

                      <div className="rounded-[12px] border border-border bg-raised px-3.5 py-2.5">
                        <p className="font-mono text-[10px] text-muted">To</p>
                        <p className="mt-0.5 truncate font-mono text-sm font-semibold text-foreground">
                          {contactData.email}
                        </p>
                      </div>

                      <div className="flex items-center justify-between text-[11px] text-muted">
                        <span className="font-mono">Open mail client</span>
                        <ArrowUpRight
                          className="h-3.5 w-3.5 text-accent-text"
                          aria-hidden="true"
                        />
                      </div>
                    </div>
                  ) : pill.id === "Resume" ? (
                    <div className="space-y-2">
                      <div className="rounded-[12px] border border-border bg-raised p-4">
                        <div className="flex items-start justify-between gap-2 border-b border-border pb-2.5">
                          <div className="min-w-0">
                            <p className="truncate text-sm font-bold tracking-[-0.02em] text-foreground">
                              {siteConfig.name}
                            </p>
                            <p className="font-mono text-[10px] text-accent-text">
                              {siteConfig.role} · {contactData.location}
                            </p>
                          </div>
                          <FileText
                            className="h-4 w-4 shrink-0 text-muted"
                            aria-hidden="true"
                          />
                        </div>

                        <div className="mt-2.5 space-y-2">
                          <div>
                            <p className="font-mono text-[9px] uppercase tracking-wider text-muted">
                              Experience
                            </p>
                            <div className="mt-1 space-y-1">
                              {experienceData.slice(0, 2).map((exp) => (
                                <div
                                  key={`${exp.company}-${exp.period}`}
                                  className="flex items-center justify-between gap-2 text-[11px]"
                                >
                                  <span className="truncate font-medium text-foreground">
                                    {exp.company} · {exp.title}
                                  </span>
                                  <span className="shrink-0 font-mono text-[9px] text-muted">
                                    {exp.period}
                                  </span>
                                </div>
                              ))}
                            </div>
                          </div>

                          {educationData[0] ? (
                            <div className="border-t border-border pt-2">
                              <p className="font-mono text-[9px] uppercase tracking-wider text-muted">
                                Education
                              </p>
                              <div className="mt-1 flex items-center justify-between gap-2 text-[11px]">
                                <span className="truncate font-medium text-foreground">
                                  {educationData[0].institution}
                                </span>
                                {educationData[0].grade ? (
                                  <span className="shrink-0 font-mono text-[9px] text-accent-text">
                                    {educationData[0].grade}
                                  </span>
                                ) : null}
                              </div>
                            </div>
                          ) : null}
                        </div>
                      </div>

                      <div className="flex items-center justify-between gap-2 px-1.5 pb-0.5">
                        <div className="min-w-0">
                          <p className="truncate font-mono text-[11px] font-medium text-foreground">
                            /resume · Resume PDF
                          </p>
                          <p className="truncate font-mono text-[10px] text-muted">
                            Click to view full document
                          </p>
                        </div>
                        <span className="inline-flex h-6 w-6 shrink-0 items-center justify-center rounded-full border border-border bg-raised text-accent-text">
                          <ArrowUpRight className="h-3 w-3" aria-hidden="true" />
                        </span>
                      </div>
                    </div>
                  ) : (
                    <>
                      <div className="flex items-center gap-3">
                        <Image
                          src={siteConfig.avatar}
                          alt={siteConfig.name}
                          width={40}
                          height={40}
                          className="h-10 w-10 shrink-0 rounded-full border border-border object-cover object-top"
                        />
                        <div className="min-w-0">
                          <p className="truncate text-sm font-semibold text-foreground">
                            {siteConfig.name}
                          </p>
                          <p className="truncate font-mono text-[11px] text-muted">
                            {pill.handle}
                          </p>
                        </div>
                      </div>

                      <p className="mt-3 text-xs leading-relaxed text-foreground/90">
                        {pill.bio}
                      </p>

                      <p className="mt-2.5 border-t border-border pt-2.5 font-mono text-[11px] text-muted">
                        {pill.meta}
                      </p>
                    </>
                  )}
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        );
      })}
    </div>
  );
}
