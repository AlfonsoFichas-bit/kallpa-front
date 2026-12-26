import { USER_ROLES, type UserRole } from "../constants/auth.constants.ts";
import type { LoginFieldErrors, LoginFormValues } from "../entities/auth-session.entity.ts";
import type { JwtCustomClaims, TokenPairResponse } from "../types/auth-response.types.ts";

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

function isUserRole(value: unknown): value is UserRole {
  return typeof value === "string" && (USER_ROLES as readonly string[]).includes(value);
}

function isPositiveInteger(value: unknown): value is number {
  return typeof value === "number" && Number.isInteger(value) && value > 0;
}

export function validateLoginValues(values: LoginFormValues): LoginFieldErrors {
  const errors: LoginFieldErrors = {};
  const trimmedEmail = values.email.trim();

  if (trimmedEmail.length === 0) {
    errors.email = "Ingresa tu correo electrónico.";
  } else if (!EMAIL_PATTERN.test(trimmedEmail)) {
    errors.email = "Ingresa un correo electrónico válido.";
  }

  if (values.password.length === 0) {
    errors.password = "Ingresa tu contraseña.";
  }

  return errors;
}

export function isTokenPairResponse(value: unknown): value is TokenPairResponse {
  if (typeof value !== "object" || value === null) {
    return false;
  }

  const record = value as Record<string, unknown>;
  return (
    typeof record.access_token === "string" &&
    record.access_token.length > 0 &&
    typeof record.refresh_token === "string" &&
    record.refresh_token.length > 0
  );
}

export function parseJwtCustomClaims(payload: unknown): JwtCustomClaims | null {
  if (typeof payload !== "object" || payload === null) {
    return null;
  }

  const record = payload as Record<string, unknown>;

  if (!isPositiveInteger(record.user_id)) {
    return null;
  }

  if (record.store_id !== null && !isPositiveInteger(record.store_id)) {
    return null;
  }

  if (!isUserRole(record.role)) {
    return null;
  }

  if (record.type !== "access") {
    return null;
  }

  if (typeof record.sub !== "string") {
    return null;
  }

  if (
    typeof record.iat !== "number" ||
    typeof record.nbf !== "number" ||
    typeof record.exp !== "number"
  ) {
    return null;
  }

  return {
    user_id: record.user_id,
    store_id: record.store_id,
    role: record.role,
    type: record.type,
    sub: record.sub,
    iat: record.iat,
    nbf: record.nbf,
    exp: record.exp,
  };
}
