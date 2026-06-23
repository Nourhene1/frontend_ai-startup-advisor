interface ViabilityScoreProps {
  score: number;
}

export function ViabilityScore({ score }: ViabilityScoreProps) {
  const colorClass =
    score >= 70 ? "text-sage-bright" : score >= 45 ? "text-risk-medium" : "text-risk-high";

  return (
    <div className="flex items-baseline gap-3">
      <span className={`font-mono text-7xl font-medium leading-none ${colorClass}`}>{score}</span>
      <div className="flex flex-col">
        <span className="font-mono text-sm text-text-muted">/ 100</span>
        <span className="text-xs uppercase tracking-wider text-text-muted">viabilité estimée</span>
      </div>
    </div>
  );
}
