"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { getToken } from "@/lib/api";
import { useAnalysisStream } from "@/lib/useAnalysisStream";
import { AgentProgressList } from "@/components/AgentProgressList";

export default function NewAnalysisPage() {
  const router = useRouter();
  const [description, setDescription] = useState("");
  const [targetMarket, setTargetMarket] = useState("");
  const { status, completedAgents, errorMessage, start } = useAnalysisStream();

  useEffect(() => {
    if (!getToken()) router.push("/login");
  }, [router]);

  // Une fois l'analyse terminée, on retourne au dashboard où elle apparaît
  // dans la liste (les résultats complets sont consultés depuis là, via
  // l'id MongoDB réel plutôt que depuis l'état local de ce flux SSE).
  useEffect(() => {
    if (status === "completed") {
      const timeout = setTimeout(() => router.push("/dashboard"), 1200);
      return () => clearTimeout(timeout);
    }
  }, [status, router]);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (description.trim().length < 20) return;
    await start({
      description: description.trim(),
      target_market: targetMarket.trim() || undefined,
      language: "fr",
    });
  }

  const isStreaming = status === "streaming";

  return (
    <main className="mx-auto max-w-2xl px-6 py-12">
      <h1 className="font-display text-3xl italic text-text-primary">Nouvelle analyse</h1>
      <p className="mt-2 text-sm text-text-muted">
        Décris ton idée de startup, l&apos;équipe d&apos;agents IA s&apos;occupe du reste.
      </p>

      {status === "idle" && (
        <form onSubmit={handleSubmit} className="mt-8 flex flex-col gap-5">
          <div className="flex flex-col gap-1.5">
            <label htmlFor="description" className="font-mono text-xs uppercase tracking-wider text-text-muted">
              Description de l&apos;idée
            </label>
            <textarea
              id="description"
              required
              minLength={20}
              rows={5}
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              placeholder="Ex : Une application mobile qui aide les étudiants tunisiens à trouver des stages en data engineering via du matching IA..."
              className="border border-ink-line bg-ink-soft px-3 py-2.5 text-sm text-text-primary outline-none focus:border-sage focus-visible:ring-1 focus-visible:ring-sage"
            />
            <span className="font-mono text-xs text-text-muted">{description.length} caractères (min. 20)</span>
          </div>

          <div className="flex flex-col gap-1.5">
            <label htmlFor="targetMarket" className="font-mono text-xs uppercase tracking-wider text-text-muted">
              Marché cible <span className="text-text-muted/60">(optionnel)</span>
            </label>
            <input
              id="targetMarket"
              type="text"
              value={targetMarket}
              onChange={(e) => setTargetMarket(e.target.value)}
              placeholder="Ex : Tunisie, étudiants en ingénierie"
              className="border border-ink-line bg-ink-soft px-3 py-2.5 text-sm text-text-primary outline-none focus:border-sage focus-visible:ring-1 focus-visible:ring-sage"
            />
          </div>

          <button
            type="submit"
            disabled={description.trim().length < 20}
            className="mt-2 bg-sage px-4 py-2.5 text-sm font-medium text-ink transition-colors hover:bg-sage-bright disabled:opacity-50"
          >
            Lancer l&apos;analyse
          </button>
        </form>
      )}

      {(isStreaming || status === "completed" || status === "error") && (
        <div className="mt-10 border border-ink-line bg-ink-soft p-6">
          <AgentProgressList completedAgents={completedAgents} hasError={status === "error"} />

          {status === "error" && errorMessage && (
            <p className="mt-4 border-l-2 border-risk-high bg-risk-high/10 px-3 py-2 text-sm text-risk-high">
              {errorMessage}
            </p>
          )}

          {status === "completed" && (
            <p className="mt-4 text-sm text-sage-bright">
              Analyse terminée ! Redirection vers ton dashboard...
            </p>
          )}
        </div>
      )}
    </main>
  );
}
