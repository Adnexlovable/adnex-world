import { supabase } from "@/integrations/supabase/client";

export const PRODUCT_BUCKET = "product-images";
/** Short-lived signed URLs, generated on demand. */
export const SIGNED_URL_TTL = 60 * 60; // 1 hour

/** Legacy rows may still hold full signed URLs; new rows hold storage paths only. */
export const isStoragePath = (value: string) => !/^https?:\/\//i.test(value);

/** Extract the storage path from either a stored path or a legacy signed URL. */
export function toStoragePath(value: string): string | null {
  if (isStoragePath(value)) return value.replace(/^\/+/, "");
  const match = value.match(/\/object\/(?:sign|public)\/product-images\/([^?]+)/);
  return match ? decodeURIComponent(match[1]) : null;
}

/** Resolve a stored value to a displayable URL (short-lived signed URL for paths). */
export async function resolveImageUrl(value: string): Promise<string> {
  const path = toStoragePath(value);
  if (!path) return value;
  const { data } = await supabase.storage
    .from(PRODUCT_BUCKET)
    .createSignedUrl(path, SIGNED_URL_TTL);
  return data?.signedUrl ?? (isStoragePath(value) ? "" : value);
}

export async function resolveImageUrls(values: string[]): Promise<string[]> {
  return Promise.all(values.map(resolveImageUrl));
}

/** Physically remove files so no outstanding URL can keep serving them. */
export async function removeStoredImages(values: string[]) {
  const paths = values.map(toStoragePath).filter((p): p is string => !!p);
  if (!paths.length) return;
  await supabase.storage.from(PRODUCT_BUCKET).remove(paths);
}
