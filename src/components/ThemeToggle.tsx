"use client";

import { useEffect, useState } from "react";
import { useTheme } from "next-themes";
import { AnimatePresence, motion } from "framer-motion";
import { Moon, Sun } from "lucide-react";

import { cn } from "@/lib/utils";

export function ThemeToggle({ darkSurface = false }: { darkSurface?: boolean }) {
  const { resolvedTheme, setTheme } = useTheme();
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  const isLight = mounted && resolvedTheme === "light";

  return (
    <button
      type="button"
      onClick={() => setTheme(isLight ? "dark" : "light")}
      aria-label={
        mounted
          ? `Switch to ${isLight ? "dark" : "light"} theme`
          : "Toggle theme"
      }
      aria-pressed={isLight}
      className={cn(
        "relative inline-flex h-[38px] w-[66px] shrink-0 items-center rounded-full border p-1 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2",
        darkSurface
          ? "border-[#26262b] bg-[#18181b] hover:border-[#3a3a42] focus-visible:ring-offset-[#111113]"
          : "border-border bg-raised hover:border-border-hover focus-visible:ring-offset-surface"
      )}
    >
      {/* Background icon hints */}
      <span
        aria-hidden="true"
        className={cn(
          "pointer-events-none flex w-full items-center justify-between px-1.5",
          darkSurface ? "text-[#9a9aa3]" : "text-muted"
        )}
      >
        <Moon className="h-3.5 w-3.5" />
        <Sun className="h-3.5 w-3.5" />
      </span>

      {/* Sliding mid-dark-grey thumb */}
      <motion.span
        aria-hidden="true"
        animate={{ x: isLight ? 28 : 0 }}
        transition={{ type: "spring", stiffness: 460, damping: 30 }}
        className={cn(
          "absolute left-1 flex h-[28px] w-[28px] items-center justify-center rounded-full border",
          darkSurface
            ? "border-[#3d3d47] bg-[#27272e] text-[#f5f5f7]"
            : "border-btn-border bg-btn text-btn-ink"
        )}
      >
        <AnimatePresence mode="wait" initial={false}>
          {isLight ? (
            <motion.span
              key="sun"
              initial={{ rotate: -60, scale: 0.6, opacity: 0 }}
              animate={{ rotate: 0, scale: 1, opacity: 1 }}
              exit={{ rotate: 60, scale: 0.6, opacity: 0 }}
              transition={{ duration: 0.16 }}
              className="flex items-center justify-center"
            >
              <Sun className="h-3.5 w-3.5" />
            </motion.span>
          ) : (
            <motion.span
              key="moon"
              initial={{ rotate: 60, scale: 0.6, opacity: 0 }}
              animate={{ rotate: 0, scale: 1, opacity: 1 }}
              exit={{ rotate: -60, scale: 0.6, opacity: 0 }}
              transition={{ duration: 0.16 }}
              className="flex items-center justify-center"
            >
              <Moon className="h-3.5 w-3.5" />
            </motion.span>
          )}
        </AnimatePresence>
      </motion.span>
    </button>
  );
}
