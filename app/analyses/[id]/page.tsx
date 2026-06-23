"use client";

import { useEffect, useState } from "react";
import { useParams, useRouter } from "next/navigation";
import Link from "next/link";
import { fetchAnalysisById, getToken, ApiError } from "@/lib/api";
import type { Analysis } from "@/lib/types";
import { ViabilityScore } from "@/components/ViabilityScore";
import { BMCGrid } from "@/components/BMCGrid";
import { SeverityPill } from "@/components/SeverityPill";
import { RoadmapTimeline } from "@/components/RoadmapTimeline";

export default function AnalysisResultPage() {
  const params = useParams<{ id: string }>();
  const router = useRouter();
  const [analysis, setAnalysis] = useState<Analysis | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!getToken()) {
      router.push("/login");
      return;
    }

    fetchAnalysisById(params.id)
      .then(setAnalysis)
      .catch((err) => setError(err instanceof ApiError ? err.message : "Erreur de chargement"))
      .finally(() => setLoading(false));
  }, [params.id, router]);

  if (loading) {
    return (
      <main className="mx-auto max-w-5xl px-6 py-12">
        <p className="text-sm text-text-muted">Chargement...</p>
      </main>
    );
  }

  if (error || !analysis) {
    return (
      <main className="mx-auto max-w-5xl px-6 py-12">
        <p className="border-l-2 border-risk-high bg-risk-high/10 px-3 py-2 text-sm text-risk-high">
          {error ?? "Analyse introuvable"}
        </p>
        <Link href="/dashboard" className="mt-4 inline-block text-sm text-sage-bright underline-offset-4 hover:underline">
          ← Retour au dashboard
        </Link>
      </main>
    );
  }

  const { market, competitors, risks, bmc, synthesis, roadmap } = analysis.results;

  return (
    <main className="mx-auto max-w-5xl px-6 py-12">
      <Link href="/dashboard" className="text-sm text-text-muted underline-offset-4 hover:underline">
        ← Dashboard
      </Link>

      <header className="mt-6 flex flex-col gap-6 border-b border-ink-line pb-8 md:flex-row md:items-end md:justify-between">
        <div className="max-w-2xl">
          <span className="font-mono text-xs uppercase tracking-widest text-text-muted">Idée analysée</span>
          <h1 className="mt-2 font-display text-2xl leading-tight text-text-primary">{analysis.description}</h1>
        </div>
        {synthesis && <ViabilityScore score={synthesis.overall_viability_score} />}
      </header>

      {analysis.status === "failed" && (
        <p className="mt-6 border-l-2 border-risk-high bg-risk-high/10 px-3 py-2 text-sm text-risk-high">
          L&apos;analyse a échoué : {analysis.errorMessage}
        </p>
      )}

      {synthesis && (
        <section className="mt-10 grid gap-6 md:grid-cols-2">
          <div className="border border-ink-line bg-ink-soft p-5">
            <span className="font-mono text-[10px] uppercase tracking-widest text-sage-bright">Forces clés</span>
            <ul className="mt-3 flex flex-col gap-1.5">
              {synthesis.key_strengths.map((s, i) => (
                <li key={i} className="text-sm text-text-primary">+ {s}</li>
              ))}
            </ul>
          </div>
          <div className="border border-ink-line bg-ink-soft p-5">
            <span className="font-mono text-[10px] uppercase tracking-widest text-risk-medium">Préoccupations</span>
            <ul className="mt-3 flex flex-col gap-1.5">
              {synthesis.key_concerns.map((c, i) => (
                <li key={i} className="text-sm text-text-primary">− {c}</li>
              ))}
            </ul>
          </div>
          <div className="md:col-span-2 border-l-2 border-sage bg-sage/10 px-5 py-4">
            <span className="font-mono text-[10px] uppercase tracking-widest text-sage-bright">Recommandation stratégique</span>
            <p className="mt-2 text-sm leading-relaxed text-text-primary">{synthesis.strategic_recommendation}</p>
          </div>
        </section>
      )}

      {bmc && (
        <section className="mt-12">
          <h2 className="font-display text-xl italic text-text-primary">Business Model Canvas</h2>
          <div className="mt-4">
            <BMCGrid bmc={bmc} />
          </div>
        </section>
      )}

      {market && (
        <section className="mt-12">
          <h2 className="font-display text-xl italic text-text-primary">Marché</h2>
          <div className="mt-4 border border-ink-line bg-ink-soft p-5">
            <div className="flex flex-wrap gap-6">
              <div>
                <span className="font-mono text-[10px] uppercase tracking-widest text-text-muted">Taille de marché</span>
                <p className="mt-1 font-mono text-sm text-text-primary">{market.market_size_estimate}</p>
              </div>
              <div>
                <span className="font-mono text-[10px] uppercase tracking-widest text-text-muted">Tendance</span>
                <p className="mt-1 text-sm text-text-primary">{market.growth_trend}</p>
              </div>
            </div>
            <p className="mt-4 text-sm leading-relaxed text-text-muted">{market.summary}</p>
          </div>
        </section>
      )}

      {competitors && (
        <section className="mt-12">
          <h2 className="font-display text-xl italic text-text-primary">Concurrents</h2>
          <div className="mt-4 flex flex-col gap-3">
            {[...competitors.direct_competitors, ...competitors.indirect_competitors].map((c, i) => (
              <div key={i} className="border border-ink-line bg-ink-soft p-4">
                <div className="flex items-center justify-between">
                  <h3 className="text-sm font-medium text-text-primary">{c.name}</h3>
                  <span className="font-mono text-[10px] uppercase tracking-widest text-text-muted">
                    {c.estimated_positioning}
                  </span>
                </div>
                <p className="mt-1 text-sm text-text-muted">{c.description}</p>
              </div>
            ))}
            {competitors.direct_competitors.length === 0 && competitors.indirect_competitors.length === 0 && (
              <p className="text-sm text-text-muted">Aucun concurrent identifié dans les résultats de recherche.</p>
            )}
            <div className="mt-2 border-l-2 border-sage bg-sage/10 px-4 py-3">
              <span className="font-mono text-[10px] uppercase tracking-widest text-sage-bright">Différenciation suggérée</span>
              <p className="mt-1 text-sm text-text-primary">{competitors.competitive_advantage_suggestion}</p>
            </div>
          </div>
        </section>
      )}

      {risks && (
        <section className="mt-12">
          <h2 className="font-display text-xl italic text-text-primary">Risques</h2>
          <div className="mt-4 flex flex-col gap-3">
            {risks.risks.map((r, i) => (
              <div key={i} className="border border-ink-line bg-ink-soft p-4">
                <div className="flex items-center justify-between gap-3">
                  <span className="font-mono text-[10px] uppercase tracking-widest text-text-muted">{r.category}</span>
                  <SeverityPill severity={r.severity} />
                </div>
                <p className="mt-2 text-sm text-text-primary">{r.description}</p>
                <p className="mt-1 text-sm text-text-muted">→ {r.mitigation}</p>
              </div>
            ))}
          </div>
        </section>
      )}

      {roadmap && (
        <section className="mt-12 pb-12">
          <h2 className="font-display text-xl italic text-text-primary">Roadmap</h2>
          <div className="mt-4">
            <RoadmapTimeline roadmap={roadmap} />
          </div>
        </section>
      )}
    </main>
  );
}
