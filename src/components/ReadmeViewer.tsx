"use client";

import { useEffect, useState } from "react";
import { AlertCircle, ExternalLink, FileText, Loader2 } from "lucide-react";

interface ReadmeViewerProps {
  docUrl: string;
}

const GITHUB_MARKDOWN_CSS = `
  .readme-bento-body {
    font-size: 15px;
    line-height: 1.65;
    word-wrap: break-word;
    color: var(--text);
  }
  .readme-bento-body > *:first-child { margin-top: 0 !important; }
  .readme-bento-body > *:last-child { margin-bottom: 0 !important; }
  .readme-bento-body a { color: var(--accent-text); text-decoration: underline; text-underline-offset: 3px; }
  .readme-bento-body h1,
  .readme-bento-body h2,
  .readme-bento-body h3,
  .readme-bento-body h4 {
    margin-top: 24px;
    margin-bottom: 12px;
    font-weight: 700;
    line-height: 1.25;
    color: var(--text);
  }
  .readme-bento-body h1 { font-size: 1.75em; padding-bottom: 0.35em; border-bottom: 1px solid var(--border); }
  .readme-bento-body h2 { font-size: 1.35em; padding-bottom: 0.3em; border-bottom: 1px solid var(--border); }
  .readme-bento-body h3 { font-size: 1.15em; }
  .readme-bento-body p { margin-top: 0; margin-bottom: 14px; color: var(--muted); }
  .readme-bento-body ul,
  .readme-bento-body ol { margin-top: 0; margin-bottom: 14px; padding-left: 1.5em; color: var(--muted); }
  .readme-bento-body ul { list-style-type: disc; }
  .readme-bento-body ol { list-style-type: decimal; }
  .readme-bento-body li { margin-top: 0.3em; }
  .readme-bento-body blockquote {
    margin: 0 0 14px;
    padding: 0.25em 1em;
    color: var(--muted);
    border-left: 2px solid var(--lime);
  }
  .readme-bento-body code {
    padding: 0.2em 0.45em;
    font-size: 0.85em;
    font-family: var(--font-mono);
    background-color: var(--raised);
    border: 1px solid var(--border);
    border-radius: 6px;
    color: var(--text);
  }
  .readme-bento-body pre {
    padding: 16px;
    overflow: auto;
    font-size: 13px;
    line-height: 1.5;
    background-color: var(--raised);
    border: 1px solid var(--border);
    border-radius: 12px;
    margin-bottom: 16px;
  }
  .readme-bento-body pre code {
    padding: 0;
    border: 0;
    background: transparent;
  }
  .readme-bento-body table {
    width: 100%;
    border-collapse: collapse;
    margin-bottom: 16px;
    overflow-x: auto;
    display: block;
  }
  .readme-bento-body th,
  .readme-bento-body td {
    padding: 8px 12px;
    border: 1px solid var(--border);
    text-align: left;
  }
  .readme-bento-body th {
    background-color: var(--raised);
    color: var(--text);
    font-weight: 600;
  }
  .readme-bento-body img {
    max-width: 100%;
    border-radius: 12px;
  }
`;

function toRawGithubUrls(url: string): string[] {
  if (url.startsWith("https://raw.githubusercontent.com")) {
    return [url];
  }

  const blobMatch = url.match(
    /^https:\/\/github\.com\/([^/]+)\/([^/]+)\/blob\/([^/]+)\/(.+)$/i
  );
  if (blobMatch) {
    const [, user, repo, branch, path] = blobMatch;
    const rawBase = `https://raw.githubusercontent.com/${user}/${repo}/${branch}`;
    return [`${rawBase}/${path}`, `${rawBase}/README.md`, `${rawBase}/readme.md`];
  }

  const match = url.match(/^https:\/\/github\.com\/([^/]+)\/([^/]+)\/?$/i);
  if (match) {
    const [, user, repo] = match;
    return [
      `https://raw.githubusercontent.com/${user}/${repo}/main/README.md`,
      `https://raw.githubusercontent.com/${user}/${repo}/main/readme.md`,
      `https://raw.githubusercontent.com/${user}/${repo}/master/README.md`,
      `https://raw.githubusercontent.com/${user}/${repo}/master/readme.md`,
    ];
  }

  return [url];
}

