import { isApiError } from "../../../shared/lib/api-client.ts";
import { decodeJwtPayload } from "../../../shared/lib/jwt.ts";
import { TOKEN_EXPIRY_SKEW_MS } from "../constants/auth.constants.ts";
import type { AuthSession, AuthTokens } from "../entities/auth-session.entity.ts";
import { parseJwtCustomClaims } from "../schemas/auth.schema.ts";
import type { TokenPairResponse } from "../types/auth-response.types.ts";

export function authSessionFromTokens(tokens: AuthTokens): AuthSession | null {
  const payload = decodeJwtPayload(tokens.accessToken);
  const claims = parseJwtCustomClaims(payload);

  if (!claims) {
    return null;
  }

  return {
    tokens,
    user: {
      userId: claims.user_id,
      storeId: claims.store_id,
      role: claims.role,
    },
    issuedAt: new Date(claims.iat * 1000).toISOString(),
    expiresAt: new Date(claims.exp * 1000).toISOString(),
  };
}

export function authSessionFromTokenPair(response: TokenPairResponse): AuthSession | null {
  return authSessionFromTokens({
    accessToken: response.access_token,
    refreshToken: response.refresh_token,
  });
}

export function isSessionExpired(session: AuthSession, nowMs: number = Date.now()): boolean {
  const expiresAtMs = Date.parse(session.expiresAt);
  if (!Number.isFinite(expiresAtMs)) {
    return true;
  }
  return expiresAtMs - TOKEN_EXPIRY_SKEW_MS <= nowMs;
}

export function mapAuthErrorMessage(error: unknown): string {
  if (!isApiError(error)) {
    return "Ocurrió un error inesperado. Inténtalo nuevamente.";
  }

  if (error.status === 0) {
    return "No se pudo conectar con el servidor. Verifica que la API esté activa.";
  }

  if (error.status === 408) {
    return "La solicitud tardó demasiado. Verifica tu conexión e inténtalo de nuevo.";
  }

  if (error.status === 400) {
    if (error.apiMessage === "validation failed") {
      return "Revisa el correo electrónico y la contraseña ingresados.";
    }
    return "No se pudo procesar la solicitud. Verifica los datos enviados.";
  }

  if (error.status === 401) {
    if (error.apiMessage === "invalid or expired refresh token") {
      return "Tu sesión expiró. Inicia sesión nuevamente.";
    }
    return "Correo o contraseña incorrectos.";
  }

  if (error.status === 429) {
    if (error.retryAfterSeconds !== null) {
      return `Demasiados intentos. Espera ${error.retryAfterSeconds} segundos e inténtalo de nuevo.`;
    }
    return "Demasiados intentos. Espera un momento e inténtalo de nuevo.";
  }

  if (error.status >= 500) {
    return "El servidor no pudo completar la solicitud. Inténtalo más tarde.";
  }

  return error.apiMessage || "No se pudo iniciar sesión.";
}
