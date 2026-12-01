"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import {
  LayoutDashboard,
  Compass,
  Upload,
  Layers,
  Copy,
  Target,
  Lightbulb,
  FileText,
  Bookmark,
  History,
  Settings,
  Menu,
  X,
} from "lucide-react";
import { cn } from "@/lib/utils";

export const navItems = [
  { href: "/dashboard", label: "Overview", icon: LayoutDashboard },
  { href: "/dashboard/discover", label: "Discover Problems", icon: Compass },
  { href: "/dashboard/import", label: "Import Content", icon: Upload },
  { href: "/dashboard/pain-points", label: "Pain Points", icon: Layers },
  { href: "/dashboard/duplicates", label: "Duplicate Detection", icon: Copy },
  { href: "/dashboard/opportunities", label: "Opportunities", icon: Target },
  { href: "/dashboard/ideas", label: "Idea Generator", icon: Lightbulb },
  { href: "/dashboard/reports", label: "Research Reports", icon: FileText },
  { href: "/dashboard/saved", label: "Saved Items", icon: Bookmark },
  { href: "/dashboard/history", label: "History", icon: History },
  { href: "/dashboard/settings", label: "Settings", icon: Settings },
];

function NavList({ onNavigate }: { onNavigate?: () => void }) {
  const pathname = usePathname();
  return (
    <nav aria-label="Dashboard" className="flex flex-col gap-0.5">
      {navItems.map((item) => {
        const active =
          item.href === "/dashboard" ? pathname === "/dashboard" : pathname.startsWith(item.href);
        const Icon = item.icon;
        return (
          <Link
            key={item.href}
            href={item.href}
            onClick={onNavigate}
            aria-current={active ? "page" : undefined}
            className={cn(
              "flex items-center gap-3 rounded-lg px-3 py-2 text-sm transition-colors",
              active
                ? "bg-accent/15 text-text font-medium"
                : "text-text-muted hover:bg-surface hover:text-text",
            )}
          >
            <Icon className={cn("h-4 w-4", active ? "text-accent" : "")} aria-hidden="true" />
            {item.label}
          </Link>
        );
      })}
    </nav>
  );
}

export function Sidebar() {
  return (
    <aside className="sticky top-0 hidden h-screen w-64 shrink-0 flex-col border-r border-border bg-surface/60 p-4 lg:flex">
      <Brand />
      <div className="mt-6 flex-1 overflow-y-auto scrollbar-thin">
        <NavList />
      </div>
      <p className="mt-4 rounded-lg border border-border bg-card px-3 py-2 text-[11px] text-text-muted">
        Preview build. Data shown is DEMO until the backend is connected.
      </p>
    </aside>
  );
}

export function MobileNav() {
  const [open, setOpen] = useState(false);
  return (
    <div className="lg:hidden">
      <div className="sticky top-0 z-30 flex items-center justify-between border-b border-border bg-bg/90 px-4 py-3 backdrop-blur">
        <Brand />
        <button
          type="button"
          onClick={() => setOpen((v) => !v)}
          aria-expanded={open}
          aria-controls="mobile-nav"
          aria-label={open ? "Close navigation" : "Open navigation"}
          className="rounded-lg border border-border p-2 text-text-muted hover:text-text"
        >
          {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </div>
      {open && (
        <div id="mobile-nav" className="border-b border-border bg-surface p-4">
          <NavList onNavigate={() => setOpen(false)} />
        </div>
      )}
    </div>
  );
}

export function Brand() {
  return (
    <Link href="/" className="flex items-center gap-2 rounded-md px-1 py-0.5">
      <span
        aria-hidden="true"
        className="grid h-7 w-7 place-items-center rounded-lg bg-gradient-to-br from-accent to-accent-secondary text-xs font-bold text-white"
      >
        PH
      </span>
      <span className="text-sm font-semibold tracking-tight text-text">PainPoint Hunter</span>
    </Link>
  );
}
