const DEFAULT_API_BASE_URL = "http://localhost:8080";

function normalizeBaseUrl(rawUrl: string): string {
  return rawUrl.trim().replace(/\/+$/, "");
}

const configuredUrl = import.meta.env.VITE_API_BASE_URL;

export const API_BASE_URL =
  typeof configuredUrl === "string" && configuredUrl.trim().length > 0
    ? normalizeBaseUrl(configuredUrl)
    : DEFAULT_API_BASE_URL;
