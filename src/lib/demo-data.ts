/**
 * DEMO DATA ONLY.
 *
 * Every record here is illustrative sample data written for UI development.
 * None of it is real Reddit content, real research, or a real market statistic.
 * It will be replaced by database queries in Phase 2.
 */

export const DEMO_BANNER =
  "DEMO DATA — illustrative samples for interface preview. Not real research or collected posts.";

export type PainPointDemo = {
  id: string;
  painPoint: string;
  category: string;
  targetAudience: string;
  severity: number;
  urgency: number;
  frequency: number;
  willingnessToPay: number;
  confidence: number;
  source: string;
  status: "New" | "Reviewed" | "Duplicate" | "Saved";
  scoreOpportunity: number;
};

export const demoPainPoints: PainPointDemo[] = [
  {
    id: "pp-1",
    painPoint: "Students struggle to find reliable scholarship information.",
    category: "Education",
    targetAudience: "University students",
    severity: 8,
    urgency: 7,
    frequency: 9,
    willingnessToPay: 6,
    confidence: 0.85,
    source: "DEMO sample post",
    status: "Reviewed",
    scoreOpportunity: 78,
  },
  {
    id: "pp-2",
    painPoint: "Freelancers lose track of late invoices across clients.",
    category: "Personal Finance",
    targetAudience: "Freelance designers",
    severity: 7,
    urgency: 6,
    frequency: 7,
    willingnessToPay: 8,
    confidence: 0.78,
    source: "DEMO sample post",
    status: "New",
    scoreOpportunity: 72,
  },
  {
    id: "pp-3",
    painPoint: "Patients cannot compare clinic wait times before booking.",
    category: "Healthcare",
    targetAudience: "Patients in cities",
    severity: 6,
    urgency: 8,
    frequency: 6,
    willingnessToPay: 4,
    confidence: 0.61,
    source: "DEMO sample review",
    status: "Duplicate",
    scoreOpportunity: 55,
  },
  {
    id: "pp-4",
    painPoint: "Small shops re-enter the same order data into three apps.",
    category: "Business Operations",
    targetAudience: "Small e-commerce owners",
    severity: 8,
    urgency: 6,
    frequency: 8,
    willingnessToPay: 7,
    confidence: 0.81,
    source: "DEMO sample thread",
    status: "Saved",
    scoreOpportunity: 83,
  },
  {
    id: "pp-5",
    painPoint: "Remote teams lose context when async threads get long.",
    category: "Communication",
    targetAudience: "Remote product teams",
    severity: 5,
    urgency: 4,
    frequency: 7,
    willingnessToPay: 5,
    confidence: 0.55,
    source: "DEMO sample thread",
    status: "New",
    scoreOpportunity: 47,
  },
  {
    id: "pp-6",
    painPoint: "Commuters cannot predict last-minute bus cancellations.",
    category: "Transportation",
    targetAudience: "Daily commuters",
    severity: 6,
    urgency: 7,
    frequency: 8,
    willingnessToPay: 3,
    confidence: 0.48,
    source: "DEMO sample post",
    status: "New",
    scoreOpportunity: 38,
  },
];

export const demoCategoryCounts = [
  { category: "Education", count: 14 },
  { category: "Personal Finance", count: 11 },
  { category: "Business Operations", count: 9 },
  { category: "Healthcare", count: 7 },
  { category: "Communication", count: 6 },
  { category: "Transportation", count: 4 },
];

export const demoScoreDistribution = [
  { band: "0–39", count: 4 },
  { band: "40–59", count: 9 },
  { band: "60–79", count: 12 },
  { band: "80–100", count: 5 },
];

export const demoDimensionWeights = [
  { key: "Severity", weight: 25 },
  { key: "Frequency", weight: 20 },
  { key: "Urgency", weight: 15 },
  { key: "Audience Reach", weight: 15 },
  { key: "Willingness to Pay", weight: 15 },
  { key: "Solution Gap", weight: 10 },
];

export const demoActivity = [
  { time: "DEMO · 2h ago", text: "Sample analysis record created" },
  { time: "DEMO · 5h ago", text: "Sample duplicate flagged for review" },
  { time: "DEMO · 1d ago", text: "Sample idea saved to collection" },
];

export const demoReports = [
  { id: "rep-1", title: "DEMO · Education pain points", date: "2026-11-28", status: "Sample" },
  { id: "rep-2", title: "DEMO · Freelancer finance issues", date: "2026-11-20", status: "Sample" },
];

export const demoHistory = [
  { id: "h-1", action: "Sample content imported", items: 12, date: "2026-11-30" },
  { id: "h-2", action: "Sample analysis run", items: 8, date: "2026-11-30" },
  { id: "h-3", action: "Sample scoring recalculated", items: 6, date: "2026-11-29" },
];
