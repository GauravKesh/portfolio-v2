"use client";

import { useEffect, useState } from "react";

const SESSION_KEY = "gkrcoder_visitor_recorded";
let pendingRequest: Promise<number | null> | null = null;

async function fetchVisitorCount(): Promise<number | null> {
  if (pendingRequest) return pendingRequest;

  const alreadyRecorded =
    typeof window !== "undefined" &&
    window.sessionStorage.getItem(SESSION_KEY) === "1";

  if (!alreadyRecorded && typeof window !== "undefined") {
    window.sessionStorage.setItem(SESSION_KEY, "1");
  }

  pendingRequest = fetch("/api/visitors", {
    method: alreadyRecorded ? "GET" : "POST",
    cache: "no-store",
  })
    .then((res) => (res.ok ? res.json() : null))
    .then((data: { count?: number } | null) =>
      typeof data?.count === "number" ? data.count : null
    )
    .catch(() => null);

  return pendingRequest;
}

export function VisitorCounter() {
  const [count, setCount] = useState<number | null>(null);

  useEffect(() => {
    let active = true;
    fetchVisitorCount().then((value) => {
      if (active && value !== null) {
        setCount(value);
      }
    });
    return () => {
      active = false;
    };
  }, []);

  if (count === null) {
    return (
      <span className="font-mono text-xs tabular-nums text-muted">
        -- visitors
      </span>
    );
  }

  const formatted = new Intl.NumberFormat("en-US").format(count);
  return (
    <span className="font-mono text-xs tabular-nums text-muted">
      {formatted} {count === 1 ? "visitor" : "visitors"}
    </span>
  );
}
