import { Badge, Card, CardHeader, ScoreBar, EmptyState } from "@/components/ui";
import { classifyScore } from "@/lib/utils";
import type { PainPointDemo } from "@/lib/demo-data";

const statusTone = {
  New: "info",
  Reviewed: "neutral",
  Duplicate: "warning",
  Saved: "success",
} as const;

export function PainPointTable({ rows }: { rows: PainPointDemo[] }) {
  if (rows.length === 0) {
    return (
      <EmptyState
        title="No matching pain points"
        description="Try a different search term or clear the filters."
      />
    );
  }
  return (
    <Card className="overflow-hidden">
      <CardHeader title={`${rows.length} result${rows.length === 1 ? "" : "s"}`} description="DEMO records" />
      <div className="overflow-x-auto">
        <table className="w-full min-w-[640px] text-left text-sm">
          <thead className="border-b border-border text-xs text-text-muted">
            <tr>
              <th scope="col" className="px-5 py-3 font-medium">Pain point</th>
              <th scope="col" className="px-3 py-3 font-medium">Category</th>
              <th scope="col" className="px-3 py-3 font-medium">Status</th>
              <th scope="col" className="px-5 py-3 font-medium">Score</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-border">
            {rows.map((p) => {
              const cls = classifyScore(p.scoreOpportunity);
              return (
                <tr key={p.id} className="transition-colors hover:bg-surface/60">
                  <td className="px-5 py-3">
                    <p className="text-text">{p.painPoint}</p>
                    <p className="text-xs text-text-muted">{p.targetAudience} · {p.source}</p>
                  </td>
                  <td className="px-3 py-3 text-text-muted">{p.category}</td>
                  <td className="px-3 py-3">
                    <Badge tone={statusTone[p.status]}>{p.status}</Badge>
                  </td>
                  <td className="px-5 py-3">
                    <div className="flex items-center gap-3">
                      <span className="w-8 font-semibold text-text">{p.scoreOpportunity}</span>
                      <div className="w-24"><ScoreBar value={p.scoreOpportunity} /></div>
                      <span className="hidden text-xs text-text-muted xl:inline">{cls.label}</span>
                    </div>
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
    </Card>
  );
}
