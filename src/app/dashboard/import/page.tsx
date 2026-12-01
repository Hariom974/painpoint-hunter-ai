"use client";

import { useState } from "react";
import { PageHeader, DemoBanner, Card, CardHeader, Badge } from "@/components/ui";
import { DEMO_BANNER } from "@/lib/demo-data";

type Record = { id: number; title: string; source: string; status: "Queued" | "Invalid" };

const MAX_BYTES = 2 * 1024 * 1024;
const ALLOWED = ["text/csv", "text/plain"];

export default function ImportPage() {
  const [text, setText] = useState("");
  const [records, setRecords] = useState<Record[]>([]);
  const [message, setMessage] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [redditUrl, setRedditUrl] = useState("");

  function addText() {
    setError(null);
    const trimmed = text.trim();
    if (trimmed.length < 20) {
      setError("Please paste at least 20 characters of content.");
      return;
    }
    setRecords((r) => [...r, { id: Date.now(), title: trimmed.slice(0, 60) + "…", source: "Manual text", status: "Queued" }]);
    setText("");
    setMessage("Added to the queue. Analysis is not connected yet (Phase 3).");
  }

  function addReddit() {
    setError(null);
    let url: URL;
    try {
      url = new URL(redditUrl.trim());
    } catch {
      setError("Enter a valid URL.");
      return;
    }
    const isReddit = /(^|\.)reddit\.com$/i.test(url.hostname) && /\/r\/[^/]+\/comments\//.test(url.pathname);
    if (!isReddit) {
      setError("Enter a Reddit post URL, e.g. https://www.reddit.com/r/<sub>/comments/<id>/…");
      return;
    }
    setRecords((r) => [...r, { id: Date.now(), title: url.pathname, source: url.toString(), status: "Queued" }]);
    setRedditUrl("");
    setMessage("URL validated and queued. Fetching requires Reddit API credentials (Phase 2).");
  }

  function handleFile(file: File | undefined) {
    setError(null);
    if (!file) return;
    if (!ALLOWED.includes(file.type) && !/\.(csv|txt)$/i.test(file.name)) {
      setError("Only CSV or TXT files are supported.");
      return;
    }
    if (file.size > MAX_BYTES) {
      setError("File is larger than 2 MB.");
      return;
    }
    file.text().then((body) => {
      const lines = body.split(/\r?\n/).map((l) => l.trim()).filter(Boolean);
      const rows: Record[] = lines.slice(0, 500).map((l, i) => ({
        id: Date.now() + i,
        title: l.length > 60 ? l.slice(0, 60) + "…" : l,
        source: file.name,
        status: l.length < 20 ? "Invalid" : "Queued",
      }));
      setRecords((r) => [...r, ...rows]);
      setMessage(`Parsed ${rows.length} line(s) from ${file.name}. Review invalid rows before analysis.`);
    });
  }

  const valid = records.filter((r) => r.status === "Queued").length;

  return (
    <div className="space-y-6">
      <PageHeader
        title="Import Content"
        description="Paste text, add a Reddit post URL, or upload a CSV/TXT file. Imported content is treated as untrusted data."
        actions={
          <button
            type="button"
            disabled={valid === 0}
            onClick={() => setMessage("Analysis requires the AI engine (Phase 3). Nothing has been analyzed yet.")}
            className="rounded-lg bg-accent px-3.5 py-2 text-sm font-medium text-white transition-colors hover:bg-accent/90 disabled:cursor-not-allowed disabled:opacity-40"
          >
            Analyze Content
          </button>
        }
      />
      <DemoBanner text={DEMO_BANNER.replace("DEMO DATA — ", "")} />

      {error && <p role="alert" className="rounded-lg border border-danger/40 bg-danger/10 px-4 py-2 text-sm text-danger">{error}</p>}
      {message && <p role="status" className="rounded-lg border border-success/40 bg-success/10 px-4 py-2 text-sm text-success">{message}</p>}

      <div className="grid gap-6 lg:grid-cols-2">
        <Card>
          <CardHeader title="Paste text" description="Reddit posts, reviews, complaints, interview notes" />
          <div className="space-y-3 p-5">
            <label htmlFor="manual" className="sr-only">Content</label>
            <textarea
              id="manual"
              rows={6}
              value={text}
              onChange={(e) => setText(e.target.value)}
              placeholder="Paste at least 20 characters of customer feedback…"
              className="w-full rounded-lg border border-border bg-surface p-3 text-sm text-text placeholder:text-text-muted/60 focus:border-accent focus:outline-none"
            />
            <button type="button" onClick={addText} className="rounded-lg border border-border bg-surface px-3.5 py-2 text-sm text-text hover:border-text-muted">
              Add text
            </button>
          </div>
        </Card>

        <Card>
          <CardHeader title="Reddit URL" description="Validated now; live fetch needs Reddit API credentials" />
          <div className="space-y-3 p-5">
            <label htmlFor="reddit" className="text-xs text-text-muted">Post URL</label>
            <input
              id="reddit"
              type="url"
              value={redditUrl}
              onChange={(e) => setRedditUrl(e.target.value)}
              placeholder="https://www.reddit.com/r/…/comments/…"
              className="w-full rounded-lg border border-border bg-surface px-3 py-2 text-sm text-text placeholder:text-text-muted/60 focus:border-accent focus:outline-none"
            />
            <button type="button" onClick={addReddit} className="rounded-lg border border-border bg-surface px-3.5 py-2 text-sm text-text hover:border-text-muted">
              Validate & queue
            </button>
          </div>
        </Card>

        <Card className="lg:col-span-2">
          <CardHeader title="Bulk upload" description="CSV or TXT, max 2 MB, first 500 lines" />
          <div className="p-5">
            <label className="flex cursor-pointer flex-col items-center justify-center gap-2 rounded-lg border border-dashed border-border bg-surface px-6 py-10 text-center hover:border-accent">
              <span className="text-sm text-text">Choose a CSV or TXT file</span>
              <span className="text-xs text-text-muted">Files are parsed in your browser only for now</span>
              <input
                type="file"
                accept=".csv,.txt,text/csv,text/plain"
                className="sr-only"
                onChange={(e) => handleFile(e.target.files?.[0])}
              />
            </label>
          </div>
        </Card>
      </div>

      <Card>
        <CardHeader
          title="Import queue"
          description={`${records.length} record(s), ${valid} valid`}
          action={
            records.length > 0 ? (
              <button type="button" onClick={() => setRecords([])} className="text-xs text-text-muted hover:text-text">
                Clear all
              </button>
            ) : null
          }
        />
        {records.length === 0 ? (
          <p className="px-5 py-10 text-center text-sm text-text-muted">No records yet. Add text, a Reddit URL, or upload a file.</p>
        ) : (
          <ul className="divide-y divide-border">
            {records.map((r) => (
              <li key={r.id} className="flex items-center justify-between gap-3 px-5 py-3">
                <div className="min-w-0">
                  <p className="truncate text-sm text-text">{r.title}</p>
                  <p className="truncate text-xs text-text-muted">{r.source}</p>
                </div>
                <div className="flex shrink-0 items-center gap-3">
                  <Badge tone={r.status === "Invalid" ? "warning" : "info"}>{r.status}</Badge>
                  <button
                    type="button"
                    aria-label="Remove record"
                    onClick={() => setRecords((list) => list.filter((x) => x.id !== r.id))}
                    className="text-xs text-text-muted hover:text-danger"
                  >
                    Remove
                  </button>
                </div>
              </li>
            ))}
          </ul>
        )}
      </Card>
    </div>
  );
}
