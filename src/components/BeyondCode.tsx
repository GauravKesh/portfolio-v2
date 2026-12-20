import { ArrowUpRight, GitPullRequest, Users } from "lucide-react";
import { clubsData } from "@/data/portfolio";
import { Reveal } from "./Reveal";

const OPEN_SOURCE_TILES = [
  {
    org: "Express.js",
    role: "Contributor",
    period: "Aug 2025",
    detail: "Improved req.is() docs",
    linkLabel: "View PR",
    url: "https://github.com/expressjs/expressjs.com/pull/2042",
  },
  {
    org: "GirlScript Summer of Code",
    role: "Mentor",
    period: "2024",
    detail: "Reviewed and merged 10+ PRs",
    linkLabel: "View repo",
    url: "https://github.com/iamkanhaiyakumar/ai-content-generator",
  },
  {
    org: "Social Winter of Code",
    role: "Mentor",
    period: "2024",
    detail: "Led contributor support and PR reviews",
    linkLabel: "View repo",
    url: "https://github.com/iamkanhaiyakumar/ai-content-generator",
  },
] as const;

export function BeyondCode() {
  return (
    <section id="beyond" className="scroll-mt-24 px-4 py-12 sm:px-6 md:py-24">
      <div className="mx-auto max-w-[1240px] space-y-3">
        <Reveal>
          <div className="mb-6 sm:mb-8">
            <h2 className="text-3xl font-bold tracking-[-0.03em] text-foreground sm:text-5xl lg:text-6xl">
              Beyond the code
            </h2>
          </div>
        </Reveal>

        {/* Full-Width Leadership Tile (12 cols) */}
        <Reveal delay={0.04}>
          <div className="bento-tile grid grid-cols-1 gap-6 p-6 sm:p-8 lg:grid-cols-12 lg:items-center">
            <div className="lg:col-span-7">
              <div className="flex items-center gap-3">
                <span className="inline-flex h-9 w-9 items-center justify-center rounded-[10px] border border-border bg-raised text-accent-text">
                  <Users className="h-4 w-4" aria-hidden="true" />
                </span>
                <span className="rounded-[8px] border border-border bg-raised px-2.5 py-1 font-mono text-xs text-muted">
                  {clubsData[0]?.period ?? "2025 to 2026"}
                </span>
              </div>

              <h3 className="mt-4 text-2xl font-bold tracking-[-0.02em] text-foreground sm:text-3xl">
                Google Developer Groups On Campus
              </h3>
              <p className="mt-1 text-sm text-muted sm:text-base">
                Tech Lead — Led technical events and mentored students in AI,
                web, and embedded systems.
              </p>
            </div>

            <div className="grid grid-cols-2 gap-3 lg:col-span-5">
              <div className="rounded-[12px] border border-border bg-raised p-4 sm:p-5">
                <p className="font-display text-4xl font-bold tracking-[-0.03em] text-accent-text sm:text-5xl">
                  10+
                </p>
                <p className="mt-1 font-mono text-xs text-muted">
                  workshops and hackathons
                </p>
              </div>

              <div className="rounded-[12px] border border-border bg-raised p-4 sm:p-5">
                <p className="font-display text-4xl font-bold tracking-[-0.03em] text-foreground sm:text-5xl">
                  80+
                </p>
                <p className="mt-1 font-mono text-xs text-muted">
                  students mentored
                </p>
              </div>
            </div>
          </div>
        </Reveal>

        {/* Three Open Source Tiles (4 cols each) */}
        <Reveal delay={0.08}>
          <div className="grid grid-cols-1 gap-3 md:grid-cols-3 lg:grid-cols-12">
            {OPEN_SOURCE_TILES.map((item) => (
              <a
                key={item.org}
                href={item.url}
                target="_blank"
                rel="noopener noreferrer"
                className="bento-tile group flex flex-col justify-between p-6 transition-all duration-200 hover:-translate-y-0.5 hover:border-border-hover focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent lg:col-span-4"
              >
                <div>
                  <div className="flex items-center justify-between gap-2">
                    <span className="inline-flex h-8 w-8 items-center justify-center rounded-[10px] border border-border bg-raised text-accent-text">
                      <GitPullRequest className="h-4 w-4" aria-hidden="true" />
                    </span>
                    <span className="inline-flex h-8 w-8 items-center justify-center rounded-full border border-border bg-raised text-muted transition-colors group-hover:border-btn-border group-hover:bg-btn group-hover:text-btn-ink">
                      <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                    </span>
                  </div>

                  <h3 className="mt-4 text-lg font-bold tracking-[-0.02em] text-foreground">
                    {item.org}
                  </h3>
                  <p className="mt-1 font-mono text-xs text-muted">
                    {item.role} · {item.period}
                  </p>
                  <p className="mt-3 text-sm text-foreground/90">
                    {item.detail}
                  </p>
                </div>

                <p className="mt-5 font-mono text-xs text-accent-text">
                  {item.linkLabel} ↗
                </p>
              </a>
            ))}
          </div>
        </Reveal>
      </div>
    </section>
  );
}
