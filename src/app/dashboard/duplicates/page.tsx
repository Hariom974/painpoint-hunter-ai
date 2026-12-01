"use client";

import { useState } from "react";
import { PageHeader, DemoBanner, Card, CardHeader, Badge } from "@/components/ui";
import { DEMO_BANNER, demoPainPoints } from "@/lib/demo-data";

const pairs = [
  { a: demoPainPoints[2], b: demoPainPoints[5], similarity: 58, shared: "Users lack real-time information before committing to a trip or visit.", diff: "Healthcare vs. transport context." },
  { a: demoPainPoints[0], b: demoPainPoints[4], similarity: 31, shared: "Information is scattered across many places.", diff: "Different audiences and domains." },
];

export default function DuplicatesPage() {
  const [decisions, setDecisions] = useState<Record<number, string>>({});
  const decide = (i: number, action: string) => setDecisions((d) => ({ ...d, [i]: action }));

  return (
    <div className="space-y-6">
      <PageHeader
        title="Duplicate Detection"
        description="Review similar problems. Nothing is merged automatically; you confirm every action."
      />
      <DemoBanner text={DEMO_BANNER} />
      <p className="text-xs text-text-muted">Similarity values below are DEMO placeholders. Real embedding-based similarity is added in Phase 3.</p>

      <div className="space-y-4">
        {pairs.map((pair, i) => (
          <Card key={i}>
            <CardHeader
              title={`Match ${i + 1}`}
              description="DEMO pair"
              action={<Badge tone="accent">{pair.similarity}% similar</Badge>}
            />
            <div className="grid gap-4 p-5 md:grid-cols-2">
              <div className="rounded-lg border border-border bg-surface p-4">
                <p className="text-xs text-text-muted">Original</p>
                <p className="mt-1 text-sm text-text">{pair.a.painPoint}</p>
              </div>
              <div className="rounded-lg border border-border bg-surface p-4">
                <p className="text-xs text-text-muted">Similar</p>
                <p className="mt-1 text-sm text-text">{pair.b.painPoint}</p>
              </div>
            </div>
            <div className="grid gap-3 border-t border-border px-5 py-4 text-sm md:grid-cols-2">
              <p><span className="text-text-muted">Shared issue: </span><span className="text-text">{pair.shared}</span></p>
              <p><span className="text-text-muted">Key difference: </span><span className="text-text">{pair.diff}</span></p>
            </div>
            <div className="flex flex-wrap items-center gap-2 border-t border-border px-5 py-4">
              {["Merge duplicate", "Keep separate", "Mark as related", "Ignore match"].map((action) => (
                <button
                  key={action}
                  type="button"
                  onClick={() => decide(i, action)}
                  aria-pressed={decisions[i] === action}
                  className={`rounded-lg border px-3 py-1.5 text-xs transition-colors ${
                    decisions[i] === action
                      ? "border-accent bg-accent/15 text-text"
                      : "border-border bg-surface text-text-muted hover:text-text"
                  }`}
                >
                  {action}
                </button>
              ))}
              {decisions[i] && (
                <span role="status" className="ml-auto text-xs text-text-muted">
                  Selected (demo only, not saved): {decisions[i]}
                </span>
              )}
            </div>
          </Card>
        ))}
      </div>
    </div>
  );
}
