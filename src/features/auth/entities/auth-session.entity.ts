import type { UserRole } from "../constants/auth.constants.ts";

export interface AuthTokens {
  accessToken: string;
  refreshToken: string;
}

export interface AuthUser {
  userId: number;
  storeId: number | null;
  role: UserRole;
}

export interface AuthSession {
  tokens: AuthTokens;
  user: AuthUser;
  issuedAt: string;
  expiresAt: string;
}

export interface LoginFormValues {
  email: string;
  password: string;
}

export interface LoginFieldErrors {
  email?: string;
  password?: string;
}
