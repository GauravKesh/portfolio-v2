"use client";

import { useEffect, useState } from "react";
import { ArrowUpRight, Code2, Disc3 } from "lucide-react";
import { codingProfilesData, siteConfig } from "@/data/portfolio";
import { GitHubHeatmap, type GitHubProfileSummary } from "./GitHubHeatmap";

interface LeetCodeState {
  live: boolean;
  username: string;
  url: string;
  ranking?: number | null;
  totalSolved?: number;
  easySolved?: number;
  mediumSolved?: number;
  hardSolved?: number;
}

type GitHubState = GitHubProfileSummary;

interface SpotifyState {
  configured: boolean;
  isPlaying: boolean;
  title?: string;
  artist?: string;
  album?: string;
  albumImageUrl?: string | null;
  songUrl?: string | null;
}

function LeetCodeMark() {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={1.8}
      strokeLinecap="round"
      strokeLinejoin="round"
      className="h-4 w-4"
      aria-hidden="true"
    >
      <path d="M12 13h7.5" />
      <path d="M9.424 7.268l4.999 -4.999" />
      <path d="M16.633 16.644l-2.402 2.415a3.189 3.189 0 0 1 -4.524 0l-3.77 -3.787a3.223 3.223 0 0 1 0 -4.544l3.77 -3.787a3.189 3.189 0 0 1 4.524 0l2.302 2.313" />
    </svg>
  );
}

function SpotifyMark() {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={1.8}
      strokeLinecap="round"
      strokeLinejoin="round"
      className="h-4 w-4"
      aria-hidden="true"
    >
      <circle cx="12" cy="12" r="9" />
      <path d="M8 11.973c2.5 -1.473 5.5 -.973 7.5 .527" />
      <path d="M9 15c1.5 -1 4 -1 5 .5" />
      <path d="M7 9c2 -1 6 -2 10 .5" />
    </svg>
  );
}

