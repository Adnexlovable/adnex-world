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

/** Component types available for spare parts. */
export const PART_CATEGORY_OPTIONS = [
  "Hydraulics",
  "Engine",
  "Filters",
  "Undercarriage",
  "Electrical",
  "Transmission",
  "Brakes & Axles",
  "Cabin & Body",
];

/** Loose slug used to compare admin-entered strings with route params. */
export const slugifyValue = (value: string | null | undefined) =>
  (value ?? "")
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "");

export interface ProductSpec {
  label: string;
  value: string;
}

export interface CatalogProduct {
  id: string;
  kind: string;
  slug: string;
  title: string;
  model: string | null;
  brand: string | null;
  category: string | null;
  description: string | null;
  long_description?: string | null;
  price?: number | null;
  cover_image: string | null;
  images: string[];
  /** Ordered spec rows, exactly as rendered on the public detail page. */
  specs: ProductSpec[];
  features?: string[];
}

/** Accepts both the new ordered array shape and the legacy object shape. */
export const toSpecs = (raw: unknown): ProductSpec[] => {
  if (Array.isArray(raw)) {
    return raw
      .map((row) => {
        if (!row || typeof row !== "object") return null;
        const r = row as Record<string, unknown>;
        const label = String(r.label ?? r.name ?? "").trim();
        const value = String(r.value ?? "").trim();
        return label && value ? { label, value } : null;
      })
      .filter((r): r is ProductSpec => !!r);
  }
  if (raw && typeof raw === "object") {
    return Object.entries(raw as Record<string, unknown>)
      .filter(([, v]) => v !== null && v !== undefined && typeof v !== "object" && String(v).trim())
      .map(([label, value]) => ({ label, value: String(value) }));
  }
  return [];
};

const toStringList = (raw: unknown): string[] =>
  Array.isArray(raw) ? raw.filter((x) => typeof x === "string") : [];

const SELECT_COLUMNS =
  "id, kind, slug, title, model, brand, category, description, long_description, price, cover_image, images, specs, features";

const mapRow = (row: any): CatalogProduct => ({
  id: row.id,
  kind: row.kind,
  slug: row.slug,
  title: row.title,
  model: row.model,
  brand: row.brand,
  category: row.category,
  description: row.description,
  long_description: row.long_description ?? null,
  price: row.price ?? null,
  cover_image: row.cover_image,
  images: toStringList(row.images),
  specs: toSpecs(row.specs),
  features: toStringList(row.features),
});

async function fetchPublished(): Promise<CatalogProduct[]> {
  const { data, error } = await supabase
    .from("admin_products")
    .select(SELECT_COLUMNS)
    .eq("published", true)
    .order("created_at", { ascending: false });
  if (error || !data) return [];
  return data.map(mapRow);
}

/**
 * Fetch published products for a category + brand. Matching is slug-based and
 * case-insensitive so admin-entered strings can never mismatch route params.
 */
export async function fetchBrandProducts(
  categorySlug: string,
  brandSlug: string,
): Promise<CatalogProduct[]> {
  const rows = await fetchPublished();
  return rows.filter(
    (row) =>
      slugifyValue(row.category) === slugifyValue(categorySlug) &&
      slugifyValue(row.brand) === slugifyValue(brandSlug),
  );
}

/** Fetch every published product in a category. */
export async function fetchCategoryProducts(
  categorySlug: string,
): Promise<CatalogProduct[]> {
  const rows = await fetchPublished();
  return rows.filter((row) => slugifyValue(row.category) === slugifyValue(categorySlug));
}

/** Published spare parts — new `part` rows plus legacy category-tagged rows. */
export async function fetchSparePartProducts(): Promise<CatalogProduct[]> {
  const rows = await fetchPublished();
  return rows.filter(
    (row) =>
      row.kind === "part" ||
      slugifyValue(row.category) === slugifyValue(SPARE_PARTS_CATEGORY.id) ||
      slugifyValue(row.category) === slugifyValue(SPARE_PARTS_CATEGORY.name),
  );
}

/** Published cars for a brand slug. */
export async function fetchCarProducts(brandSlug: string): Promise<CatalogProduct[]> {
  const rows = await fetchPublished();
  return rows.filter(
    (row) => row.kind === "car" && slugifyValue(row.brand) === slugifyValue(brandSlug),
  );
}

/** Single published product by slug — powers the deep detail pages. */
export async function fetchProductBySlug(slug: string): Promise<CatalogProduct | null> {
  const { data, error } = await supabase
    .from("admin_products")
    .select(SELECT_COLUMNS)
    .eq("published", true)
    .eq("slug", slug)
    .maybeSingle();
  if (error || !data) return null;
  return mapRow(data);
}

/** Pull an HP / hours style headline value out of a product's specs. */
export function powerOrHours(product: CatalogProduct): string | null {
  const match = product.specs.find((s) =>
    /(^|\b)(hp|power|horsepower|hours|hrs|engine)\b/i.test(s.label),
  );
  return match ? match.value : null;
}

/**
 * Copy-paste spec parser. Admins paste raw multi-line specification text and
 * every "Label: Value" line becomes a row in the public specification table.
 * Lines without a separator are kept as key highlights.
 */
export function parseSpecText(text: string): { specs: ProductSpec[]; highlights: string[] } {
  const specs: ProductSpec[] = [];
  const highlights: string[] = [];
  for (const raw of (text ?? "").split(/\r?\n/)) {
    const line = raw.replace(/^[\s•\-*]+/, "").trim();
    if (!line) continue;
    const m = line.match(/^(.{1,60}?)\s*[:：]\s*(.+)$/) || line.match(/^(.{1,40}?)\s+[–—]\s+(.+)$/);
    if (m) specs.push({ label: m[1].trim(), value: m[2].trim() });
    else highlights.push(line);
  }
  return { specs, highlights };
}

/** Inverse of {@link parseSpecText} — used to refill the editor textarea. */
export function formatSpecText(specs: ProductSpec[], highlights: string[] = []): string {
  return [...specs.map((s) => `${s.label}: ${s.value}`), ...highlights].join("\n");
}
