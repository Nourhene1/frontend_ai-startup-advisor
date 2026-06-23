import type { RiskSeverity } from "@/lib/types";

const SEVERITY_STYLES: Record<RiskSeverity, string> = {
  faible: "bg-risk-low/15 text-risk-low border-risk-low/40",
  moyen: "bg-risk-medium/15 text-risk-medium border-risk-medium/40",
  élevé: "bg-risk-high/15 text-risk-high border-risk-high/40",
  critique: "bg-risk-critical/20 text-risk-critical border-risk-critical/50",
};

export function SeverityPill({ severity }: { severity: RiskSeverity }) {
  return (
    <span
      className={`rounded-full border px-2.5 py-0.5 font-mono text-[11px] uppercase tracking-wide ${SEVERITY_STYLES[severity]}`}
    >
      {severity}
    </span>
  );
}