export function LiveConnections() {
  const [leetcode, setLeetcode] = useState<LeetCodeState>({
    live: false,
    username: siteConfig.handles.leetcode,
    url:
      codingProfilesData.find((p) => p.name === "LeetCode")?.url ??
      `https://leetcode.com/u/${siteConfig.handles.leetcode}/`,
  });
  const [github, setGithub] = useState<GitHubState>({
    live: false,
    username: siteConfig.handles.github,
    url: `https://github.com/${siteConfig.handles.github}`,
  });
  const [spotify, setSpotify] = useState<SpotifyState>({
    configured: false,
    isPlaying: false,
  });

  useEffect(() => {
    let active = true;

    fetch("/api/integrations/leetcode")
      .then((r) => (r.ok ? r.json() : null))
      .then((data: LeetCodeState | null) => {
        if (active && data?.url) setLeetcode(data);
      })
      .catch(() => undefined);

    fetch("/api/integrations/github")
      .then((r) => (r.ok ? r.json() : null))
      .then((data: GitHubState | null) => {
        if (active && data?.url) setGithub(data);
      })
      .catch(() => undefined);

    fetch("/api/integrations/spotify")
      .then((r) => (r.ok ? r.json() : null))
      .then((data: SpotifyState | null) => {
        if (active && data) setSpotify(data);
      })
      .catch(() => undefined);

    return () => {
      active = false;
    };
  }, []);

  const extraProfiles = codingProfilesData.filter(
    (p) => p.name !== "LeetCode"
  );

  const easy = leetcode.easySolved ?? 0;
  const medium = leetcode.mediumSolved ?? 0;
  const hard = leetcode.hardSolved ?? 0;
  const totalBreakdown = Math.max(easy + medium + hard, 1);

  return (
    <div className="grid grid-cols-1 gap-3 lg:grid-cols-12">
      {/* LeetCode Connected Tile (4 cols) */}
      <a
        href={leetcode.url}
        target="_blank"
        rel="noopener noreferrer"
        className="bento-tile group flex flex-col justify-between p-6 transition-all duration-200 hover:-translate-y-0.5 hover:border-border-hover focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent lg:col-span-4"
      >
        <div className="flex items-center justify-between gap-2">
          <div className="flex items-center gap-2.5">
            <span className="inline-flex h-9 w-9 items-center justify-center rounded-[10px] border border-border bg-raised text-accent-text">
              <LeetCodeMark />
            </span>
            <div>
              <p className="text-sm font-bold text-foreground">LeetCode</p>
              <p className="font-mono text-[11px] text-muted">
                @{leetcode.username}
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2">
            <span className="inline-flex items-center gap-1.5 rounded-full border border-border bg-raised px-2.5 py-1 font-mono text-[11px] text-foreground">
              <span
                aria-hidden="true"
                className="h-1.5 w-1.5 rounded-full bg-accent"
              />
              Connected
            </span>
            <span className="inline-flex h-8 w-8 items-center justify-center rounded-full border border-border bg-raised text-muted transition-colors group-hover:border-accent group-hover:bg-accent group-hover:text-accent-ink">
              <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
            </span>
          </div>
        </div>

        {leetcode.live && typeof leetcode.totalSolved === "number" ? (
          <div className="mt-5 space-y-3">
            <div className="flex items-baseline justify-between">
              <p className="font-display text-4xl font-bold tracking-[-0.03em] text-accent-text">
                {leetcode.totalSolved}
              </p>
              <p className="font-mono text-xs text-muted">
                {leetcode.ranking
                  ? `Rank #${leetcode.ranking.toLocaleString()}`
                  : "Problems solved"}
              </p>
            </div>

            <div
              aria-hidden="true"
              className="flex h-1.5 w-full overflow-hidden rounded-full bg-raised"
            >
              <span
                style={{ width: `${(easy / totalBreakdown) * 100}%` }}
                className="bg-emerald-400"
              />
              <span
                style={{ width: `${(medium / totalBreakdown) * 100}%` }}
                className="bg-amber-400"
              />
              <span
                style={{ width: `${(hard / totalBreakdown) * 100}%` }}
                className="bg-rose-400"
              />
            </div>

            <div className="flex items-center justify-between font-mono text-[11px] text-muted">
              <span>Easy {easy}</span>
              <span>Med {medium}</span>
              <span>Hard {hard}</span>
            </div>
          </div>
        ) : (
          <div className="mt-6">
            <p className="text-sm font-medium text-foreground">
              Algorithmic &amp; DSA profile linked
            </p>
            <p className="mt-1 font-mono text-xs text-muted">
              View live submissions and contest ratings ↗
            </p>
          </div>
        )}
      </a>

      {/* Spotify Tile (4 cols) */}
      <div className="bento-tile flex flex-col justify-between p-6 lg:col-span-4">
        <div className="flex items-center justify-between gap-2">
          <div className="flex items-center gap-2.5">
            <span className="inline-flex h-9 w-9 items-center justify-center rounded-[10px] border border-border bg-raised text-accent-text">
              <SpotifyMark />
            </span>
            <div>
              <p className="text-sm font-bold text-foreground">Spotify</p>
              <p className="font-mono text-[11px] text-muted">
                {spotify.configured && spotify.title
                  ? spotify.isPlaying
                    ? "Now playing"
                    : "Recently played"
                  : "Offline"}
              </p>
            </div>
          </div>

          <div
            aria-hidden="true"
            className="flex h-6 items-end gap-1 rounded-full border border-border bg-raised px-2.5 py-1.5"
          >
            <span
              className={
                "w-0.5 rounded-full bg-accent " +
                (spotify.isPlaying ? "h-3 animate-pulse" : "h-1.5 opacity-60")
              }
            />
            <span
              className={
                "w-0.5 rounded-full bg-accent " +
                (spotify.isPlaying
                  ? "h-3.5 animate-pulse [animation-delay:150ms]"
                  : "h-2.5 opacity-60")
              }
            />
            <span
              className={
                "w-0.5 rounded-full bg-accent " +
                (spotify.isPlaying
                  ? "h-2 animate-pulse [animation-delay:300ms]"
                  : "h-1.5 opacity-60")
              }
            />
          </div>
        </div>

        {spotify.configured && spotify.title ? (
          <a
            href={spotify.songUrl || "https://open.spotify.com"}
            target="_blank"
            rel="noopener noreferrer"
            className="group mt-5 flex items-center gap-3.5 rounded-[14px] border border-border bg-raised p-3 transition-colors hover:border-border-hover"
          >
            {spotify.albumImageUrl ? (
              // eslint-disable-next-line @next/next/no-img-element
              <img
                src={spotify.albumImageUrl}
                alt={spotify.album || spotify.title}
                className="h-12 w-12 shrink-0 rounded-[8px] object-cover"
              />
            ) : (
              <span className="inline-flex h-12 w-12 shrink-0 items-center justify-center rounded-[8px] border border-border bg-surface text-muted">
                <Disc3 className="h-5 w-5" aria-hidden="true" />
              </span>
            )}
            <div className="min-w-0 flex-1">
              <p className="truncate text-sm font-semibold text-foreground group-hover:text-accent-text">
                {spotify.title}
              </p>
              <p className="truncate font-mono text-xs text-muted">
                {spotify.artist}
              </p>
            </div>
            <ArrowUpRight
              className="h-4 w-4 shrink-0 text-muted group-hover:text-accent-text"
              aria-hidden="true"
            />
          </a>
        ) : (
          <div className="mt-5 flex items-center gap-3.5 rounded-[14px] border border-border bg-raised p-3">
            <span className="inline-flex h-12 w-12 shrink-0 items-center justify-center rounded-[8px] border border-border bg-surface text-muted">
              <Disc3 className="h-5 w-5" aria-hidden="true" />
            </span>
            <div className="min-w-0 flex-1">
              <p className="truncate text-sm font-semibold text-foreground">
                Nothing played so far
              </p>
              <p className="truncate font-mono text-xs text-muted">
                Not currently listening
              </p>
            </div>
          </div>
        )}
      </div>

      {/* Coding Profiles Tile (4 cols: CodeChef & Codolio) */}
      <div className="bento-tile flex flex-col justify-between p-6 lg:col-span-4">
        <div className="flex items-center justify-between gap-2">
          <div className="flex items-center gap-2.5">
            <span className="inline-flex h-9 w-9 items-center justify-center rounded-[10px] border border-border bg-raised text-accent-text">
              <Code2 className="h-4 w-4" aria-hidden="true" />
            </span>
            <div>
              <p className="text-sm font-bold text-foreground">
                Coding profiles
              </p>
              <p className="font-mono text-[11px] text-muted">
                @{siteConfig.handles.codechef}
              </p>
            </div>
          </div>

          <span className="rounded-full border border-border bg-raised px-2.5 py-1 font-mono text-[11px] text-muted">
            DSA &amp; CP
          </span>
        </div>

        <div className="mt-4 space-y-2">
          {extraProfiles.map((profile) => (
            <a
              key={profile.name}
              href={profile.url}
              target="_blank"
              rel="noopener noreferrer"
              className="group flex min-h-[44px] items-center justify-between rounded-[12px] border border-border bg-raised px-3.5 py-2 transition-colors hover:border-border-hover focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent"
            >
              <div>
                <p className="text-xs font-semibold text-foreground group-hover:text-accent-text">
                  {profile.name}
                </p>
                <p className="font-mono text-[10px] text-muted">
                  Competitive &amp; problem solving
                </p>
              </div>
              <span className="inline-flex h-7 w-7 items-center justify-center rounded-full border border-border bg-surface text-muted transition-colors group-hover:border-accent group-hover:bg-accent group-hover:text-accent-ink">
                <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
              </span>
            </a>
          ))}
        </div>
      </div>

      {/* Unified GitHub Tile: stats, latest repo & 52-week contributions heatmap (12 cols) */}
      <GitHubHeatmap github={github} />
    </div>
  );
}
