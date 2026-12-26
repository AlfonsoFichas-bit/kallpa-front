import { apiRequest } from "../../../shared/lib/api-client.ts";
import { ApiError } from "../../../shared/types/api.types.ts";
import { AUTH_ENDPOINTS } from "../constants/auth.constants.ts";
import { isTokenPairResponse } from "../schemas/auth.schema.ts";
import type {
  LoginRequestPayload,
  RefreshRequestPayload,
  TokenPairResponse,
} from "../types/auth-response.types.ts";

export async function loginRequest(payload: LoginRequestPayload): Promise<TokenPairResponse> {
  const response = await apiRequest<unknown>(AUTH_ENDPOINTS.login, {
    method: "POST",
    body: {
      email: payload.email.trim(),
      password: payload.password,
    },
  });

  if (!isTokenPairResponse(response)) {
    throw new ApiError(500, "invalid authentication response");
  }

  return response;
}

export async function refreshTokenRequest(
  payload: RefreshRequestPayload,
): Promise<TokenPairResponse> {
  const response = await apiRequest<unknown>(AUTH_ENDPOINTS.refresh, {
    method: "POST",
    body: payload,
  });

  if (!isTokenPairResponse(response)) {
    throw new ApiError(500, "invalid refresh response");
  }

  return response;
}
