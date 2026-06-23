"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { fetchAnalyses, getStoredUser, getToken, clearAuth } from "@/lib/api";
import type { Analysis } from "@/lib/types";

const STATUS_LABELS: Record<Analysis["status"], string> = {
  pending: "En attente",
  in_progress: "En cours",
  completed: "Terminée",
  failed: "Échouée",
};

const STATUS_STYLES: Record<Analysis["status"], string> = {
  pending: "text-text-muted",
  in_progress: "text-risk-medium",
  completed: "text-sage-bright",
  failed: "text-risk-high",
};

export default function DashboardPage() {
  const router = useRouter();
  const [analyses, setAnalyses] = useState<Analysis[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const user = getStoredUser();

  useEffect(() => {
    if (!getToken()) {
      router.push("/login");
      return;
    }

    fetchAnalyses()
      .then(setAnalyses)
      .catch((err) => setError(err.message))
      .finally(() => setLoading(false));
  }, [router]);

  function handleLogout() {
    clearAuth();
    router.push("/login");
  }

  return (
    <main className="mx-auto max-w-4xl px-6 py-12">
      <header className="mb-10 flex items-center justify-between">
        <div>
          <h1 className="font-display text-3xl italic text-text-primary">
            Bonjour{user?.name ? `, ${user.name}` : ""}
          </h1>
          <p className="mt-1 text-sm text-text-muted">Tes analyses de startup</p>
        </div>
        <div className="flex gap-3">
          <Link
            href="/analyses/new"
            className="bg-sage px-4 py-2 text-sm font-medium text-ink transition-colors hover:bg-sage-bright"
          >
            Nouvelle analyse
          </Link>
          <button
            onClick={handleLogout}
            className="border border-ink-line px-4 py-2 text-sm text-text-muted transition-colors hover:border-text-muted hover:text-text-primary"
          >
            Déconnexion
          </button>
        </div>
      </header>

      {loading && <p className="text-sm text-text-muted">Chargement...</p>}

      {error && (
        <p className="border-l-2 border-risk-high bg-risk-high/10 px-3 py-2 text-sm text-risk-high">
          {error}
        </p>
      )}

      {!loading && !error && analyses.length === 0 && (
        <div className="border border-dashed border-ink-line px-6 py-16 text-center">
          <p className="text-text-muted">Tu n&apos;as pas encore d&apos;analyse.</p>
          <Link
            href="/analyses/new"
            className="mt-4 inline-block text-sage-bright underline-offset-4 hover:underline"
          >
            Lancer ta première analyse →
          </Link>
        </div>
      )}

      <ul className="flex flex-col gap-2">
        {analyses.map((a) => (
          <li key={a._id}>
            <Link
              href={`/analyses/${a._id}`}
              className="flex items-center justify-between border border-ink-line bg-ink-soft px-5 py-4 transition-colors hover:border-sage/50"
            >
              <div className="flex-1 pr-4">
                <p className="line-clamp-1 text-sm text-text-primary">{a.description}</p>
                <p className="mt-1 font-mono text-xs text-text-muted">
                  {new Date(a.createdAt).toLocaleDateString("fr-FR", {
                    day: "2-digit",
                    month: "short",
                    year: "numeric",
                  })}
                </p>
              </div>
              <span className={`font-mono text-xs uppercase tracking-wide ${STATUS_STYLES[a.status]}`}>
                {STATUS_LABELS[a.status]}
              </span>
            </Link>
          </li>
        ))}
      </ul>
    </main>
  );
}
