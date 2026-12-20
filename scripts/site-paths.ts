// Shared by sitemap generation and the build-time prerender.
// Data modules import image assets, so slugs are parsed from source text.

import { readFileSync } from "fs";

export interface SitemapEntry {
  path: string;
  changefreq: "weekly" | "monthly";
  priority: string;
}

const read = (p: string) => readFileSync(p, "utf8");

function slugify(value: string | null | undefined) {
  return (value ?? "")
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "");
}

export function productPath(product: {
  slug: string;
  kind: string;
  category: string | null;
  brand: string | null;
}) {
  const slug = encodeURIComponent(slugify(product.slug) || product.slug);
  if (product.kind === "car") return `/cars/${slugify(product.brand) || "vehicle"}/${slug}`;
  if (product.kind === "part") return `/spare-parts/${slug}`;
  const category =
    slugify(product.category) ||
    (/forklift/i.test(product.slug) ? "forklift" : "machinery");
  const brand = slugify(product.brand) || (/forklift/i.test(product.slug) ? "industrial" : "brand");
  return `/machinery/${category}/${brand}/${slug}`;
}

export function staticEntries(): SitemapEntry[] {
  const machineSlugs = [...read("src/data/machines.ts").matchAll(/^\s*slug:\s*"([^"]+)"/gm)].map((m) => m[1]);

  const machinerySrc = read("src/data/machinery.ts");
  const categoryBrandPaths: string[] = [];
  let currentCategory: string | null = null;
  for (const line of machinerySrc.split("\n")) {
    const cat = line.match(/^ {4}id:\s*"([^"]+)"/);
    if (cat) {
      currentCategory = cat[1];
      continue;
    }
    const brand = line.match(/^ {8}id:\s*"([^"]+)"/);
    if (brand && currentCategory) categoryBrandPaths.push(`${currentCategory}/${brand[1]}`);
  }

  const brandsSrc = read("src/data/brands.ts");
  const brandsBlock = brandsSrc.slice(brandsSrc.indexOf("export const BRANDS"));
  const carBrands = [...brandsBlock.matchAll(/^ {2}([a-z0-9-]+):\s*\{/gm)].map((m) => m[1]);

  const showcaseSrc = read("src/data/showcase.ts");
  const showcasePaths: string[] = [];
  for (const b of showcaseSrc.split(/\n  \{\n/).slice(1)) {
    const kind = b.match(/kind:\s*"([^"]+)"/)?.[1];
    const slug = b.match(/slug:\s*"([^"]+)"/)?.[1];
    const category = b.match(/category:\s*"([^"]+)"/)?.[1];
    const brand = b.match(/brand:\s*"([^"]+)"/)?.[1];
    if (!kind || !slug) continue;
    if (kind === "machinery" && category && brand) showcasePaths.push(`/machinery/${category}/${brand}/${slug}`);
    else if (kind === "car" && brand) showcasePaths.push(`/cars/${brand}/${slug}`);
    else if (kind === "part") showcasePaths.push(`/spare-parts/${slug}`);
  }

  const categoryIds = [...new Set(categoryBrandPaths.map((p) => p.split("/")[0]))];

  return [
    { path: "/", changefreq: "weekly", priority: "1.0" },
    { path: "/inventory", changefreq: "weekly", priority: "0.9" },
    { path: "/machinery", changefreq: "weekly", priority: "0.95" },
    { path: "/used-jcb", changefreq: "weekly", priority: "0.95" },
    { path: "/jcb-oman", changefreq: "weekly", priority: "0.93" },
    { path: "/spare-parts", changefreq: "weekly", priority: "0.9" },
    { path: "/cars", changefreq: "weekly", priority: "0.85" },
    { path: "/faq", changefreq: "monthly", priority: "0.7" },
    { path: "/invest/vision-2040", changefreq: "weekly", priority: "0.8" },
    ...categoryIds.map((c) => ({ path: `/machinery/${c}`, changefreq: "weekly" as const, priority: "0.9" })),
    ...machineSlugs.map((s) => ({ path: `/machinery/${s}`, changefreq: "monthly" as const, priority: "0.8" })),
    ...categoryBrandPaths.map((p) => ({ path: `/machinery/${p}`, changefreq: "monthly" as const, priority: "0.7" })),
    ...carBrands.map((b) => ({ path: `/cars/${b}`, changefreq: "monthly" as const, priority: "0.7" })),
    ...showcasePaths.map((p) => ({ path: p, changefreq: "monthly" as const, priority: "0.8" })),
  ];
}

function loadLocalEnv() {
  if (process.env.VITE_SUPABASE_URL && process.env.VITE_SUPABASE_PUBLISHABLE_KEY) return;
  try {
    for (const line of read(".env").split("\n")) {
      const match = line.match(/^([A-Z0-9_]+)=(.*)$/);
      if (!match || process.env[match[1]]) continue;
      process.env[match[1]] = match[2].replace(/^"|"$/g, "");
    }
  } catch {
    /* CI without a local .env still builds the static routes. */
  }
}

/** Published catalogue rows. Failure leaves the static route list intact. */
export async function publishedProductPaths(): Promise<string[]> {
  loadLocalEnv();
  const supabaseUrl = process.env.VITE_SUPABASE_URL;
  const key = process.env.VITE_SUPABASE_PUBLISHABLE_KEY;
  if (!supabaseUrl || !key) return [];
  try {
    const response = await fetch(
      `${supabaseUrl}/rest/v1/admin_products?select=slug,kind,category,brand&published=eq.true`,
      { headers: { apikey: key, Authorization: `Bearer ${key}` } },
    );
    if (!response.ok) return [];
    const rows = (await response.json()) as {
      slug: string;
      kind: string;
      category: string | null;
      brand: string | null;
    }[];
    if (!Array.isArray(rows)) return [];
    return rows.filter((row) => row.slug && row.kind).map((row) => productPath(row));
  } catch {
    return [];
  }
}

export async function collectEntries(): Promise<SitemapEntry[]> {
  const entries = staticEntries();
  const seen = new Set(entries.map((entry) => entry.path));
  for (const path of await publishedProductPaths()) {
    if (seen.has(path)) continue;
    seen.add(path);
    entries.push({ path, changefreq: "weekly", priority: "0.8" });
  }
  return entries;
}

export function withLocales(paths: string[]): string[] {
  const out: string[] = [];
  for (const path of paths) {
    out.push(path);
    out.push(path === "/" ? "/ar" : `/ar${path}`);
  }
  return out;
}
