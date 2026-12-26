import type { Store } from "../entities/store.entity.ts";
import type { StoreApiResponse } from "../types/store-response.types.ts";

export function storeFromResponse(response: StoreApiResponse): Store {
  return {
    id: response.id,
    name: response.name,
    slug: response.slug,
    currency: response.currency,
    isActive: response.is_active,
    hasBotToken: response.has_bot_token,
    createdAt: response.created_at,
  };
}
