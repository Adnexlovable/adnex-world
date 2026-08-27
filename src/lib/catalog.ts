import { supabase } from "@/integrations/supabase/client";
import { MACHINERY_CATEGORIES } from "@/data/machinery";

/** Canonical extra category for spare parts (was "Touring Gear / Outdoor Accessories"). */
export const SPARE_PARTS_CATEGORY = {
  id: "machinery-spare-parts",
  name: "Machinery Spare Parts",
};

/** Every category selectable in the admin panel, in the exact stored spelling. */
export const CATEGORY_OPTIONS = [
  ...MACHINERY_CATEGORIES.map((c) => ({ id: c.id, name: c.name, brands: c.brands })),
  { ...SPARE_PARTS_CATEGORY, brands: [] as { id: string; name: string; models: { name: string }[] }[] },
];

/** Loose slug used to compare admin-entered strings with route params. */
export const slugifyValue = (value: string | null | undefined) =>
  (value ?? "")
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "");

export interface CatalogProduct {
  id: string;
  slug: string;
  title: string;
  model: string | null;
  brand: string | null;
  category: string | null;
  description: string | null;
  cover_image: string | null;
  images: string[];
  specs: Record<string, string>;
}

const toSpecs = (raw: unknown): Record<string, string> => {
  if (!raw || typeof raw !== "object") return {};
  const out: Record<string, string> = {};
  for (const [k, v] of Object.entries(raw as Record<string, unknown>)) {
    if (v !== null && v !== undefined && typeof v !== "object") out[k] = String(v);
  }
  return out;
};

/**
 * Fetch published products for a category + brand. Matching is slug-based and
 * case-insensitive so admin-entered strings can never mismatch route params.
 */
export async function fetchBrandProducts(
  categorySlug: string,
  brandSlug: string,
): Promise<CatalogProduct[]> {
  const { data, error } = await supabase
    .from("admin_products")
    .select(
      "id, slug, title, model, brand, category, description, cover_image, images, specs",
    )
    .eq("published", true)
    .order("created_at", { ascending: false });

  if (error || !data) return [];

  return data
    .filter(
      (row) =>
        slugifyValue(row.category) === slugifyValue(categorySlug) &&
        slugifyValue(row.brand) === slugifyValue(brandSlug),
    )
    .map((row) => ({
      id: row.id,
      slug: row.slug,
      title: row.title,
      model: row.model,
      brand: row.brand,
      category: row.category,
      description: row.description,
      cover_image: row.cover_image,
      images: Array.isArray(row.images) ? (row.images as string[]) : [],
      specs: toSpecs(row.specs),
    }));
}

/** Fetch every published product in a category (used by the spare parts section). */
export async function fetchCategoryProducts(
  categorySlug: string,
): Promise<CatalogProduct[]> {
  const { data, error } = await supabase
    .from("admin_products")
    .select(
      "id, slug, title, model, brand, category, description, cover_image, images, specs",
    )
    .eq("published", true)
    .order("created_at", { ascending: false });

  if (error || !data) return [];

  return data
    .filter((row) => slugifyValue(row.category) === slugifyValue(categorySlug))
    .map((row) => ({
      id: row.id,
      slug: row.slug,
      title: row.title,
      model: row.model,
      brand: row.brand,
      category: row.category,
      description: row.description,
      cover_image: row.cover_image,
      images: Array.isArray(row.images) ? (row.images as string[]) : [],
      specs: toSpecs(row.specs),
    }));
}



/** Pull an HP / hours style headline value out of a product's specs. */
export function powerOrHours(product: CatalogProduct): string | null {
  const entries = Object.entries(product.specs);
  const match = entries.find(([k]) => /(^|\b)(hp|power|horsepower|hours|hrs)\b/i.test(k));
  if (match) return `${match[1]}`;
  return null;
}
