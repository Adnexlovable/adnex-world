// Runs before `vite dev` and `vite build` (predev/prebuild hooks); writes public/sitemap.xml.

import { writeFileSync } from "fs";
import { resolve } from "path";

import { machines } from "../src/data/machines";
import { MACHINERY_CATEGORIES } from "../src/data/machinery";
import { BRANDS } from "../src/data/brands";

const BASE_URL = "https://adnex.world";

interface SitemapEntry {
  path: string;
  changefreq?: "always" | "hourly" | "daily" | "weekly" | "monthly" | "yearly" | "never";
  priority?: string;
}

const entries: SitemapEntry[] = [
  { path: "/", changefreq: "weekly", priority: "1.0" },
  ...machines.map((m) => ({
    path: `/machinery/${m.slug}`,
    changefreq: "monthly" as const,
    priority: "0.8",
  })),
  ...MACHINERY_CATEGORIES.flatMap((c) =>
    c.brands.map((b) => ({
      path: `/machinery/${c.id}/${b.id}`,
      changefreq: "monthly" as const,
      priority: "0.7",
    })),
  ),
  ...Object.keys(BRANDS).map((slug) => ({
    path: `/cars/${slug}`,
    changefreq: "monthly" as const,
    priority: "0.7",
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
