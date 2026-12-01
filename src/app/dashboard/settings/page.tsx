"use client";

import { useState } from "react";
import { PageHeader, Card, CardHeader, Badge } from "@/components/ui";

const tabs = ["Profile", "Account", "Appearance", "AI Provider", "Data"] as const;

export default function SettingsPage() {
  const [tab, setTab] = useState<(typeof tabs)[number]>("Profile");
  const [name, setName] = useState("");
  const [saved, setSaved] = useState(false);

  return (
    <div className="space-y-6">
      <PageHeader title="Settings" description="Profile, account, appearance, AI configuration, and your data." />

      <div role="tablist" aria-label="Settings sections" className="flex flex-wrap gap-1 border-b border-border">
        {tabs.map((t) => (
          <button
            key={t}
            role="tab"
            type="button"
            aria-selected={tab === t}
            onClick={() => setTab(t)}
            className={`-mb-px border-b-2 px-3 py-2 text-sm transition-colors ${tab === t ? "border-accent text-text" : "border-transparent text-text-muted hover:text-text"}`}
          >
            {t}
          </button>
        ))}
      </div>

      {tab === "Profile" && (
        <Card>
          <CardHeader title="Profile" description="Saved locally in this preview only" />
          <form
            className="space-y-4 p-5"
            onSubmit={(e) => {
              e.preventDefault();
              setSaved(true);
            }}
          >
            <label className="flex flex-col gap-1 text-xs text-text-muted">
              Display name
              <input
                value={name}
                onChange={(e) => { setName(e.target.value); setSaved(false); }}
                maxLength={60}
                className="max-w-md rounded-lg border border-border bg-surface px-3 py-2 text-sm text-text focus:border-accent focus:outline-none"
              />
            </label>
            <div className="flex items-center gap-3">
              <button type="submit" className="rounded-lg bg-accent px-3.5 py-2 text-sm font-medium text-white hover:bg-accent/90">Save profile</button>
              {saved && <span role="status" className="text-xs text-success">Saved in preview (not persisted yet)</span>}
            </div>
          </form>
        </Card>
      )}

      {tab === "Account" && (
        <Card>
          <CardHeader title="Account" description="Authentication is added in Phase 2" />
          <div className="space-y-3 p-5 text-sm text-text-muted">
            <p>Sign-in is not connected yet, so dashboard pages are open in this preview.</p>
            <p>Delete account and personal-data export will be available once accounts are stored.</p>
          </div>
        </Card>
      )}

      {tab === "Appearance" && (
        <Card>
          <CardHeader title="Theme" description="The interface is dark. Light theme is planned." />
          <div className="p-5"><Badge tone="accent">Dark (active)</Badge></div>
        </Card>
      )}

      {tab === "AI Provider" && (
        <Card>
          <CardHeader title="AI provider status" description="Keys are read on the server only and never sent to the browser" />
          <div className="space-y-3 p-5 text-sm">
            <p className="text-text-muted">Provider: Anthropic Claude (server-side)</p>
            <Badge tone="warning">Not configured in this build</Badge>
            <p className="text-xs text-text-muted">Set ANTHROPIC_API_KEY in .env.local when Phase 3 is enabled.</p>
          </div>
        </Card>
      )}

      {tab === "Data" && (
        <Card>
          <CardHeader title="Data management" description="Available after accounts and database are connected" />
          <div className="flex flex-wrap gap-3 p-5">
            <button type="button" disabled className="rounded-lg border border-border px-3.5 py-2 text-sm text-text-muted disabled:opacity-40">Export my data</button>
            <button type="button" disabled className="rounded-lg border border-danger/40 px-3.5 py-2 text-sm text-danger disabled:opacity-40">Delete account</button>
          </div>
        </Card>
      )}
    </div>
  );
}
