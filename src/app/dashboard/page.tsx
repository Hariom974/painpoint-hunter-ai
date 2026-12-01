import { PageHeader, StatCard, Card, CardHeader, DemoBanner, Badge, ScoreBar } from "@/components/ui";
import { DEMO_BANNER, demoPainPoints, demoCategoryCounts, demoActivity } from "@/lib/demo-data";
import { classifyScore } from "@/lib/utils";
import Link from "next/link";

export const metadata = { title: "Overview" };

export default function OverviewPage() {
  const maxCount = Math.max(...demoCategoryCounts.map((c) => c.count));
  return (
    <div className="space-y-6">
      <PageHeader
        title="Overview"
        description="Your discovery workspace at a glance."
        actions={
          <Link href="/dashboard/import" className="rounded-lg bg-accent px-3.5 py-2 text-sm font-medium text-white hover:bg-accent/90">
            Import content
          </Link>
        }
      />
      <DemoBanner text={DEMO_BANNER} />

      <div className="grid grid-cols-2 gap-4 lg:grid-cols-6">
        <StatCard label="Imported records" value="—" hint="Connect backend" />
        <StatCard label="Pain points" value={demoPainPoints.length} hint="DEMO" />
        <StatCard label="Unique problems" value="—" hint="Connect backend" />
        <StatCard label="Duplicate matches" value="—" hint="Connect backend" />
        <StatCard label="Analyzed opportunities" value="—" hint="Connect backend" />
        <StatCard label="Saved ideas" value="—" hint="Connect backend" />
      </div>

      <div className="grid gap-6 lg:grid-cols-3">
        <Card className="lg:col-span-2">
          <CardHeader title="Pain points by category" description="DEMO distribution" />
          <div className="space-y-3 p-5">
            {demoCategoryCounts.map((c) => (
              <div key={c.category}>
                <div className="mb-1 flex justify-between text-xs text-text-muted">
                  <span>{c.category}</span>
                  <span>{c.count}</span>
                </div>
                <div className="h-2 overflow-hidden rounded-full bg-surface">
                  <div className="h-full rounded-full bg-accent" style={{ width: `${(c.count / maxCount) * 100}%` }} />
                </div>
              </div>
            ))}
          </div>
        </Card>

        <Card>
          <CardHeader title="Recent activity" description="DEMO log" />
          <ul className="divide-y divide-border">
            {demoActivity.map((a) => (
              <li key={a.text} className="px-5 py-3">
                <p className="text-sm text-text">{a.text}</p>
                <p className="text-xs text-text-muted">{a.time}</p>
              </li>
            ))}
          </ul>
        </Card>
      </div>

      <Card>
        <CardHeader title="Top opportunities" description="DEMO scores, not validated market data" />
        <ul className="divide-y divide-border">
          {[...demoPainPoints]
            .sort((a, b) => b.scoreOpportunity - a.scoreOpportunity)
            .slice(0, 3)
            .map((p) => {
              const cls = classifyScore(p.scoreOpportunity);
              return (
                <li key={p.id} className="grid gap-3 px-5 py-4 sm:grid-cols-[1fr_180px_auto] sm:items-center">
                  <div className="min-w-0">
                    <p className="truncate text-sm text-text">{p.painPoint}</p>
                    <p className="text-xs text-text-muted">{p.category}</p>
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
