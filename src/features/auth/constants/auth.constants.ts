export const USER_ROLES = ["superadmin", "store_owner", "sales_agent"] as const;
export type UserRole = (typeof USER_ROLES)[number];

export const ROLE_LABELS: Record<UserRole, string> = {
  superadmin: "Superadmin",
  store_owner: "Propietario",
  sales_agent: "Agente de ventas",
};

export const AUTH_ENDPOINTS = {
  login: "/v1/auth/login",
  refresh: "/v1/auth/refresh",
} as const;

export const AUTH_STORAGE_KEY = "kallpa.auth.tokens";
export const TOKEN_EXPIRY_SKEW_MS = 30_000;
