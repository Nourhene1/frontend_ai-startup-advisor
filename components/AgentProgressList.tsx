import { AGENT_LABELS, AGENT_ORDER, type AgentName } from "@/lib/types";

interface AgentProgressListProps {
  completedAgents: AgentName[];
  hasError: boolean;
}

/**
 * Les 4 premiers agents (market, competitors, risks, bmc) tournent en
 * parallèle côté backend -> on les affiche groupés visuellement, pour que
 * l'UI reflète honnêtement l'architecture réelle plutôt que de mentir en
 * suggérant une exécution strictement séquentielle.
 */
const PARALLEL_AGENTS: AgentName[] = ["market", "competitors", "risks", "bmc"];
const SEQUENTIAL_AGENTS: AgentName[] = ["synthesis", "roadmap"];

function AgentRow({ agent, isDone }: { agent: AgentName; isDone: boolean }) {
  return (
    <div className="flex items-center gap-3">
      <span
        className={`flex h-5 w-5 shrink-0 items-center justify-center rounded-full border font-mono text-[10px] ${
          isDone
            ? "border-sage bg-sage text-ink"
            : "border-ink-line text-text-muted animate-pulse"
        }`}
      >
        {isDone ? "✓" : "·"}
      </span>
      <span className={`text-sm ${isDone ? "text-text-primary" : "text-text-muted"}`}>
        {AGENT_LABELS[agent]}
      </span>
    </div>
  );
}

export function AgentProgressList({ completedAgents, hasError }: AgentProgressListProps) {
  return (
    <div className="flex flex-col gap-5">
      <div>
        <span className="font-mono text-[10px] uppercase tracking-widest text-text-muted">
          Étape 1 — en parallèle
        </span>
        <div className="mt-3 flex flex-col gap-2.5">
          {PARALLEL_AGENTS.map((agent) => (
            <AgentRow key={agent} agent={agent} isDone={completedAgents.includes(agent)} />
          ))}
        </div>
      </div>

      <div>
        <span className="font-mono text-[10px] uppercase tracking-widest text-text-muted">
          Étape 2 — séquentiel
        </span>
        <div className="mt-3 flex flex-col gap-2.5">
          {SEQUENTIAL_AGENTS.map((agent) => (
            <AgentRow key={agent} agent={agent} isDone={completedAgents.includes(agent)} />
          ))}
        </div>
      </div>

      {hasError && (
        <p className="border-l-2 border-risk-high bg-risk-high/10 px-3 py-2 text-sm text-risk-high">
          Une erreur est survenue pendant l&apos;analyse.
        </p>
      )}
    </div>
  );
}
