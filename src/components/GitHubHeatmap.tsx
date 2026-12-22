"use client";

import { useEffect, useMemo, useState } from "react";
import { ArrowUpRight, TrendingUp, Trophy } from "lucide-react";
import type {
  ContributionDay,
  ContributionWeek,
} from "@/app/api/integrations/github/contributions/route";
import { siteConfig } from "@/data/portfolio";
import { GitHubIcon } from "./SocialIcons";

export interface GitHubProfileSummary {
  live: boolean;
  username: string;
  url: string;
  publicRepos?: number;
  followers?: number;
  following?: number;
  latestRepo?: { name: string; url: string } | null;
}

interface HeatmapResponse {
  connected: boolean;
  live: boolean;
  username: string;
  url: string;
  totalContributions: number | null;
  weeks: ContributionWeek[];
}

const HEAT_STYLE: Record<0 | 1 | 2 | 3 | 4, string> = {
  0: "var(--heat-0)",
  1: "var(--heat-1)",
  2: "var(--heat-2)",
  3: "var(--heat-3)",
  4: "var(--heat-4)",
};

const LEVEL_LABEL: Record<0 | 1 | 2 | 3 | 4, string> = {
  0: "No activity",
  1: "Light activity",
  2: "Moderate activity",
  3: "High activity",
  4: "Peak activity",
};

const DAY_LABELS = ["", "Mon", "", "Wed", "", "Fri", ""] as const;

const MONTH_FORMATTER = new Intl.DateTimeFormat("en-US", {
  month: "short",
  timeZone: "UTC",
});

const SHORT_DATE_FORMATTER = new Intl.DateTimeFormat("en-US", {
  month: "short",
  day: "numeric",
  timeZone: "UTC",
});

const DATE_FORMATTER = new Intl.DateTimeFormat("en-US", {
  month: "short",
  day: "numeric",
  year: "numeric",
  timeZone: "UTC",
});

function isDayActive(day: ContributionDay): boolean {
  if (typeof day.count === "number") return day.count > 0;
  return day.level > 0;
}

