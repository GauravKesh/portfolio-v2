"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import {
  ArrowLeft,
  Download,
  ExternalLink,
  FileText,
  Maximize2,
  X,
} from "lucide-react";

interface ResumeViewerProps {
  previewUrl: string;
  downloadUrl: string;
}

export function ResumeViewer({ previewUrl, downloadUrl }: ResumeViewerProps) {
  const [fullScreen, setFullScreen] = useState(false);

  useEffect(() => {
    if (!fullScreen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setFullScreen(false);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [fullScreen]);

  return (
    <section className="px-4 pb-16 pt-24 sm:px-6 md:pb-24 md:pt-28">
      <div className="mx-auto max-w-[1240px] space-y-3">
        {/* Top Navigation & Actions Bento Row */}
        <div className="bento-tile flex flex-col justify-between gap-4 p-5 sm:flex-row sm:items-center sm:p-6">
          <div className="flex flex-wrap items-center gap-3">
            <Link
              href="/"
              className="inline-flex min-h-[40px] items-center gap-2 rounded-[12px] border border-border bg-raised px-3.5 py-2 text-xs font-medium text-foreground transition-colors hover:border-border-hover"
            >
              <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
              Back
            </Link>

            <div className="flex items-center gap-2.5">
              <span className="inline-flex h-9 w-9 items-center justify-center rounded-[10px] border border-border bg-raised text-accent-text">
                <FileText className="h-4 w-4" aria-hidden="true" />
              </span>
              <div>
                <h1 className="text-lg font-bold tracking-[-0.02em] text-foreground sm:text-xl">
                  Resume
                </h1>
                <p className="font-mono text-[11px] text-muted">
                  Gaurav Kesh Roushan · PDF
                </p>
              </div>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <a
              href={downloadUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-[40px] flex-1 items-center justify-center gap-2 rounded-[12px] border border-btn-border bg-btn px-4 py-2 text-xs font-semibold text-btn-ink transition-colors hover:bg-btn-hover sm:flex-none"
            >
              <Download className="h-3.5 w-3.5" aria-hidden="true" />
              Download PDF
            </a>

            <button
              type="button"
              onClick={() => setFullScreen(true)}
              className="inline-flex min-h-[40px] flex-1 items-center justify-center gap-2 rounded-[12px] border border-border bg-raised px-4 py-2 text-xs font-medium text-foreground transition-colors hover:border-border-hover sm:flex-none"
            >
              <Maximize2 className="h-3.5 w-3.5" aria-hidden="true" />
              Maximize
            </button>

            <a
              href={previewUrl}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Open resume in Google Drive"
              className="inline-flex h-10 w-10 items-center justify-center rounded-[12px] border border-border bg-raised text-muted transition-colors hover:border-border-hover hover:text-foreground"
            >
              <ExternalLink className="h-4 w-4" aria-hidden="true" />
            </a>
          </div>
        </div>

        {/* Embedded Google Drive PDF Bento Tile */}
        <div className="bento-tile p-3 sm:p-4">
          <div className="overflow-hidden rounded-[16px] border border-border bg-raised">
            <iframe
              src={previewUrl}
              title="Gaurav Kesh Roushan Resume PDF"
              className="h-[78vh] w-full bg-background md:h-[85vh]"
              allow="autoplay"
            />
          </div>
        </div>
      </div>

      {/* Fullscreen Viewer Modal */}
      <AnimatePresence>
        {fullScreen ? (
          <div
            role="dialog"
            aria-modal="true"
            aria-label="Fullscreen resume preview"
            className="fixed inset-0 z-50 flex flex-col bg-background"
          >
            <motion.div
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 8 }}
              transition={{ duration: 0.18 }}
              className="flex h-full flex-col"
            >
              <div className="flex items-center justify-between gap-3 border-b border-border bg-surface px-4 py-3 sm:px-6">
                <div className="flex items-center gap-2.5">
                  <FileText
                    className="h-4 w-4 text-accent-text"
                    aria-hidden="true"
                  />
                  <span className="text-sm font-semibold text-foreground">
                    Resume — {`Gaurav Kesh Roushan`}
                  </span>
                </div>

                <div className="flex items-center gap-2">
                  <a
                    href={downloadUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex min-h-[38px] items-center gap-1.5 rounded-[10px] border border-btn-border bg-btn px-3.5 py-1.5 text-xs font-semibold text-btn-ink transition-colors hover:bg-btn-hover"
                  >
                    <Download className="h-3.5 w-3.5" aria-hidden="true" />
                    Download
                  </a>

                  <button
                    type="button"
                    onClick={() => setFullScreen(false)}
                    aria-label="Close fullscreen resume"
                    className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-border bg-raised text-muted transition-colors hover:border-border-hover hover:text-foreground"
                  >
                    <X className="h-4 w-4" aria-hidden="true" />
                  </button>
                </div>
              </div>

              <div className="flex-1 p-3 sm:p-4">
                <iframe
                  src={previewUrl}
                  title="Fullscreen resume PDF"
                  className="h-full w-full rounded-[16px] border border-border bg-background"
                  allow="autoplay"
                />
              </div>
            </motion.div>
          </div>
        ) : null}
      </AnimatePresence>
    </section>
  );
}
