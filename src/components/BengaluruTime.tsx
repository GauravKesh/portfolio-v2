"use client";

import { useEffect, useState } from "react";

export function BengaluruTime() {
  const [time, setTime] = useState<string>("");

  useEffect(() => {
    const format = () => {
      setTime(
        new Intl.DateTimeFormat("en-US", {
          timeZone: "Asia/Kolkata",
          hour: "numeric",
          minute: "2-digit",
          hour12: true,
        }).format(new Date())
      );
    };

    format();
    const timer = setInterval(format, 30_000);
    return () => clearInterval(timer);
  }, []);

  return (
    <span className="font-mono text-xs text-muted">
      {time ? `Bengaluru · ${time}` : "Bengaluru"}
    </span>
  );
}
