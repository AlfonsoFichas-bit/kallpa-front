export interface ApiErrorResponse {
  message: string;
  status?: string;
}

export interface ApiHealthResponse {
  status: string;
}

export type ApiHealthStatus = "checking" | "online" | "offline";

export type HttpMethod = "GET" | "POST" | "PUT" | "PATCH" | "DELETE";

export interface ApiRequestOptions {
  method?: HttpMethod;
  body?: unknown;
  accessToken?: string;
  storeId?: number | null;
  timeoutMs?: number;
  signal?: AbortSignal;
}

export class ApiError extends Error {
  readonly status: number;
  readonly apiMessage: string;
  readonly retryAfterSeconds: number | null;

  constructor(status: number, apiMessage: string, retryAfterSeconds: number | null = null) {
    super(apiMessage);
    this.name = "ApiError";
    this.status = status;
    this.apiMessage = apiMessage;
    this.retryAfterSeconds = retryAfterSeconds;
  }
}
