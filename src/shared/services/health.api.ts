import { apiRequest } from "../lib/api-client.ts";
import type { ApiHealthResponse } from "../types/api.types.ts";

export async function checkApiHealth(signal?: AbortSignal): Promise<boolean> {
  const response = await apiRequest<ApiHealthResponse>("/health", {
    timeoutMs: 5_000,
    signal,
  });
  return response?.status === "ok";
}