export function ReadmeViewer({ docUrl }: ReadmeViewerProps) {
  const [status, setStatus] = useState<"loading" | "html" | "raw" | "error">(
    "loading"
  );
  const [content, setContent] = useState<string>("");

  useEffect(() => {
    let cancelled = false;

    const load = async () => {
      setStatus("loading");
      let rawMarkdown = "";

      for (const rawUrl of toRawGithubUrls(docUrl)) {
        try {
          const res = await fetch(rawUrl);
          if (res.ok) {
            rawMarkdown = await res.text();
            break;
          }
        } catch {
          // Try next candidate branch/filename
        }
      }

      if (!rawMarkdown) {
        if (!cancelled) setStatus("error");
        return;
      }

      try {
        const renderedRes = await fetch("/api/github/markdown", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ text: rawMarkdown, mode: "gfm" }),
        });

        if (renderedRes.ok) {
          const html = await renderedRes.text();
          if (!cancelled) {
            setContent(html);
            setStatus("html");
          }
          return;
        }
      } catch {
        // Fall back to clean raw markdown display
      }

      if (!cancelled) {
        setContent(rawMarkdown);
        setStatus("raw");
      }
    };

    load();
    return () => {
      cancelled = true;
    };
  }, [docUrl]);

  if (status === "loading") {
    return (
      <div className="flex min-h-[220px] flex-col items-center justify-center gap-3 p-8 text-muted">
        <Loader2 className="h-5 w-5 animate-spin text-accent-text" />
        <p className="font-mono text-xs">Loading repository README...</p>
      </div>
    );
  }

  if (status === "error") {
    return (
      <div className="flex flex-col items-start justify-between gap-4 rounded-[16px] border border-border bg-raised p-6 sm:flex-row sm:items-center">
        <div className="flex items-start gap-3">
          <AlertCircle className="mt-0.5 h-5 w-5 shrink-0 text-muted" />
          <div>
            <p className="text-sm font-semibold text-foreground">
              Could not load README inline
            </p>
            <p className="mt-1 text-xs text-muted">
              Open the repository directly on GitHub to view full documentation.
            </p>
          </div>
        </div>
        <a
          href={docUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex min-h-[40px] shrink-0 items-center gap-1.5 rounded-[12px] border border-btn-border bg-btn px-4 py-2 text-xs font-semibold text-btn-ink transition-colors hover:bg-btn-hover"
        >
          Open on GitHub
          <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
        </a>
      </div>
    );
  }

  return (
    <div>
      <style dangerouslySetInnerHTML={{ __html: GITHUB_MARKDOWN_CSS }} />
      <div className="mb-5 flex flex-wrap items-center justify-between gap-3 border-b border-border pb-4">
        <div className="flex items-center gap-2.5">
          <span className="inline-flex h-8 w-8 items-center justify-center rounded-[10px] border border-border bg-raised text-accent-text">
            <FileText className="h-4 w-4" aria-hidden="true" />
          </span>
          <div>
            <p className="text-sm font-semibold text-foreground">README.md</p>
            <p className="font-mono text-[11px] text-muted">
              {status === "html" ? "Rendered via GitHub" : "Markdown source"}
            </p>
          </div>
        </div>

        <a
          href={docUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex min-h-[36px] items-center gap-1.5 rounded-[10px] border border-border bg-raised px-3 py-1.5 font-mono text-xs text-foreground transition-colors hover:border-border-hover"
        >
          View on GitHub
          <ExternalLink className="h-3 w-3" aria-hidden="true" />
        </a>
      </div>

      {status === "html" ? (
        <div
          className="readme-bento-body"
          dangerouslySetInnerHTML={{ __html: content }}
        />
      ) : (
        <pre className="overflow-x-auto whitespace-pre-wrap rounded-[12px] border border-border bg-raised p-4 font-mono text-xs leading-relaxed text-foreground">
          {content}
        </pre>
      )}
    </div>
  );
}
