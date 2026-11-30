import type { HealthResponse } from "../types/api";

// The frontend and FastAPI service share one public Vercel origin. Requests to
// /api are routed to the backend by the repository's vercel.json.
export const API_BASE_URL = "";

export async function getHealth(signal?: AbortSignal): Promise<HealthResponse> {
  const response = await fetch(`${API_BASE_URL}/api/health`, { signal });
  if (!response.ok) {
    throw new Error(`Backend returned HTTP ${response.status}.`);
  }
  const data: unknown = await response.json();
  if (
    typeof data !== "object" || data === null ||
    !("status" in data) || data.status !== "ok" ||
    !("service" in data) || typeof data.service !== "string"
  ) {
    throw new Error("Backend returned an unexpected health response.");
  }
  return { status: data.status, service: data.service };
}
