export interface StoreApiResponse {
  id: number;
  name: string;
  slug: string;
  has_bot_token: boolean;
  bot_token_preview?: string;
  currency: string;
  qr_image_url: string | null;
  owner_telegram_id: number | null;
  settings: Record<string, unknown> | null;
  is_active: boolean;
  created_at: string;
  updated_at: string;
}
