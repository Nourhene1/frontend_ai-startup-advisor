import type { AuthResponse, Analysis } from "./types";

const API_URL = process.env.NEXT_PUBLIC_API_URL ?? "http://localhost:3001";

const TOKEN_KEY = "asa_token";
const USER_KEY = "asa_user";

export function saveAuth(data: AuthResponse): void {
  localStorage.setItem(TOKEN_KEY, data.token);
  localStorage.setItem(USER_KEY, JSON.stringify(data.user));
}

export function getToken(): string | null {
  if (typeof window === "undefined") return null;
  return localStorage.getItem(TOKEN_KEY);
}

export function getStoredUser(): AuthResponse["user"] | null {
  if (typeof window === "undefined") return null;
  const raw = localStorage.getItem(USER_KEY);
  return raw ? JSON.parse(raw) : null;
}

export function clearAuth(): void {
  localStorage.removeItem(TOKEN_KEY);
  localStorage.removeItem(USER_KEY);
}

class ApiError extends Error {
  status: number;
  constructor(message: string, status: number) {
    super(message);
    this.status = status;
  }
}

async function request<T>(path: string, options: RequestInit = {}): Promise<T> {
  const token = getToken();

  const res = await fetch(`${API_URL}${path}`, {
    ...options,
    headers: {
      "Content-Type": "application/json",
      ...(token ? { Authorization: `Bearer ${token}` } : {}),
      ...options.headers,
    },
  });

  if (!res.ok) {
    const body = await res.json().catch(() => ({ error: "Erreur inconnue" }));
    throw new ApiError(body.error ?? "Erreur inconnue", res.status);
  }

  return res.json() as Promise<T>;
}

export async function registerUser(input: {
  email: string;
  password: string;
  name: string;
}): Promise<AuthResponse> {
  return request<AuthResponse>("/api/auth/register", {
    method: "POST",
    body: JSON.stringify(input),
  });
}

export async function loginUser(input: { email: string; password: string }): Promise<AuthResponse> {
  return request<AuthResponse>("/api/auth/login", {
    method: "POST",
    body: JSON.stringify(input),
  });
}

export async function fetchAnalyses(): Promise<Analysis[]> {
  const data = await request<{ analyses: Analysis[] }>("/api/analyses");
  return data.analyses;
}

export async function fetchAnalysisById(id: string): Promise<Analysis> {
  const data = await request<{ analysis: Analysis }>(`/api/analyses/${id}`);
  return data.analysis;
}

/**
 * Lance une nouvelle analyse et retourne le flux SSE brut (Response.body).
 * On ne peut pas utiliser EventSource natif ici car il ne supporte pas les
 * headers Authorization -> on utilise fetch + ReadableStream à la place.
 */
export async function streamNewAnalysis(input: {
  description: string;
  target_market?: string;
  language: "fr" | "en";
}): Promise<ReadableStream<Uint8Array>> {
  const token = getToken();

  const res = await fetch(`${API_URL}/api/analyses`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      ...(token ? { Authorization: `Bearer ${token}` } : {}),
    },
    body: JSON.stringify(input),
  });

  if (!res.ok || !res.body) {
    const body = await res.json().catch(() => ({ error: "Erreur inconnue" }));
    throw new ApiError(body.error ?? "Erreur lors du lancement de l'analyse", res.status);
  }

  return res.body;
}

export { ApiError };
