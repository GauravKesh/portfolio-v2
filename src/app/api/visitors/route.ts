import { NextResponse } from "next/server";
import { promises as fs } from "node:fs";
import os from "node:os";
import path from "node:path";

export const dynamic = "force-dynamic";

const VISITOR_KEY = "portfolio:visitors";
const LOCAL_FILE_PATH = path.join(
  os.tmpdir(),
  "gkrcoder-portfolio-visitors.json"
);

let inMemoryCount = 0;

function getOffset(): number {
  const parsed = Number.parseInt(process.env.VISITOR_COUNT_OFFSET ?? "0", 10);
  return Number.isFinite(parsed) && parsed > 0 ? parsed : 0;
}

function getRedisCredentials(): { url: string; token: string } | null {
  const url =
    process.env.UPSTASH_REDIS_REST_URL || process.env.KV_REST_API_URL;
  const token =
    process.env.UPSTASH_REDIS_REST_TOKEN || process.env.KV_REST_API_TOKEN;

  if (!url || !token) return null;
  return { url: url.replace(/\/+$/, ""), token };
}

async function queryRedis(command: "get" | "incr"): Promise<number | null> {
  const creds = getRedisCredentials();
  if (!creds) return null;

  try {
    const res = await fetch(`${creds.url}/${command}/${VISITOR_KEY}`, {
      method: command === "incr" ? "POST" : "GET",
      headers: {
        Authorization: `Bearer ${creds.token}`,
      },
      cache: "no-store",
    });

    if (!res.ok) return null;
    const data = (await res.json()) as { result?: number | string | null };
    const parsed = Number(data.result ?? 0);
    return Number.isFinite(parsed) ? parsed : 0;
  } catch {
    return null;
  }
}

async function readLocalCount(): Promise<number> {
  try {
    const raw = await fs.readFile(LOCAL_FILE_PATH, "utf8");
    const parsed = JSON.parse(raw) as { count?: number };
    if (typeof parsed.count === "number" && Number.isFinite(parsed.count)) {
      inMemoryCount = parsed.count;
      return parsed.count;
    }
  } catch {
    // File does not exist yet or is unreadable
  }
  return inMemoryCount;
}

async function incrementLocalCount(): Promise<number> {
  const current = await readLocalCount();
  const next = current + 1;
  inMemoryCount = next;
  try {
    await fs.writeFile(LOCAL_FILE_PATH, JSON.stringify({ count: next }), "utf8");
  } catch {
    // Ignore on read-only filesystems; in-memory count still updates
  }
  return next;
}

export async function GET() {
  const offset = getOffset();
  const redisCount = await queryRedis("get");

  if (redisCount !== null) {
    return NextResponse.json(
      { count: redisCount + offset, source: "upstash" },
      { headers: { "Cache-Control": "no-store" } }
    );
  }

  const localCount = await readLocalCount();
  return NextResponse.json(
    { count: localCount + offset, source: "local" },
    { headers: { "Cache-Control": "no-store" } }
  );
}

export async function POST() {
  const offset = getOffset();
  const redisCount = await queryRedis("incr");

  if (redisCount !== null) {
    return NextResponse.json(
      { count: redisCount + offset, source: "upstash" },
      { headers: { "Cache-Control": "no-store" } }
    );
  }

  const localCount = await incrementLocalCount();
  return NextResponse.json(
    { count: localCount + offset, source: "local" },
    { headers: { "Cache-Control": "no-store" } }
  );
}
