import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";

/** Merge Tailwind class names safely. */
export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

/** Compact number formatting, e.g. 1234 -> "1.2K". */
export function formatCompact(value: number) {
  return new Intl.NumberFormat("en-US", { notation: "compact", maximumFractionDigits: 1 }).format(value);
}

/** Classify a 0–100 opportunity score using the PRD thresholds. */
export function classifyScore(score: number) {
  if (score >= 80) return { label: "High Potential", tone: "success" as const };
  if (score >= 60) return { label: "Promising", tone: "accent" as const };
  if (score >= 40) return { label: "Needs Validation", tone: "warning" as const };
  return { label: "Weak Evidence", tone: "muted" as const };
}
