import { NextResponse } from "next/server";
import { siteConfig } from "@/data/portfolio";

const GITHUB_USERNAME = siteConfig.handles.github;
const PROFILE_URL = `https://github.com/${GITHUB_USERNAME}`;

export interface ContributionDay {
  date: string;
  count: number | null;
  level: 0 | 1 | 2 | 3 | 4;
}

export interface ContributionWeek {
  days: (ContributionDay | null)[];
}

const LEVEL_MAP: Record<string, 0 | 1 | 2 | 3 | 4> = {
  NONE: 0,
  FIRST_QUARTILE: 1,
  SECOND_QUARTILE: 2,
  THIRD_QUARTILE: 3,
  FOURTH_QUARTILE: 4,
};

function groupDaysIntoWeeks(days: ContributionDay[]): ContributionWeek[] {
  if (days.length === 0) return [];

  const sorted = [...days].sort((a, b) => a.date.localeCompare(b.date));
  const weeks: ContributionWeek[] = [];

  const firstDayOfWeek = new Date(`${sorted[0].date}T00:00:00Z`).getUTCDay();
  let currentWeek: (ContributionDay | null)[] = Array.from(
    { length: firstDayOfWeek },
    () => null
  );

  for (const day of sorted) {
    currentWeek.push(day);
    if (currentWeek.length === 7) {
      weeks.push({ days: currentWeek });
      currentWeek = [];
    }
  }

  if (currentWeek.length > 0) {
    while (currentWeek.length < 7) {
      currentWeek.push(null);
    }
    weeks.push({ days: currentWeek });
  }

  return weeks;
}

async function fetchViaGraphQL(token: string) {
  const query = `
    query($login: String!) {
      user(login: $login) {
        contributionsCollection {
          contributionCalendar {
            totalContributions
            weeks {
              contributionDays {
                date
                contributionCount
                contributionLevel
              }
            }
          }
        }
      }
    }
  `;

  const res = await fetch("https://api.github.com/graphql", {
    method: "POST",
    headers: {
      Authorization: `Bearer ${token}`,
      "Content-Type": "application/json",
      "User-Agent": "gkrcoder-portfolio",
    },
    body: JSON.stringify({ query, variables: { login: GITHUB_USERNAME } }),
    next: { revalidate: 3600 },
  });

  if (!res.ok) return null;

  const payload = (await res.json()) as {
    data?: {
      user?: {
        contributionsCollection?: {
          contributionCalendar?: {
            totalContributions?: number;
            weeks?: Array<{
              contributionDays?: Array<{
                date: string;
                contributionCount: number;
                contributionLevel: string;
              }>;
            }>;
          };
        };
      };
    };
  };

  const calendar =
    payload.data?.user?.contributionsCollection?.contributionCalendar;
  if (!calendar?.weeks?.length) return null;

  const weeks: ContributionWeek[] = calendar.weeks.map((week) => {
    const padded: (ContributionDay | null)[] = (week.contributionDays ?? []).map(
      (day) => ({
        date: day.date,
        count: day.contributionCount,
        level: LEVEL_MAP[day.contributionLevel] ?? 0,
      })
    );
    while (padded.length < 7) {
      padded.push(null);
    }
    return { days: padded };
  });

  return {
    totalContributions: calendar.totalContributions ?? 0,
    weeks,
  };
}

async function fetchViaPublicCalendar() {
  const res = await fetch(
    `https://github.com/users/${GITHUB_USERNAME}/contributions`,
    {
      headers: {
        Accept: "text/html",
        "User-Agent": "gkrcoder-portfolio",
      },
      next: { revalidate: 3600 },
    }
  );

  if (!res.ok) return null;
  const html = await res.text();

  // Extract tooltip text keyed by td id, e.g. <tool-tip ... for="contribution-day-component-0-0">3 contributions on...</tool-tip>
  const tooltipCounts = new Map<string, number>();
  const tooltipRegex =
    /<tool-tip[^>]*for=["']([^"']+)["'][^>]*>([\s\S]*?)<\/tool-tip>/gi;
  let tipMatch: RegExpExecArray | null;
  while ((tipMatch = tooltipRegex.exec(html)) !== null) {
    const targetId = tipMatch[1];
    const body = tipMatch[2].trim();
    if (/no contributions/i.test(body)) {
      tooltipCounts.set(targetId, 0);
    } else {
      const countMatch = body.match(/(\d+)\s+contribution/i);
      if (countMatch) {
        tooltipCounts.set(targetId, Number.parseInt(countMatch[1], 10));
      }
    }
  }

  // Parse all contribution day cells regardless of attribute ordering
  const days: ContributionDay[] = [];
  const tdRegex = /<td\b([^>]*)>/gi;
  let tdMatch: RegExpExecArray | null;
  while ((tdMatch = tdRegex.exec(html)) !== null) {
    const attrs = tdMatch[1];
    const dateMatch = attrs.match(/data-date=["'](\d{4}-\d{2}-\d{2})["']/i);
    const levelMatch = attrs.match(/data-level=["']([0-4])["']/i);
    if (!dateMatch || !levelMatch) continue;

    const idMatch = attrs.match(/\bid=["']([^"']+)["']/i);
    const count = idMatch ? (tooltipCounts.get(idMatch[1]) ?? null) : null;
    const rawLevel = Number.parseInt(levelMatch[1], 10);
    const level = (rawLevel >= 0 && rawLevel <= 4 ? rawLevel : 0) as
      | 0
      | 1
      | 2
      | 3
      | 4;

    days.push({
      date: dateMatch[1],
      count,
      level,
    });
  }

  if (days.length === 0) return null;

  let totalContributions: number | null = null;
  const totalMatch = html.match(
    /([\d,]+)\s+contributions?\s+in\s+the\s+last\s+year/i
  );
  if (totalMatch) {
    totalContributions = Number.parseInt(totalMatch[1].replace(/,/g, ""), 10);
  } else {
    const summed = days.reduce((acc, d) => acc + (d.count ?? 0), 0);
    if (summed > 0) totalContributions = summed;
  }

  return {
    totalContributions,
    weeks: groupDaysIntoWeeks(days),
  };
}

export async function GET() {
  try {
    const token = process.env.GITHUB_TOKEN;
    const calendar = token
      ? (await fetchViaGraphQL(token)) ?? (await fetchViaPublicCalendar())
      : await fetchViaPublicCalendar();

    if (!calendar || calendar.weeks.length === 0) {
      return NextResponse.json({
        connected: true,
        live: false,
        username: GITHUB_USERNAME,
        url: PROFILE_URL,
        totalContributions: null,
        weeks: [],
      });
    }

    return NextResponse.json({
      connected: true,
      live: true,
      username: GITHUB_USERNAME,
      url: PROFILE_URL,
      totalContributions: calendar.totalContributions,
      weeks: calendar.weeks,
    });
  } catch {
    return NextResponse.json({
      connected: true,
      live: false,
      username: GITHUB_USERNAME,
      url: PROFILE_URL,
      totalContributions: null,
      weeks: [],
    });
  }
}
