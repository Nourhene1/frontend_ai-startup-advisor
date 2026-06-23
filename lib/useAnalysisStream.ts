"use client";

import { useCallback, useRef, useState } from "react";
import { streamNewAnalysis } from "./api";
import type { AgentName, AnalysisResults } from "./types";

interface AgentCompleteEvent {
  agent: AgentName;
  status: "done";
  result: Record<string, unknown>;
}

interface AgentErrorEvent {
  message: string;
}

export type StreamStatus = "idle" | "streaming" | "completed" | "error";

interface UseAnalysisStreamState {
  status: StreamStatus;
  completedAgents: AgentName[];
  results: AnalysisResults;
  errorMessage: string | null;
}

/**
 * Consomme le flux SSE renvoyé par le backend lors du lancement d'une analyse.
 * Parse les events "agent_complete" / "agent_error" / "analysis_complete"
 * et expose une progression utilisable directement dans l'UI.
 */
export function useAnalysisStream() {
  const [state, setState] = useState<UseAnalysisStreamState>({
    status: "idle",
    completedAgents: [],
    results: {},
    errorMessage: null,
  });

  const abortRef = useRef<AbortController | null>(null);

  const start = useCallback(
    async (input: { description: string; target_market?: string; language: "fr" | "en" }) => {
      setState({ status: "streaming", completedAgents: [], results: {}, errorMessage: null });

      try {
        const body = await streamNewAnalysis(input);
        const reader = body.getReader();
        const decoder = new TextDecoder();
        let buffer = "";

        while (true) {
          const { done, value } = await reader.read();
          if (done) break;

          buffer += decoder.decode(value, { stream: true });
          const blocks = buffer.split("\n\n");
          buffer = blocks.pop() ?? "";

          for (const block of blocks) {
            if (!block.trim()) continue;
            const eventMatch = block.match(/^event:\s*(.*)$/m);
            const dataMatch = block.match(/^data:\s*(.*)$/m);
            if (!eventMatch || !dataMatch) continue;

            const eventName = eventMatch[1].trim();
            const data = JSON.parse(dataMatch[1].trim());

            if (eventName === "agent_complete") {
              const evt = data as AgentCompleteEvent;
              setState((prev) => ({
                ...prev,
                completedAgents: [...prev.completedAgents, evt.agent],
                results: { ...prev.results, ...evt.result },
              }));
            }

            if (eventName === "agent_error") {
              const evt = data as AgentErrorEvent;
              setState((prev) => ({ ...prev, status: "error", errorMessage: evt.message }));
            }

            if (eventName === "analysis_complete") {
              setState((prev) => ({ ...prev, status: "completed" }));
            }
          }
        }
      } catch (err) {
        const message = err instanceof Error ? err.message : "Erreur de connexion au serveur";
        setState((prev) => ({ ...prev, status: "error", errorMessage: message }));
      }
    },
    []
  );

  const reset = useCallback(() => {
    abortRef.current?.abort();
    setState({ status: "idle", completedAgents: [], results: {}, errorMessage: null });
  }, []);

  return { ...state, start, reset };
}
