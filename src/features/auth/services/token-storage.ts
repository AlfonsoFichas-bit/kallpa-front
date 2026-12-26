import { AUTH_STORAGE_KEY } from "../constants/auth.constants.ts";
import type { AuthTokens } from "../entities/auth-session.entity.ts";

function isStoredTokens(value: unknown): value is AuthTokens {
  if (typeof value !== "object" || value === null) {
    return false;
  }

  const record = value as Record<string, unknown>;
  return (
    typeof record.accessToken === "string" &&
    record.accessToken.length > 0 &&
    typeof record.refreshToken === "string" &&
    record.refreshToken.length > 0
  );
}

export function loadStoredTokens(): AuthTokens | null {
  try {
    const raw = globalThis.localStorage.getItem(AUTH_STORAGE_KEY);
    if (!raw) {
      return null;
    }

    const parsed = JSON.parse(raw) as unknown;
    if (!isStoredTokens(parsed)) {
      globalThis.localStorage.removeItem(AUTH_STORAGE_KEY);
      return null;
    }

    return parsed;
  } catch {
    return null;
  }
}

export function saveStoredTokens(tokens: AuthTokens): void {
  try {
    globalThis.localStorage.setItem(AUTH_STORAGE_KEY, JSON.stringify(tokens));
  } catch {
    // Ignore storage quota or private-mode restrictions.
  }
}

export function clearStoredTokens(): void {
  try {
    globalThis.localStorage.removeItem(AUTH_STORAGE_KEY);
  } catch {
    // Ignore storage access errors.
  }
}
