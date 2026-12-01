import Link from "next/link";
import { PageHeader, DemoBanner, Card, CardHeader, Badge, EmptyState } from "@/components/ui";
import { DEMO_BANNER, demoPainPoints } from "@/lib/demo-data";

export const metadata = { title: "Discover Problems" };

const sources = [
  { name: "Reddit posts", status: "Needs API credentials" },
  { name: "Pasted text", status: "Available" },
  { name: "CSV / TXT upload", status: "Available" },
];

export default function DiscoverPage() {
  return (
    <div className="space-y-6">
      <PageHeader
        title="Discover Problems"
        description="Browse problem areas and jump into import or analysis."
        actions={
          <Link href="/dashboard/import" className="rounded-lg bg-accent px-3.5 py-2 text-sm font-medium text-white hover:bg-accent/90">
            Import content
          </Link>
        }
      />
      <DemoBanner text={DEMO_BANNER} />

      <div className="grid gap-4 md:grid-cols-3">
        {sources.map((s) => (
          <Card key={s.name} className="p-5">
            <p className="text-sm font-semibold text-text">{s.name}</p>
            <div className="mt-3"><Badge tone={s.status === "Available" ? "success" : "warning"}>{s.status}</Badge></div>
          </Card>
        ))}
      </div>

      <Card>
        <CardHeader title="Sample problem areas" description="DEMO categories for exploration" />
        <div className="grid gap-3 p-5 sm:grid-cols-2 lg:grid-cols-3">
          {demoPainPoints.map((p) => (
            <Link
              key={p.id}
              href="/dashboard/pain-points"
              className="rounded-lg border border-border bg-surface p-4 transition-colors hover:border-accent"
            >
              <p className="text-xs text-text-muted">{p.category}</p>
              <p className="mt-1 text-sm text-text">{p.painPoint}</p>
            </Link>
          ))}
        </div>
      </Card>

      <EmptyState
        title="No live discoveries yet"
        description="Live discovery starts once content is imported and analyzed. Until then, this page shows DEMO samples only."
      />
    </div>
  );
}
