"use client";

import { useState } from "react";
import { PageHeader, DemoBanner, Card, CardHeader, Badge, EmptyState } from "@/components/ui";
import { DEMO_BANNER, demoPainPoints } from "@/lib/demo-data";

export default function SavedPage() {
  const saved = demoPainPoints.filter((p) => p.status === "Saved");
  const [tab, setTab] = useState<"pain" | "ideas">("pain");

  return (
    <div className="space-y-6">
      <PageHeader title="Saved Items" description="Pain points and ideas you have bookmarked." />
      <DemoBanner text={DEMO_BANNER} />

      <div role="tablist" aria-label="Saved item type" className="inline-flex rounded-lg border border-border bg-surface p-1">
        {(["pain", "ideas"] as const).map((t) => (
          <button
            key={t}
            role="tab"
            type="button"
            aria-selected={tab === t}
            onClick={() => setTab(t)}
            className={`rounded-md px-3.5 py-1.5 text-sm transition-colors ${tab === t ? "bg-card text-text shadow-soft" : "text-text-muted hover:text-text"}`}
          >
            {t === "pain" ? "Pain points" : "Ideas"}
          </button>
        ))}
      </div>

      {tab === "pain" ? (
        saved.length === 0 ? (
          <EmptyState title="Nothing saved" description="Save pain points from the Pain Points page." />
        ) : (
          <Card>
            <CardHeader title="Saved pain points" description="DEMO records" />
            <ul className="divide-y divide-border">
              {saved.map((p) => (
                <li key={p.id} className="flex items-center justify-between gap-3 px-5 py-4">
                  <div>
                    <p className="text-sm text-text">{p.painPoint}</p>
                    <p className="text-xs text-text-muted">{p.category}</p>
                  </div>
                  <Badge tone="success">Saved</Badge>
                </li>
              ))}
            </ul>
          </Card>
        )
      ) : (
        <EmptyState title="No saved ideas" description="Generated startup ideas you save will appear here (Phase 3)." />
      )}
    </div>
  );
}