export function GitHubHeatmap({ github }: { github?: GitHubProfileSummary }) {
  const [data, setData] = useState<HeatmapResponse | null>(null);
  const [loading, setLoading] = useState(true);
  const [activeDay, setActiveDay] = useState<ContributionDay | null>(null);

  useEffect(() => {
    let active = true;
    fetch("/api/integrations/github/contributions")
      .then((res) => (res.ok ? res.json() : null))
      .then((payload: HeatmapResponse | null) => {
        if (active && payload) {
          setData(payload);
        }
      })
      .catch(() => undefined)
      .finally(() => {
        if (active) setLoading(false);
      });

    return () => {
      active = false;
    };
  }, []);

  const monthLabels = useMemo(() => {
    if (!data?.weeks?.length) return [];
    let lastMonth = "";
    return data.weeks.map((week, idx) => {
      const firstValidDay = week.days.find(Boolean);
      if (!firstValidDay) return "";
      const month = MONTH_FORMATTER.format(
        new Date(`${firstValidDay.date}T00:00:00Z`)
      );
      if (month !== lastMonth && idx > 0) {
        lastMonth = month;
        return month;
      }
      if (idx === 0) {
        lastMonth = month;
        return month;
      }
      return "";
    });
  }, [data?.weeks]);

  const metrics = useMemo(() => {
    if (!data?.weeks?.length) return null;
    const days = data.weeks
      .flatMap((week) => week.days)
      .filter((day): day is ContributionDay => Boolean(day))
      .sort((a, b) => a.date.localeCompare(b.date));

    if (days.length === 0) return null;

    let activeDays = 0;
    let longestStreak = 0;
    let runningStreak = 0;
    let summedCount = 0;
    let peakDay: ContributionDay | null = null;

    for (const day of days) {
      if (isDayActive(day)) {
        activeDays += 1;
        runningStreak += 1;
        if (runningStreak > longestStreak) longestStreak = runningStreak;
      } else {
        runningStreak = 0;
      }

      if (typeof day.count === "number") {
        summedCount += day.count;
        if (peakDay === null || day.count > (peakDay.count ?? 0)) {
          peakDay = day;
        }
      }
    }

    const totalForAvg =
      typeof data.totalContributions === "number"
        ? data.totalContributions
        : summedCount;
    const weeklyAvg = Math.round(
      totalForAvg / Math.max(data.weeks.length, 1)
    );

    return {
      activeDays,
      totalDays: days.length,
      longestStreak,
      weeklyAvg,
      peakDay,
    };
  }, [data?.totalContributions, data?.weeks]);

  const activeText = useMemo(() => {
    if (!activeDay) return "Hover or tap a day to inspect activity";
    const formattedDate = DATE_FORMATTER.format(
      new Date(`${activeDay.date}T00:00:00Z`)
    );
    if (typeof activeDay.count === "number") {
      const noun = activeDay.count === 1 ? "contribution" : "contributions";
      return `${activeDay.count} ${noun} on ${formattedDate}`;
    }
    return `${LEVEL_LABEL[activeDay.level]} on ${formattedDate}`;
  }, [activeDay]);

  const profileUrl =
    github?.url ??
    data?.url ??
    `https://github.com/${siteConfig.handles.github}`;
  const username =
    github?.username ?? data?.username ?? siteConfig.handles.github;
  const weekCount = data?.weeks?.length || 53;

  return (
    <div className="bento-tile p-6 lg:col-span-12">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-3">
          <span className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-[10px] border border-border bg-raised text-accent-text">
            <GitHubIcon className="h-4 w-4" />
          </span>
          <div>
            <div className="flex flex-wrap items-center gap-2">
              <p className="text-sm font-bold text-foreground">GitHub</p>
              <span className="font-mono text-[11px] text-muted">
                @{username}
              </span>
            </div>
            <p className="font-mono text-[11px] text-muted">
              {github?.live ? (
                <>
                  {github.publicRepos} repos · {github.followers} followers
                  {github.latestRepo ? (
                    <>
                      {" "}
                      · latest{" "}
                      <a
                        href={github.latestRepo.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-accent-text hover:underline"
                      >
                        {github.latestRepo.name} ↗
                      </a>
                    </>
                  ) : null}
                </>
              ) : (
                "Open-source & systems repositories"
              )}
            </p>
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          {data?.live && typeof data.totalContributions === "number" ? (
            <span className="inline-flex items-center gap-1.5 rounded-full border border-border bg-raised px-3 py-1 font-mono text-[11px] text-foreground">
              <span
                aria-hidden="true"
                className="h-1.5 w-1.5 rounded-full bg-accent"
              />
              {data.totalContributions.toLocaleString()} contributions in the
              last year
            </span>
          ) : null}

          <div
            aria-hidden="true"
            className="hidden items-center gap-1.5 rounded-full border border-border bg-raised px-3 py-1 font-mono text-[10px] text-muted sm:inline-flex"
          >
            <span>Less</span>
            {([0, 1, 2, 3, 4] as const).map((lvl) => (
              <span
                key={lvl}
                className="h-2.5 w-2.5 rounded-[2px]"
                style={{ backgroundColor: HEAT_STYLE[lvl] }}
              />
            ))}
            <span>More</span>
          </div>

          <a
            href={profileUrl}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Open GitHub profile"
            className="inline-flex h-8 w-8 items-center justify-center rounded-full border border-border bg-raised text-muted transition-colors hover:border-accent hover:bg-accent hover:text-accent-ink focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent"
          >
            <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
          </a>
        </div>
      </div>

      {loading ? (
        <div
          aria-label="Loading GitHub contribution heatmap"
          className="mt-5 grid grid-cols-1 gap-4 lg:grid-cols-12"
        >
          <div className="overflow-x-auto pb-1 lg:col-span-9">
            <div className="inline-flex gap-1">
              {Array.from({ length: 52 }).map((_, wIdx) => (
                <div key={wIdx} className="flex flex-col gap-1">
                  {Array.from({ length: 7 }).map((__, dIdx) => (
                    <span
                      key={dIdx}
                      className="h-3 w-3 animate-pulse rounded-[3px] bg-raised"
                    />
                  ))}
                </div>
              ))}
            </div>
          </div>
          <div className="grid grid-cols-2 gap-2.5 lg:col-span-3">
            {Array.from({ length: 4 }).map((_, i) => (
              <div
                key={i}
                className="h-[68px] animate-pulse rounded-[12px] bg-raised"
              />
            ))}
          </div>
        </div>
      ) : data?.live && data.weeks.length > 0 ? (
        <div className="mt-5 grid grid-cols-1 gap-5 lg:grid-cols-12 lg:items-center">
          {/* Fluid Full-Width Contribution Calendar (9 cols) */}
          <div className="min-w-0 lg:col-span-9">
            <div className="overflow-x-auto pb-2 lg:overflow-visible lg:pb-0">
              <div className="flex min-w-[660px] gap-2 lg:min-w-0">
                {/* Day labels (Mon / Wed / Fri) */}
                <div
                  aria-hidden="true"
                  className="flex shrink-0 flex-col justify-between pb-0.5 pt-5 font-mono text-[10px] leading-none text-muted"
                >
                  {DAY_LABELS.map((label, idx) => (
                    <span key={idx} className="flex h-3 items-center">
                      {label}
                    </span>
                  ))}
                </div>

                {/* Month header + 53-week fluid CSS Grid */}
                <div className="min-w-0 flex-1">
                  <div
                    className="mb-1.5 grid gap-[3px] font-mono text-[10px] text-muted"
                    style={{
                      gridTemplateColumns: `repeat(${weekCount}, minmax(0, 1fr))`,
                    }}
                  >
                    {data.weeks.map((_, wIdx) => (
                      <span
                        key={wIdx}
                        className="overflow-visible whitespace-nowrap"
                      >
                        {monthLabels[wIdx]}
                      </span>
                    ))}
                  </div>

                  <div
                    role="grid"
                    aria-label={`GitHub contributions heatmap for ${username}`}
                    className="grid gap-[3px]"
                    style={{
                      gridTemplateColumns: `repeat(${weekCount}, minmax(0, 1fr))`,
                    }}
                    onMouseLeave={() => setActiveDay(null)}
                  >
                    {data.weeks.map((week, wIdx) => (
                      <div
                        key={wIdx}
                        role="row"
                        className="flex flex-col gap-[3px]"
                      >
                        {week.days.map((day, dIdx) =>
                          day ? (
                            <button
                              key={day.date}
                              type="button"
                              role="gridcell"
                              aria-label={
                                typeof day.count === "number"
                                  ? `${day.count} contributions on ${day.date}`
                                  : `${LEVEL_LABEL[day.level]} on ${day.date}`
                              }
                              onMouseEnter={() => setActiveDay(day)}
                              onFocus={() => setActiveDay(day)}
                              onClick={() => setActiveDay(day)}
                              className="aspect-square w-full rounded-[3px] transition-transform duration-100 hover:scale-125 focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-accent"
                              style={{ backgroundColor: HEAT_STYLE[day.level] }}
                            />
                          ) : (
                            <span
                              key={`empty-${wIdx}-${dIdx}`}
                              aria-hidden="true"
                              className="aspect-square w-full"
                            />
                          )
                        )}
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>

            <div className="mt-2.5 flex flex-wrap items-center justify-between gap-2 font-mono text-[11px] text-muted">
              <span>{activeText}</span>
              <a
                href={profileUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="transition-colors hover:text-accent-text"
              >
                github.com/{username} ↗
              </a>
            </div>
          </div>

          {/* Real Computed Activity Metrics Panel (3 cols) */}
          {metrics ? (
            <div className="grid grid-cols-2 gap-2.5 lg:col-span-3">
              <div className="rounded-[14px] border border-border bg-raised p-3.5">
                <div className="flex items-center justify-between font-mono text-[10px] text-muted">
                  <span>Weekly avg</span>
                  <TrendingUp
                    className="h-3.5 w-3.5 text-accent-text"
                    aria-hidden="true"
                  />
                </div>
                <p className="mt-1.5 font-display text-2xl font-bold tracking-[-0.03em] text-foreground">
                  {metrics.weeklyAvg}
                  <span className="ml-1 font-mono text-[11px] font-normal text-muted">
                    /wk
                  </span>
                </p>
              </div>

              <div className="rounded-[14px] border border-border bg-raised p-3.5">
                <div className="flex items-center justify-between font-mono text-[10px] text-muted">
                  <span>Best streak</span>
                  <Trophy className="h-3.5 w-3.5 text-accent-text" aria-hidden="true" />
                </div>
                <p className="mt-1.5 font-display text-2xl font-bold tracking-[-0.03em] text-foreground">
                  {metrics.longestStreak}d
                </p>
              </div>

              <div className="rounded-[14px] border border-border bg-raised p-3.5">
                <p className="font-mono text-[10px] text-muted">Active days</p>
                <p className="mt-1.5 font-display text-2xl font-bold tracking-[-0.03em] text-accent-text">
                  {metrics.activeDays}
                  <span className="ml-1 font-mono text-[11px] font-normal text-muted">
                    /{metrics.totalDays}
                  </span>
                </p>
              </div>

              <div className="rounded-[14px] border border-border bg-raised p-3.5">
                <p className="font-mono text-[10px] text-muted">Peak day</p>
                {metrics.peakDay && typeof metrics.peakDay.count === "number" ? (
                  <>
                    <p className="mt-1.5 font-display text-2xl font-bold tracking-[-0.03em] text-foreground">
                      {metrics.peakDay.count}
                    </p>
                    <p className="font-mono text-[10px] text-muted">
                      {SHORT_DATE_FORMATTER.format(
                        new Date(`${metrics.peakDay.date}T00:00:00Z`)
                      )}
                    </p>
                  </>
                ) : (
                  <p className="mt-1.5 font-display text-xl font-bold text-foreground">
                    —
                  </p>
                )}
              </div>
            </div>
          ) : null}
        </div>
      ) : (
        <div className="mt-5 flex flex-wrap items-center justify-between gap-3 rounded-[14px] border border-border bg-raised px-4 py-3">
          <p className="font-mono text-xs text-muted">
            Live contribution graph is temporarily unavailable. View full
            activity directly on GitHub.
          </p>
          <a
            href={profileUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 font-mono text-xs font-medium text-accent-text hover:underline"
          >
            github.com/{username}
            <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
          </a>
        </div>
      )}
    </div>
  );
}
