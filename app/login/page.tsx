"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { loginUser, registerUser, saveAuth, ApiError } from "@/lib/api";

export default function LoginPage() {
  const router = useRouter();
  const [mode, setMode] = useState<"login" | "register">("login");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [name, setName] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setError(null);
    setLoading(true);

    try {
      const data =
        mode === "login"
          ? await loginUser({ email, password })
          : await registerUser({ email, password, name });

      saveAuth(data);
      router.push("/dashboard");
    } catch (err) {
      setError(err instanceof ApiError ? err.message : "Une erreur est survenue");
    } finally {
      setLoading(false);
    }
  }

  return (
    <main className="flex min-h-screen items-center justify-center px-6">
      <div className="w-full max-w-sm">
        <div className="mb-8 text-center">
          <h1 className="font-display text-3xl italic text-text-primary">AI Startup Advisor</h1>
          <p className="mt-2 text-sm text-text-muted">
            {mode === "login" ? "Connecte-toi pour continuer" : "Crée ton compte"}
          </p>
        </div>

        <form onSubmit={handleSubmit} className="flex flex-col gap-4">
          {mode === "register" && (
            <div className="flex flex-col gap-1.5">
              <label htmlFor="name" className="font-mono text-xs uppercase tracking-wider text-text-muted">
                Nom
              </label>
              <input
                id="name"
                type="text"
                required
                value={name}
                onChange={(e) => setName(e.target.value)}
                className="border border-ink-line bg-ink-soft px-3 py-2.5 text-sm text-text-primary outline-none focus:border-sage focus-visible:ring-1 focus-visible:ring-sage"
              />
            </div>
          )}

          <div className="flex flex-col gap-1.5">
            <label htmlFor="email" className="font-mono text-xs uppercase tracking-wider text-text-muted">
              Email
            </label>
            <input
              id="email"
              type="email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="border border-ink-line bg-ink-soft px-3 py-2.5 text-sm text-text-primary outline-none focus:border-sage focus-visible:ring-1 focus-visible:ring-sage"
            />
          </div>

          <div className="flex flex-col gap-1.5">
            <label htmlFor="password" className="font-mono text-xs uppercase tracking-wider text-text-muted">
              Mot de passe
            </label>
            <input
              id="password"
              type="password"
              required
              minLength={8}
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="border border-ink-line bg-ink-soft px-3 py-2.5 text-sm text-text-primary outline-none focus:border-sage focus-visible:ring-1 focus-visible:ring-sage"
            />
          </div>

          {error && (
            <p className="border-l-2 border-risk-high bg-risk-high/10 px-3 py-2 text-sm text-risk-high">
              {error}
            </p>
          )}

          <button
            type="submit"
            disabled={loading}
            className="mt-2 bg-sage px-4 py-2.5 text-sm font-medium text-ink transition-colors hover:bg-sage-bright disabled:opacity-50"
          >
            {loading ? "Chargement..." : mode === "login" ? "Se connecter" : "Créer mon compte"}
          </button>
        </form>

        <button
          onClick={() => {
            setMode(mode === "login" ? "register" : "login");
            setError(null);
          }}
          className="mt-6 w-full text-center text-sm text-text-muted underline-offset-4 hover:underline"
        >
          {mode === "login" ? "Pas encore de compte ? Inscris-toi" : "Déjà un compte ? Connecte-toi"}
        </button>
      </div>
    </main>
  );
}
