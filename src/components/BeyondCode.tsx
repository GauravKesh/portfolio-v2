import { ArrowUpRight, GitPullRequest, Users } from "lucide-react";
import { clubsData, openSourceData } from "@/data/portfolio";
import { Reveal } from "./Reveal";

function parseHighlightStat(highlight: string, fallbackValue: string) {
  const match = highlight.match(/^(\d+\+?)\s+(.*)$/);
  if (!match) return { value: fallbackValue, label: highlight };
  return { value: match[1], label: match[2] };
}

export function BeyondCode() {
  const club = clubsData[0];
  const stat1 = club?.highlights?.[0]
    ? parseHighlightStat(club.highlights[0], "10+")
    : { value: "10+", label: "workshops and hackathons" };
  const stat2 = club?.highlights?.[1]
    ? parseHighlightStat(club.highlights[1], "80+")
    : { value: "80+", label: "students mentored" };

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
        {club ? (
          <Reveal delay={0.04}>
            <div className="bento-tile grid grid-cols-1 gap-6 p-6 sm:p-8 lg:grid-cols-12 lg:items-center">
              <div className="lg:col-span-7">
                <div className="flex items-center gap-3">
                  <span className="inline-flex h-9 w-9 items-center justify-center rounded-[10px] border border-border bg-raised text-accent-text">
                    <Users className="h-4 w-4" aria-hidden="true" />
                  </span>
                  <span className="rounded-[8px] border border-border bg-raised px-2.5 py-1 font-mono text-xs text-muted">
                    {club.period}
                  </span>
                </div>

                <h3 className="mt-4 text-2xl font-bold tracking-[-0.02em] text-foreground sm:text-3xl">
                  {club.name}
                </h3>
                <p className="mt-1 text-sm text-muted sm:text-base">
                  {club.role} — {club.description}
                </p>
              </div>

              <div className="grid grid-cols-2 gap-3 lg:col-span-5">
                <div className="rounded-[12px] border border-border bg-raised p-4 sm:p-5">
                  <p className="font-display text-4xl font-bold tracking-[-0.03em] text-accent-text sm:text-5xl">
                    {stat1.value}
                  </p>
                  <p className="mt-1 font-mono text-xs text-muted">
                    {stat1.label}
                  </p>
                </div>

                <div className="rounded-[12px] border border-border bg-raised p-4 sm:p-5">
                  <p className="font-display text-4xl font-bold tracking-[-0.03em] text-foreground sm:text-5xl">
                    {stat2.value}
                  </p>
                  <p className="mt-1 font-mono text-xs text-muted">
                    {stat2.label}
                  </p>
                </div>
              </div>
            </div>
          </Reveal>
        ) : null}

        {/* Open Source Tiles */}
        <Reveal delay={0.08}>
          <div className="grid grid-cols-1 gap-3 md:grid-cols-3 lg:grid-cols-12">
            {openSourceData.map((item) => {
              const href = item.links?.pr || item.links?.repo || "#beyond";
              const linkLabel = item.links?.pr ? "View PR" : "View repo";
              const detail = item.contributions[0] || item.description;

              return (
                <a
                  key={item.organization}
                  href={href}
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
                      {item.organization}
                    </h3>
                    <p className="mt-1 font-mono text-xs text-muted">
                      {item.role} · {item.period}
                    </p>
                    <p className="mt-3 text-sm text-foreground/90">{detail}</p>
                  </div>

                  <p className="mt-5 font-mono text-xs text-accent-text">
                    {linkLabel} ↗
                  </p>
                </a>
              );
            })}
          </div>
        </Reveal>
      </div>
    </section>
  );
}
