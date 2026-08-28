// Runs before `vite dev` and `vite build` (predev/prebuild hooks); writes public/sitemap.xml.
// Data files import image assets, so slugs are parsed from source text instead of imported.

import { readFileSync, writeFileSync } from "fs";
import { resolve } from "path";

const BASE_URL = "https://adnex.world";

interface SitemapEntry {
  path: string;
  changefreq?: "always" | "hourly" | "daily" | "weekly" | "monthly" | "yearly" | "never";
  priority?: string;
}

const read = (p: string) => readFileSync(resolve(p), "utf8");

// --- /machinery/:slug ---
const machineSlugs = [...read("src/data/machines.ts").matchAll(/^\s*slug:\s*"([^"]+)"/gm)].map(
  (m) => m[1],
);

// --- /machinery/:category/:brand ---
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

// --- /cars/:brand ---
const brandsSrc = read("src/data/brands.ts");
const brandsBlock = brandsSrc.slice(brandsSrc.indexOf("export const BRANDS"));
const carBrands = [...brandsBlock.matchAll(/^ {2}([a-z0-9-]+):\s*\{/gm)].map((m) => m[1]);

// --- Tier 3 showcase detail pages ---
const showcaseSrc = read("src/data/showcase.ts");
const showcasePaths: string[] = [];
{
  const blocks = showcaseSrc.split(/\n  \{\n/).slice(1);
  for (const b of blocks) {
    const kind = b.match(/kind:\s*"([^"]+)"/)?.[1];
    const slug = b.match(/slug:\s*"([^"]+)"/)?.[1];
    const category = b.match(/category:\s*"([^"]+)"/)?.[1];
    const brand = b.match(/brand:\s*"([^"]+)"/)?.[1];
    if (!kind || !slug) continue;
    if (kind === "machinery" && category && brand)
      showcasePaths.push(`/machinery/${category}/${brand}/${slug}`);
    else if (kind === "car" && brand) showcasePaths.push(`/cars/${brand}/${slug}`);
    else if (kind === "part") showcasePaths.push(`/spare-parts/${slug}`);
  }
}

const categoryIds = [...new Set(categoryBrandPaths.map((p) => p.split("/")[0]))];

const entries: SitemapEntry[] = [
  { path: "/", changefreq: "weekly", priority: "1.0" },
  ...categoryIds.map((c) => ({
    path: `/machinery/${c}`,
    changefreq: "weekly" as const,
    priority: "0.9",
  })),
  ...machineSlugs.map((s) => ({
    path: `/machinery/${s}`,
    changefreq: "monthly" as const,
    priority: "0.8",
  })),
  ...categoryBrandPaths.map((p) => ({
    path: `/machinery/${p}`,
    changefreq: "monthly" as const,
    priority: "0.7",
  })),
  ...carBrands.map((b) => ({
    path: `/cars/${b}`,
    changefreq: "monthly" as const,
    priority: "0.7",
  })),
  ...showcasePaths.map((p) => ({
    path: p,
    changefreq: "monthly" as const,
    priority: "0.8",
  })),
];

function generateSitemap(entries: SitemapEntry[]) {
  const urls = entries.map((e) =>
    [
      `  <url>`,
      `    <loc>${BASE_URL}${e.path}</loc>`,
      e.changefreq ? `    <changefreq>${e.changefreq}</changefreq>` : null,
      e.priority ? `    <priority>${e.priority}</priority>` : null,
      `  </url>`,
    ]
      .filter(Boolean)
      .join("\n"),
  );

  return [
    `<?xml version="1.0" encoding="UTF-8"?>`,
    `<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">`,
    ...urls,
    `</urlset>`,
  ].join("\n");
}

writeFileSync(resolve("public/sitemap.xml"), generateSitemap(entries));
console.log(`sitemap.xml written (${entries.length} entries)`);
