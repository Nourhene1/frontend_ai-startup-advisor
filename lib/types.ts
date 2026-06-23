export interface User {
  id: string;
  email: string;
  name: string;
}

export interface AuthResponse {
  token: string;
  user: User;
}

export interface MarketAnalysis {
  market_size_estimate: string;
  growth_trend: string;
  target_segments: string[];
  key_drivers: string[];
  opportunities: string[];
  summary: string;
}

export interface Competitor {
  name: string;
  description: string;
  strengths: string[];
  weaknesses: string[];
  estimated_positioning: string;
}

export interface CompetitorAnalysis {
  direct_competitors: Competitor[];
  indirect_competitors: Competitor[];
  competitive_advantage_suggestion: string;
  summary: string;
}

export type RiskSeverity = "faible" | "moyen" | "élevé" | "critique";

export interface Risk {
  category: string;
  description: string;
  severity: RiskSeverity;
  mitigation: string;
}

export interface RiskAnalysis {
  risks: Risk[];
  overall_risk_level: "faible" | "modéré" | "élevé";
  summary: string;
}

export interface BusinessModelCanvas {
  customer_segments: string[];
  value_proposition: string[];
  channels: string[];
  customer_relationships: string[];
  revenue_streams: string[];
  key_resources: string[];
  key_activities: string[];
  key_partnerships: string[];
  cost_structure: string[];
}

export interface Synthesis {
  overall_viability_score: number;
  key_strengths: string[];
  key_concerns: string[];
  strategic_recommendation: string;
  executive_summary: string;
}

export interface RoadmapMilestone {
  phase: string;
  title: string;
  objectives: string[];
  deliverables: string[];
  estimated_duration_weeks: number;
}

export interface Roadmap {
  milestones: RoadmapMilestone[];
  critical_path_note: string;
}

export type AnalysisStatus = "pending" | "in_progress" | "completed" | "failed";

export interface AnalysisResults {
  market?: MarketAnalysis;
  competitors?: CompetitorAnalysis;
  risks?: RiskAnalysis;
  bmc?: BusinessModelCanvas;
  synthesis?: Synthesis;
  roadmap?: Roadmap;
}

export interface Analysis {
  _id: string;
  userId: string;
  description: string;
  targetMarket?: string;
  language: "fr" | "en";
  status: AnalysisStatus;
  results: AnalysisResults;
  errorMessage?: string;
  createdAt: string;
  updatedAt: string;
}

export type AgentName = "market" | "competitors" | "risks" | "bmc" | "synthesis" | "roadmap";

export const AGENT_LABELS: Record<AgentName, string> = {
  market: "Analyse de marché",
  competitors: "Concurrents",
  risks: "Risques",
  bmc: "Business Model Canvas",
  synthesis: "Synthèse",
  roadmap: "Roadmap",
};

export const AGENT_ORDER: AgentName[] = [
  "market",
  "competitors",
  "risks",
  "bmc",
  "synthesis",
  "roadmap",
];
