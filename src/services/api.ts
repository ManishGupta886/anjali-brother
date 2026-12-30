/* ============================================================
   API client for the Node.js + Express + MongoDB backend.
   The React app works fully standalone (localStorage fallback);
   when /api is reachable (server/ folder), orders, reviews and
   contact messages are additionally persisted in MongoDB.
   ============================================================ */

export const API_BASE: string =
  (import.meta as unknown as { env?: Record<string, string> }).env?.VITE_API_URL ?? "/api";

export class ApiError extends Error {
  status?: number;
  constructor(message: string, status?: number) {
    super(message);
    this.status = status;
  }
}

async function request<T>(path: string, options: RequestInit = {}, timeoutMs = 3000): Promise<T> {
  const controller = new AbortController();
  const timer = window.setTimeout(() => controller.abort(), timeoutMs);
  try {
    const res = await fetch(`${API_BASE}${path}`, {
      ...options,
      signal: controller.signal,
      headers: { "Content-Type": "application/json", ...(options.headers || {}) },
    });
    if (!res.ok) {
      const text = await res.text().catch(() => "");
      throw new ApiError(`API ${path} failed: ${res.status} ${text}`, res.status);
    }
    return (await res.json()) as T;
  } finally {
    window.clearTimeout(timer);
  }
}

export interface ApiHealth {
  ok: boolean;
  service: string;
  db?: string;
  time?: string;
}

export const api = {
  health: () => request<ApiHealth>("/health", {}, 2000),
  getProducts: () => request<{ success: boolean; count: number; data: unknown[] }>("/products"),
  createOrder: (payload: unknown) =>
    request<{ success: boolean; data?: { orderNo: string } }>("/orders", {
      method: "POST",
      body: JSON.stringify(payload),
    }),
  createReview: (payload: unknown) =>
    request<{ success: boolean; data?: unknown }>("/reviews", {
      method: "POST",
      body: JSON.stringify(payload),
    }),
  createMessage: (payload: unknown) =>
    request<{ success: boolean; data?: unknown }>("/messages", {
      method: "POST",
      body: JSON.stringify(payload),
    }),
};

/** Fire-and-forget sync — never breaks the UI if the backend is offline. */
export function syncToBackend(fn: () => Promise<unknown>): void {
  fn().catch((err) => {
    // Expected in static-only deployments; localStorage remains the source of truth.
    // eslint-disable-next-line no-console
    console.info("[AP Brothers] Backend sync skipped (offline mode):", err?.message ?? err);
  });
}
