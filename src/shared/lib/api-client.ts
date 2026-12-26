import { API_BASE_URL } from "./env.ts";
import { ApiError, type ApiErrorResponse, type ApiRequestOptions } from "../types/api.types.ts";

const DEFAULT_TIMEOUT_MS = 15_000;

function parseRetryAfter(headerValue: string | null): number | null {
  if (!headerValue) {
    return null;
  }
  const parsed = Number.parseInt(headerValue, 10);
  if (!Number.isFinite(parsed) || parsed <= 0) {
    return null;
  }
  return parsed;
}

function isApiErrorPayload(value: unknown): value is ApiErrorResponse {
  return (
    typeof value === "object" &&
    value !== null &&
    "message" in value &&
    typeof value.message === "string"
  );
}

async function parseResponseBody(response: Response): Promise<unknown> {
  const contentType = response.headers.get("content-type") ?? "";
  if (contentType.includes("application/json")) {
    return response.json().catch(() => null);
  }
  const text = await response.text().catch(() => "");
  return text.length > 0 ? text : null;
}

export async function apiRequest<TResponse>(
  path: string,
  options: ApiRequestOptions = {},
): Promise<TResponse> {
  const {
    method = "GET",
    body,
    accessToken,
    storeId,
    timeoutMs = DEFAULT_TIMEOUT_MS,
    signal,
  } = options;

  const headers = new Headers({
    Accept: "application/json",
  });

  if (body !== undefined) {
    headers.set("Content-Type", "application/json");
  }

  if (accessToken) {
    headers.set("Authorization", `Bearer ${accessToken}`);
  }

  if (typeof storeId === "number" && storeId > 0) {
    headers.set("X-Store-ID", String(storeId));
  }

  const controller = new AbortController();
  const timeoutId = globalThis.setTimeout(() => controller.abort(), timeoutMs);

  const onExternalAbort = () => controller.abort();
  signal?.addEventListener("abort", onExternalAbort, { once: true });

  try {
    const response = await fetch(`${API_BASE_URL}${path}`, {
      method,
      headers,
      body: body !== undefined ? JSON.stringify(body) : undefined,
      signal: controller.signal,
    });

    const data = await parseResponseBody(response);

    if (!response.ok) {
      const apiMessage = isApiErrorPayload(data) ? data.message : "unexpected error";
      const retryAfter = parseRetryAfter(response.headers.get("Retry-After"));
      throw new ApiError(response.status, apiMessage, retryAfter);
    }

    return data as TResponse;
  } catch (error) {
    if (error instanceof ApiError) {
      throw error;
    }

    if (error instanceof DOMException && error.name === "AbortError") {
      if (signal?.aborted) {
        throw error;
      }
      throw new ApiError(408, "request timeout");
    }

    throw new ApiError(0, "network error");
  } finally {
    globalThis.clearTimeout(timeoutId);
    signal?.removeEventListener("abort", onExternalAbort);
  }
}

export function isApiError(error: unknown): error is ApiError {
  return error instanceof ApiError;
}
