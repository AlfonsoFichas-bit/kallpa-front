import { apiRequest } from "../../../shared/lib/api-client.ts";
import type { Store } from "../entities/store.entity.ts";
import { storeFromResponse } from "../mappers/store.mapper.ts";
import type { StoreApiResponse } from "../types/store-response.types.ts";

export async function getStoreById(
  storeId: number,
  accessToken: string,
  signal?: AbortSignal,
): Promise<Store> {
  const response = await apiRequest<StoreApiResponse>(`/v1/stores/${storeId}`, {
    accessToken,
    signal,
  });

  return storeFromResponse(response);
}
