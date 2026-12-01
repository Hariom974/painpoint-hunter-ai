"use client";

import { useMemo, useState } from "react";
import { PageHeader, DemoBanner, Card } from "@/components/ui";
import { PainPointTable } from "@/components/pain-point-table";
import { DEMO_BANNER, demoPainPoints } from "@/lib/demo-data";
import { classifyScore } from "@/lib/utils";

const categories = ["All", ...Array.from(new Set(demoPainPoints.map((p) => p.category)))];
const bands = ["All", "High Potential", "Promising", "Needs Validation", "Weak Evidence"];

export default function PainPointsPage() {
  const [query, setQuery] = useState("");
  const [category, setCategory] = useState("All");
  const [band, setBand] = useState("All");
  const [sort, setSort] = useState<"score" | "severity" | "confidence">("score");

  const rows = useMemo(() => {
    const q = query.trim().toLowerCase();
    return demoPainPoints
      .filter((p) => (category === "All" ? true : p.category === category))
      .filter((p) => (band === "All" ? true : classifyScore(p.scoreOpportunity).label === band))
      .filter((p) => (q ? `${p.painPoint} ${p.targetAudience} ${p.category}`.toLowerCase().includes(q) : true))
      .sort((a, b) => {
        if (sort === "severity") return b.severity - a.severity;
        if (sort === "confidence") return b.confidence - a.confidence;
        return b.scoreOpportunity - a.scoreOpportunity;
      });
  }, [query, category, band, sort]);

  return (
    <div className="space-y-6">
      <PageHeader title="Pain Points" description="Search, filter, and sort extracted problems." />
      <DemoBanner text={DEMO_BANNER} />
      <Card className="grid gap-3 p-4 md:grid-cols-4">
        <label className="flex flex-col gap-1 text-xs text-text-muted md:col-span-2">
          Search
          <input
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search problems, audiences…"
            className="rounded-lg border border-border bg-surface px-3 py-2 text-sm text-text placeholder:text-text-muted/60 focus:border-accent focus:outline-none"
          />
        </label>
        <label className="flex flex-col gap-1 text-xs text-text-muted">
          Category
          <select value={category} onChange={(e) => setCategory(e.target.value)} className="rounded-lg border border-border bg-surface px-3 py-2 text-sm text-text focus:border-accent focus:outline-none">
            {categories.map((c) => <option key={c}>{c}</option>)}
          </select>
        </label>
        <label className="flex flex-col gap-1 text-xs text-text-muted">
          Potential
          <select value={band} onChange={(e) => setBand(e.target.value)} className="rounded-lg border border-border bg-surface px-3 py-2 text-sm text-text focus:border-accent focus:outline-none">
            {bands.map((b) => <option key={b}>{b}</option>)}
          </select>
        </label>
        <label className="flex flex-col gap-1 text-xs text-text-muted md:col-span-4 md:max-w-xs">
          Sort by
          <select value={sort} onChange={(e) => setSort(e.target.value as typeof sort)} className="rounded-lg border border-border bg-surface px-3 py-2 text-sm text-text focus:border-accent focus:outline-none">
            <option value="score">Opportunity score</option>
            <option value="severity">Severity</option>
            <option value="confidence">Confidence</option>
          </select>
        </label>
      </Card>
      <PainPointTable rows={rows} />
    </div>
  );
}
