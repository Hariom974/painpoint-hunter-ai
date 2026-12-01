"use client";

import { useState } from "react";
import { PageHeader, DemoBanner, Card, CardHeader, Badge } from "@/components/ui";
import { DEMO_BANNER, demoPainPoints } from "@/lib/demo-data";

const approaches = [
  { name: "Simple MVP", summary: "A focused tool that solves the core problem with the fewest features." },
  { name: "Scalable SaaS", summary: "A multi-user product with workflow automation and team features." },
  { name: "Unconventional", summary: "A non-obvious approach, such as a bot or a lightweight data-collection service." },
];

export default function IdeasPage() {
  const [selected, setSelected] = useState<string[]>([]);
  const [saved, setSaved] = useState<string[]>([]);

  const toggle = (id: string) =>
    setSelected((s) => (s.includes(id) ? s.filter((x) => x !== id) : [...s, id]));

  const chosen = demoPainPoints.filter((p) => selected.includes(p.id));

  return (
    <div className="space-y-6">
      <PageHeader
        title="Idea Generator"
        description="Select one or more pain points to generate startup concepts. Idea generation needs the AI engine (Phase 3)."
        actions={
          <button
            type="button"
            disabled={chosen.length === 0}
            className="rounded-lg bg-accent px-3.5 py-2 text-sm font-medium text-white hover:bg-accent/90 disabled:cursor-not-allowed disabled:opacity-40"
          >
            Generate ideas
          </button>
        }
      />
      <DemoBanner text={DEMO_BANNER} />

      <div className="grid gap-6 lg:grid-cols-3">
        <Card className="lg:col-span-2">
          <CardHeader title="Select pain points" description={`${selected.length} selected`} />
          <ul className="divide-y divide-border">
            {demoPainPoints.map((p) => (
              <li key={p.id}>
                <label className="flex cursor-pointer items-start gap-3 px-5 py-3 hover:bg-surface/60">
                  <input
                    type="checkbox"
                    checked={selected.includes(p.id)}
                    onChange={() => toggle(p.id)}
                    className="mt-1 h-4 w-4 accent-violet-500"
                  />
                  <span>
                    <span className="block text-sm text-text">{p.painPoint}</span>
                    <span className="text-xs text-text-muted">{p.category}</span>
                  </span>
                </label>
              </li>
            ))}
          </ul>
        </Card>

        <Card>
          <CardHeader title="Approach types" description="Each generated set covers three approaches" />
          <ul className="space-y-3 p-5">
            {approaches.map((a) => (
              <li key={a.name} className="rounded-lg border border-border bg-surface p-3">
                <p className="text-sm font-medium text-text">{a.name}</p>
                <p className="mt-1 text-xs text-text-muted">{a.summary}</p>
              </li>
            ))}
          </ul>
          <div className="border-t border-border p-5">
            <p className="text-xs text-text-muted">Saved concepts: {saved.length}</p>
            {saved.length > 0 && (
              <p className="mt-1 text-xs text-text">{saved.join(", ")}</p>
            )}
            {chosen.length > 0 && (
              <button
                type="button"
                onClick={() => setSaved((s) => [...s, `Concept for "${chosen[0].category}" (DEMO)`])}
                className="mt-3 w-full rounded-lg border border-border px-3 py-2 text-xs text-text hover:border-text-muted"
              >
                Save placeholder concept (local only)
              </button>
            )}
          </div>
        </Card>
      </div>

      <Card className="p-5">
        <p className="text-sm text-text">Generated ideas will appear here once the AI engine is connected.</p>
        <p className="mt-1 text-xs text-text-muted">
          Each idea will include risks, assumptions to verify, and validation experiments. Ideas are never presented as guaranteed or fully original.
        </p>
        <div className="mt-3"><Badge tone="neutral">No ideas generated yet</Badge></div>
      </Card>
    </div>
  );
}
