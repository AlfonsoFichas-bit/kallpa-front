import type { UserRole } from "../constants/auth.constants.ts";

export interface LoginRequestPayload {
  email: string;
  password: string;
}

export interface RefreshRequestPayload {
  refresh_token: string;
}

export interface TokenPairResponse {
  access_token: string;
  refresh_token: string;
}

export interface JwtCustomClaims {
  user_id: number;
  store_id: number | null;
  role: UserRole;
  type: "access";
  sub: string;
  iat: number;
  nbf: number;
  exp: number;
}
