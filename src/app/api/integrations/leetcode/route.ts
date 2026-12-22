import { NextResponse } from "next/server";
import { siteConfig } from "@/data/portfolio";

const LEETCODE_USERNAME = siteConfig.handles.leetcode;
const PROFILE_URL = `https://leetcode.com/u/${LEETCODE_USERNAME}/`;

const QUERY = `
  query userProfile($username: String!) {
    matchedUser(username: $username) {
      username
      profile {
        ranking
      }
      submitStatsGlobal {
        acSubmissionNum {
          difficulty
          count
        }
      }
    }
  }
`;

interface AcStat {
  difficulty: string;
  count: number;
}

export async function GET() {
  try {
    const res = await fetch("https://leetcode.com/graphql", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Referer: "https://leetcode.com",
      },
      body: JSON.stringify({
        query: QUERY,
        variables: { username: LEETCODE_USERNAME },
      }),
      next: { revalidate: 3600 },
    });

    if (!res.ok) {
      return NextResponse.json({
        connected: true,
        live: false,
        username: LEETCODE_USERNAME,
        url: PROFILE_URL,
      });
    }

    const json = (await res.json()) as {
      data?: {
        matchedUser?: {
          username?: string;
          profile?: { ranking?: number };
          submitStatsGlobal?: { acSubmissionNum?: AcStat[] };
        };
      };
    };

    const user = json.data?.matchedUser;
    const stats = user?.submitStatsGlobal?.acSubmissionNum;
    if (!user || !stats) {
      return NextResponse.json({
        connected: true,
        live: false,
        username: LEETCODE_USERNAME,
        url: PROFILE_URL,
      });
    }

    const byDiff = new Map(stats.map((s) => [s.difficulty, s.count]));
    return NextResponse.json({
      connected: true,
      live: true,
      username: user.username ?? LEETCODE_USERNAME,
      url: PROFILE_URL,
      ranking: user.profile?.ranking ?? null,
      totalSolved: byDiff.get("All") ?? 0,
      easySolved: byDiff.get("Easy") ?? 0,
      mediumSolved: byDiff.get("Medium") ?? 0,
      hardSolved: byDiff.get("Hard") ?? 0,
    });
  } catch {
    return NextResponse.json({
      connected: true,
      live: false,
      username: LEETCODE_USERNAME,
      url: PROFILE_URL,
    });
  }
}
