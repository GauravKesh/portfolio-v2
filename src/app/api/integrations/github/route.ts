import { NextResponse } from "next/server";
import { siteConfig } from "@/data/portfolio";

const GITHUB_USERNAME = siteConfig.handles.github;
const PROFILE_URL = `https://github.com/${GITHUB_USERNAME}`;

export async function GET() {
  const headers: Record<string, string> = {
    Accept: "application/vnd.github+json",
    "User-Agent": "gkrcoder-portfolio",
  };
  if (process.env.GITHUB_TOKEN) {
    headers.Authorization = `Bearer ${process.env.GITHUB_TOKEN}`;
  }

  try {
    const [userRes, reposRes] = await Promise.all([
      fetch(`https://api.github.com/users/${GITHUB_USERNAME}`, {
        headers,
        next: { revalidate: 3600 },
      }),
      fetch(
        `https://api.github.com/users/${GITHUB_USERNAME}/repos?sort=pushed&per_page=1`,
        {
          headers,
          next: { revalidate: 3600 },
        }
      ),
    ]);

    if (!userRes.ok) {
      return NextResponse.json({
        connected: true,
        live: false,
        username: GITHUB_USERNAME,
        url: PROFILE_URL,
      });
    }

    const user = (await userRes.json()) as {
      public_repos?: number;
      followers?: number;
      following?: number;
      bio?: string | null;
    };

    let latestRepo: { name: string; url: string } | null = null;
    if (reposRes.ok) {
      const repos = (await reposRes.json()) as Array<{
        name?: string;
        html_url?: string;
      }>;
      if (repos[0]?.name && repos[0]?.html_url) {
        latestRepo = { name: repos[0].name, url: repos[0].html_url };
      }
    }

    return NextResponse.json({
      connected: true,
      live: true,
      username: GITHUB_USERNAME,
      url: PROFILE_URL,
      publicRepos: user.public_repos ?? 0,
      followers: user.followers ?? 0,
      following: user.following ?? 0,
      bio: user.bio ?? null,
      latestRepo,
    });
  } catch {
    return NextResponse.json({
      connected: true,
      live: false,
      username: GITHUB_USERNAME,
      url: PROFILE_URL,
    });
  }
}
