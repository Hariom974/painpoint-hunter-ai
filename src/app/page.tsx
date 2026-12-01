import Link from "next/link";
import { ArrowRight, Check } from "lucide-react";
import { Brand } from "@/components/dashboard-shell";
import { Card, Badge, DemoBanner } from "@/components/ui";
import { demoPainPoints } from "@/lib/demo-data";
import { classifyScore } from "@/lib/utils";

const steps = [
  { title: "Collect real feedback", body: "Paste posts, reviews, complaints, or interview notes, or import a CSV/TXT file." },
  { title: "Extract pain points", body: "AI turns each source into a structured problem with category, audience, and evidence." },
  { title: "Find recurring problems", body: "Duplicate detection groups the same underlying issue, so you see patterns, not noise." },
  { title: "Validate opportunities", body: "Transparent scoring shows severity, frequency, and confidence, plus what is still missing." },
  { title: "Generate startup concepts", body: "Get MVP, scalable SaaS, and unconventional approaches with assumptions to verify." },
];

const features = [
  "Structured pain-point extraction with source references",
  "Semantic duplicate detection you control (merge only on confirmation)",
  "Opportunity scoring with visible formula and confidence level",
  "Startup idea generator with risks and validation experiments",
  "Exportable research reports with dates and source URLs",
  "Your data stays private to your account",
];

const faqs = [
  {
    q: "Is the data on this page real?",
    a: "No. Dashboard and landing previews use clearly labelled DEMO samples. Real analysis appears only after you import content and run analysis.",
  },
  {
    q: "Do you invent statistics or citations?",
    a: "No. Every AI output keeps its source reference, and AI estimates are marked as assumptions, not verified market facts.",
  },
  {
    q: "What does the opportunity score mean?",
    a: "It is a preliminary research indicator from weighted dimensions, not a guarantee of business success. Low-evidence scores are labelled as such.",
  },
  {
    q: "Can I edit AI results?",
    a: "Yes. Every extracted field can be edited and any analysis can be re-run.",
  },
];

