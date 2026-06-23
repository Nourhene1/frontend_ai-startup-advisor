import type { Roadmap } from "@/lib/types";

export function RoadmapTimeline({ roadmap }: { roadmap: Roadmap }) {
  return (
    <div className="flex flex-col gap-6">
      <div className="flex gap-4 overflow-x-auto pb-2">
        {roadmap.milestones.map((m, i) => (
          <div key={i} className="flex min-w-[260px] flex-1 flex-col gap-3">
            <div className="flex items-center gap-2">
              <span className="font-mono text-xs text-sage-bright">{m.phase}</span>
              <span className="h-px flex-1 bg-ink-line" />
              <span className="font-mono text-xs text-text-muted">{m.estimated_duration_weeks} sem.</span>
            </div>
            <div className="flex flex-1 flex-col gap-3 border-l-2 border-sage/50 pl-4">
              <h4 className="font-display text-lg leading-tight text-text-primary">{m.title}</h4>
              <div className="flex flex-col gap-1">
                <span className="font-mono text-[10px] uppercase tracking-widest text-text-muted">
                  Objectifs
                </span>
                <ul className="flex flex-col gap-1">
                  {m.objectives.map((o, j) => (
                    <li key={j} className="text-sm text-text-muted">
                      · {o}
                    </li>
                  ))}
                </ul>
              </div>
              <div className="flex flex-col gap-1">
                <span className="font-mono text-[10px] uppercase tracking-widest text-text-muted">
                  Livrables
                </span>
                <ul className="flex flex-col gap-1">
                  {m.deliverables.map((d, j) => (
                    <li key={j} className="text-sm text-sage-bright">
                      ✓ {d}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        ))}
      </div>

      <div className="border-l-2 border-risk-medium/60 bg-risk-medium/10 px-4 py-3">
        <span className="font-mono text-[10px] uppercase tracking-widest text-risk-medium">
          Chemin critique
        </span>
        <p className="mt-1 text-sm text-text-primary">{roadmap.critical_path_note}</p>
      </div>
    </div>
  );
}
