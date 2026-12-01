import Link from "next/link";
import { PageHeader, DemoBanner, Card, CardHeader, ScoreBar, Badge } from "@/components/ui";
import { DEMO_BANNER, demoPainPoints, demoDimensionWeights } from "@/lib/demo-data";
import { classifyScore } from "@/lib/utils";

export const metadata = { title: "Opportunities" };

export default function OpportunitiesPage() {
  const sorted = [...demoPainPoints].sort((a, b) => b.scoreOpportunity - a.scoreOpportunity);
  const top = sorted[0];
  const topClass = classifyScore(top.scoreOpportunity);
  return (
    <div className="space-y-6">
      <PageHeader
        title="Opportunities"
        description="Transparent scoring: a preliminary research indicator, not a guarantee of business success."
      />
      <DemoBanner text={DEMO_BANNER} />

      <div className="grid gap-6 lg:grid-cols-3">
        <Card className="p-5 lg:col-span-1">
          <p className="text-xs text-text-muted">Top opportunity (DEMO)</p>
          <p className="mt-2 text-sm text-text">{top.painPoint}</p>
          <p className="mt-4 text-4xl font-semibold text-text">{top.scoreOpportunity}</p>
          <div className="mt-2"><Badge tone="success">{topClass.label}</Badge></div>
          <p className="mt-3 text-xs text-text-muted">Confidence {Math.round(top.confidence * 100)}%</p>
        </Card>

        <Card className="lg:col-span-2">
          <CardHeader title="Scoring formula" description="Weights are configurable in a later phase" />
          <ul className="space-y-3 p-5">
            {demoDimensionWeights.map((d) => (
              <li key={d.key}>
                <div className="mb-1 flex justify-between text-xs text-text-muted">
                  <span>{d.key}</span>
                  <span>{d.weight}%</span>
                </div>
                <ScoreBar value={d.weight} max={25} />
              </li>
            ))}
          </ul>
        </Card>
      </div>

      <Card>
        <CardHeader
          title="All scored opportunities"
          description="DEMO scores"
          action={<Link href="/dashboard/pain-points" className="text-xs text-accent hover:underline">Filter pain points</Link>}
        />
        <ul className="divide-y divide-border">
          {sorted.map((p) => {
            const cls = classifyScore(p.scoreOpportunity);
            return (
              <li key={p.id} className="grid gap-3 px-5 py-4 md:grid-cols-[1fr_200px_auto] md:items-center">
                <div className="min-w-0">
                  <p className="text-sm text-text">{p.painPoint}</p>
                  <p className="text-xs text-text-muted">{p.category} · Missing: solution-gap evidence</p>
                </div>
                <ScoreBar value={p.scoreOpportunity} />
                <div className="flex items-center gap-3">
                  <span className="w-8 text-sm font-semibold text-text">{p.scoreOpportunity}</span>
                  <Badge tone="neutral">{cls.label}</Badge>
                </div>
              </li>
            );
          })}
        </ul>
      </Card>
    </div>
  );
}