export default function LandingPage() {
  const sample = demoPainPoints[3];
  const sampleClass = classifyScore(sample.scoreOpportunity);

  return (
    <div className="min-h-screen bg-bg">
      <header className="sticky top-0 z-40 border-b border-border/70 bg-bg/80 backdrop-blur">
        <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-4 sm:px-6">
          <Brand />
          <nav aria-label="Main" className="hidden items-center gap-6 text-sm text-text-muted md:flex">
            <a href="#how" className="hover:text-text">How it works</a>
            <a href="#features" className="hover:text-text">Features</a>
            <a href="#example" className="hover:text-text">Example</a>
            <a href="#faq" className="hover:text-text">FAQ</a>
          </nav>
          <div className="flex items-center gap-2">
            <Link href="/dashboard" className="rounded-lg px-3 py-2 text-sm text-text-muted hover:text-text">
              Sign in
            </Link>
            <Link
              href="/dashboard"
              className="rounded-lg bg-accent px-3.5 py-2 text-sm font-medium text-white transition-colors hover:bg-accent/90"
            >
              Start Discovering
            </Link>
          </div>
        </div>
      </header>

      <section className="hero-glow relative overflow-hidden">
        <div className="mx-auto grid max-w-6xl items-center gap-12 px-4 py-20 sm:px-6 lg:grid-cols-2 lg:py-28">
          <div>
            <Badge tone="accent">AI-powered problem discovery</Badge>
            <h1 className="mt-5 text-4xl font-semibold tracking-tight text-text sm:text-5xl">
              Find Problems Worth Solving.
            </h1>
            <p className="mt-5 max-w-xl text-base leading-relaxed text-text-muted sm:text-lg">
              Discover real customer frustrations, identify untapped opportunities, and turn meaningful problems into startup ideas with AI.
            </p>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <Link
                href="/dashboard"
                className="inline-flex items-center justify-center gap-2 rounded-lg bg-accent px-5 py-3 text-sm font-medium text-white transition-colors hover:bg-accent/90"
              >
                Start Discovering <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
              <Link
                href="/dashboard/pain-points"
                className="inline-flex items-center justify-center rounded-lg border border-border bg-surface px-5 py-3 text-sm font-medium text-text transition-colors hover:border-text-muted"
              >
                Explore Demo
              </Link>
            </div>
            <p className="mt-4 text-xs text-text-muted">The demo uses sample data, clearly labelled DEMO.</p>
          </div>

          <Card className="p-5 shadow-soft">
            <div className="mb-4 flex items-center justify-between">
              <span className="text-xs font-medium text-text-muted">Dashboard preview</span>
              <Badge tone="demo">DEMO</Badge>
            </div>
            <div className="grid grid-cols-3 gap-3">
              {[
                ["Pain points", "42"],
                ["Duplicates", "9"],
                ["Ideas saved", "6"],
              ].map(([k, v]) => (
                <div key={k} className="rounded-lg border border-border bg-surface p-3">
                  <p className="text-[11px] text-text-muted">{k}</p>
                  <p className="mt-1 text-lg font-semibold text-text">{v}</p>
                </div>
              ))}
            </div>
            <div className="mt-4 space-y-3">
              {demoPainPoints.slice(0, 3).map((p) => (
                <div key={p.id} className="rounded-lg border border-border bg-surface p-3">
                  <div className="flex items-center justify-between gap-3">
                    <p className="truncate text-sm text-text">{p.painPoint}</p>
                    <span className="text-sm font-semibold text-text">{p.scoreOpportunity}</span>
                  </div>
                  <div className="mt-2 h-1.5 overflow-hidden rounded-full bg-card">
                    <div
                      className="h-full rounded-full bg-gradient-to-r from-accent to-accent-secondary"
                      style={{ width: `${p.scoreOpportunity}%` }}
                    />
                  </div>
                </div>
              ))}
            </div>
          </Card>
        </div>
      </section>

      <section id="how" className="mx-auto max-w-6xl px-4 py-20 sm:px-6">
        <h2 className="text-2xl font-semibold tracking-tight text-text sm:text-3xl">How it works</h2>
        <p className="mt-2 max-w-2xl text-text-muted">Don&apos;t start with an idea. Start with a real problem.</p>
        <ol className="mt-10 grid gap-4 md:grid-cols-5">
          {steps.map((s, i) => (
            <li key={s.title}>
              <Card className="h-full p-5">
                <span className="text-xs font-semibold text-accent">0{i + 1}</span>
                <h3 className="mt-2 text-sm font-semibold text-text">{s.title}</h3>
                <p className="mt-2 text-xs leading-relaxed text-text-muted">{s.body}</p>
              </Card>
            </li>
          ))}
        </ol>
      </section>

      <section id="features" className="mx-auto max-w-6xl px-4 py-20 sm:px-6">
        <div className="grid gap-10 lg:grid-cols-2">
          <div>
            <h2 className="text-2xl font-semibold tracking-tight text-text sm:text-3xl">Built for evidence, not hype</h2>
            <p className="mt-2 text-text-muted">Every score, idea, and report shows where it came from and what is still unverified.</p>
          </div>
          <ul className="grid gap-3">
            {features.map((f) => (
              <li key={f} className="flex items-start gap-3 text-sm text-text-muted">
                <Check className="mt-0.5 h-4 w-4 shrink-0 text-success" aria-hidden="true" />
                {f}
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section id="example" className="mx-auto max-w-6xl px-4 py-20 sm:px-6">
        <h2 className="text-2xl font-semibold tracking-tight text-text sm:text-3xl">Example pain-point analysis</h2>
        <div className="mt-6">
          <DemoBanner text="Sample output for illustration. Not a real analysis of collected posts." />
        </div>
        <Card className="mt-4 grid gap-6 p-6 md:grid-cols-3">
          <div className="md:col-span-2">
            <Badge tone="neutral">{sample.category}</Badge>
            <h3 className="mt-3 text-lg font-semibold text-text">{sample.painPoint}</h3>
            <p className="mt-2 text-sm text-text-muted">Audience: {sample.targetAudience}</p>
          </div>
          <div className="flex flex-col gap-2 rounded-lg border border-border bg-surface p-4">
            <span className="text-xs text-text-muted">Opportunity score</span>
            <span className="text-3xl font-semibold text-text">{sample.scoreOpportunity}</span>
            <Badge tone={sampleClass.tone === "accent" ? "accent" : sampleClass.tone === "success" ? "success" : sampleClass.tone === "warning" ? "warning" : "neutral"}>
              {sampleClass.label}
            </Badge>
            <span className="text-xs text-text-muted">Confidence {Math.round(sample.confidence * 100)}%</span>
          </div>
        </Card>
      </section>

      <section id="faq" className="mx-auto max-w-3xl px-4 py-20 sm:px-6">
        <h2 className="text-2xl font-semibold tracking-tight text-text sm:text-3xl">FAQ</h2>
        <div className="mt-8 space-y-3">
          {faqs.map((f) => (
            <details key={f.q} className="group rounded-xl border border-border bg-card p-5 open:bg-card">
              <summary className="cursor-pointer list-none text-sm font-medium text-text">
                {f.q}
              </summary>
              <p className="mt-3 text-sm leading-relaxed text-text-muted">{f.a}</p>
            </details>
          ))}
        </div>
      </section>

      <footer className="border-t border-border">
        <div className="mx-auto flex max-w-6xl flex-col gap-4 px-4 py-8 text-sm text-text-muted sm:flex-row sm:items-center sm:justify-between sm:px-6">
          <Brand />
          <p>© {new Date().getFullYear()} PainPoint Hunter AI. Preview build.</p>
        </div>
      </footer>
    </div>
  );
}
