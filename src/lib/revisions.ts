import { supabase } from "@/integrations/supabase/client";

/** Columns captured in a revision snapshot — everything the editor can change. */
export const REVISION_COLUMNS = [
  "kind",
  "slug",
  "title",
  "category",
  "brand",
  "model",
  "price",
  "color",
  "description",
  "long_description",
  "variants",
  "options",
  "features",
  "specs",
  "images",
  "cover_image",
  "status",
  "published",
] as const;

export interface ProductRevision {
  id: string;
  product_id: string;
  snapshot: Record<string, unknown>;
  note: string | null;
  created_at: string;
}

export const listRevisions = async (productId: string): Promise<ProductRevision[]> => {
  const { data, error } = await supabase
    .from("product_revisions")
    .select("id, product_id, snapshot, note, created_at")
    .eq("product_id", productId)
    .order("created_at", { ascending: false })
    .limit(30);
  if (error) throw error;
  return (data ?? []) as unknown as ProductRevision[];
};

/** Snapshot the *current* stored row before overwriting it, so the change can be undone. */
export const snapshotProduct = async (productId: string, note: string) => {
  const { data } = await supabase
    .from("admin_products")
    .select(REVISION_COLUMNS.join(", "))
    .eq("id", productId)
    .maybeSingle();
  if (!data) return;
  const { error } = await supabase.from("product_revisions").insert({
    product_id: productId,
    snapshot: data as unknown as Record<string, unknown>,
    note: note.slice(0, 200),
  });
  if (error) throw error;
};

/** Restore a stored snapshot back onto the live row (itself snapshotted first). */
export const restoreRevision = async (revision: ProductRevision) => {
  await snapshotProduct(revision.product_id, "Before restore");
  const payload = { ...revision.snapshot } as Record<string, unknown>;
  delete payload.published; // derived from status by the database
  const { error } = await supabase
    .from("admin_products")
    .update(payload)
    .eq("id", revision.product_id);
  if (error) throw error;
};
