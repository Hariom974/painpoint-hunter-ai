import { PageHeader, DemoBanner, Card, CardHeader } from "@/components/ui";
import { DEMO_BANNER, demoHistory } from "@/lib/demo-data";

export const metadata = { title: "History" };

export default function HistoryPage() {
  return (
    <div className="space-y-6">
      <PageHeader title="Analysis History" description="A log of imports, analyses, and scoring runs." />
      <DemoBanner text={DEMO_BANNER} />
      <Card>
        <CardHeader title="Activity log" description="DEMO entries" />
        <div className="overflow-x-auto">
          <table className="w-full min-w-[480px] text-left text-sm">
            <thead className="border-b border-border text-xs text-text-muted">
              <tr>
                <th scope="col" className="px-5 py-3 font-medium">Action</th>
                <th scope="col" className="px-3 py-3 font-medium">Records</th>
                <th scope="col" className="px-5 py-3 font-medium">Date</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-border">
              {demoHistory.map((h) => (
                <tr key={h.id}>
                  <td className="px-5 py-3 text-text">{h.action}</td>
                  <td className="px-3 py-3 text-text-muted">{h.items}</td>
                  <td className="px-5 py-3 text-text-muted">{h.date}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </Card>
    </div>
  );
}
