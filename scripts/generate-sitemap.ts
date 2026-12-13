// Runs before `vite dev` and `vite build`. Writes public/sitemap.xml.

import { writeFileSync } from "fs";
import { resolve } from "path";
import { collectEntries, type SitemapEntry } from "./site-paths";

const BASE_URL = "https://www.adnex.world";

function escapeXml(value: string) {
  return value.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
}

function localized(path: string, lang: "en" | "ar") {
  if (lang === "en") return path;
  return path === "/" ? "/ar" : `/ar${path}`;
}

function generateSitemap(entries: SitemapEntry[], lastmod: string) {
  const urls = entries.map((entry) => {
    const en = `${BASE_URL}${localized(entry.path, "en")}`;
    const ar = `${BASE_URL}${localized(entry.path, "ar")}`;
    return [
      `  <url>`,
      `    <loc>${escapeXml(en)}</loc>`,
      `    <lastmod>${lastmod}</lastmod>`,
      `    <changefreq>${entry.changefreq}</changefreq>`,
      `    <priority>${entry.priority}</priority>`,
      `    <xhtml:link rel="alternate" hreflang="en" href="${escapeXml(en)}" />`,
      `    <xhtml:link rel="alternate" hreflang="ar" href="${escapeXml(ar)}" />`,
      `    <xhtml:link rel="alternate" hreflang="x-default" href="${escapeXml(en)}" />`,
      `  </url>`,
      `  <url>`,
      `    <loc>${escapeXml(ar)}</loc>`,
      `    <lastmod>${lastmod}</lastmod>`,
      `    <changefreq>${entry.changefreq}</changefreq>`,
      `    <priority>${entry.priority}</priority>`,
      `    <xhtml:link rel="alternate" hreflang="en" href="${escapeXml(en)}" />`,
      `    <xhtml:link rel="alternate" hreflang="ar" href="${escapeXml(ar)}" />`,
      `    <xhtml:link rel="alternate" hreflang="x-default" href="${escapeXml(en)}" />`,
      `  </url>`,
    ].join("\n");
  });

  return [
    `<?xml version="1.0" encoding="UTF-8"?>`,
    `<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">`,
    ...urls,
    `</urlset>`,
    ``,
  ].join("\n");
}

const entries = await collectEntries();
const lastmod = new Date().toISOString().slice(0, 10);
writeFileSync(resolve("public/sitemap.xml"), generateSitemap(entries, lastmod));
console.log(`sitemap.xml written (${entries.length} paths, ${entries.length * 2} URLs, lastmod ${lastmod})`);
