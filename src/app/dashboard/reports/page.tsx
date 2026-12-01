import { PageHeader, DemoBanner, Card, CardHeader, Badge } from "@/components/ui";
import { DEMO_BANNER, demoReports } from "@/lib/demo-data";

export const metadata = { title: "Research Reports" };

const sections = [
  "Executive Summary", "Research Methodology", "Data Sources", "Pain Point Overview",
  "Target Audience Analysis", "Recurring Problems", "Duplicate Problem Findings",
  "Opportunity Scores", "Startup Ideas", "Competitive Alternatives",
  "Validation Recommendations", "Risks and Limitations", "Conclusion",
];

export default function ReportsPage() {
  return (
    <div className="space-y-6">
      <PageHeader
        title="Research Reports"
        description="Structured reports with source URLs, analysis dates, and clear separation of evidence from AI assumptions."
        actions={
          <>
            <button type="button" disabled className="rounded-lg border border-border px-3.5 py-2 text-sm text-text-muted disabled:opacity-40">Export CSV</button>
            <button type="button" disabled className="rounded-lg bg-accent px-3.5 py-2 text-sm font-medium text-white disabled:opacity-40">Export PDF</button>
          </>
        }
      />
      <DemoBanner text={DEMO_BANNER} />
      <p className="text-xs text-text-muted">Export buttons are disabled until real reports exist (Phase 4).</p>

      <div className="grid gap-6 lg:grid-cols-3">
        <Card className="lg:col-span-2">
          <CardHeader title="Sample reports" description="DEMO entries" />
          <ul className="divide-y divide-border">
            {demoReports.map((r) => (
              <li key={r.id} className="flex items-center justify-between gap-3 px-5 py-4">
                <div>
                  <p className="text-sm text-text">{r.title}</p>
                  <p className="text-xs text-text-muted">Date: {r.date}</p>
                </div>
                <Badge tone="warning">{r.status}</Badge>
              </li>
            ))}
          </ul>
        </Card>
        <Card>
          <CardHeader title="Report structure" description="13 sections" />
          <ol className="max-h-80 list-decimal space-y-1 overflow-y-auto px-9 py-4 text-xs text-text-muted scrollbar-thin">
            {sections.map((s) => <li key={s}>{s}</li>)}
          </ol>
        </Card>
      </div>
    </div>
  );
}
