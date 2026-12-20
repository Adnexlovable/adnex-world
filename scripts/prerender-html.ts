// After the client and SSR builds, write one HTML file per public route so
// crawlers and link-preview bots see titles, meta tags and main text.

import { mkdirSync, readFileSync, writeFileSync } from "fs";
import { dirname, resolve } from "path";
import { pathToFileURL } from "url";
import { collectEntries, withLocales } from "./site-paths";

const DIST = resolve("dist");
const NOT_FOUND_PATH = "/__prerender-not-found__";

function stripSeo(html: string) {
  return html
    .replace(/<title>[\s\S]*?<\/title>/gi, "")
    .replace(/<meta\b[^>]*(?:name="description"|name="robots"|property="og:|name="twitter:)[^>]*>/gi, "")
    .replace(/<link\b[^>]*rel="canonical"[^>]*>/gi, "")
    .replace(/<link\b[^>]*rel="alternate"[^>]*>/gi, "")
    .replace(/<script\b[^>]*type="application\/ld\+json"[^>]*>[\s\S]*?<\/script>/gi, "");
}

function applyPage(template: string, rendered: { html: string; head: string; lang: string; dir: string }, preload: string) {
  let page = stripSeo(template);
  page = page.replace("<html lang=\"en\">", `<html lang="${rendered.lang}" dir="${rendered.dir}">`);
  page = page.replace("<!--prerender-head-->", `${preload}\n${rendered.head}`);
  page = page.replace("<!--prerender-body-->", rendered.html);
  page = page
    .replaceAll("hrefLang=", "hreflang=")
    .replaceAll("fetchPriority=", "fetchpriority=")
    .replaceAll("imageSrcSet=", "imagesrcset=")
    .replaceAll("imageSizes=", "imagesizes=");
  return page.startsWith("<!doctype") ? page : `<!doctype html>\n${page}`;
}

function pageSource(route: string): string | null {
  if (route === NOT_FOUND_PATH) return "src/pages/NotFound.tsx";
  const bare = route === "/ar" ? "/" : route.startsWith("/ar/") ? route.slice(3) : route;
  const parts = bare.split("/").filter(Boolean);
  if (!parts.length) return null;
  if (parts[0] === "inventory") return "src/pages/Inventory.tsx";
  if (parts[0] === "invest") return "src/pages/Vision2040.tsx";
  if (parts[0] === "faq") return "src/pages/Faq.tsx";
  if (parts[0] === "machinery" && parts.length === 1) return "src/pages/MachineryHub.tsx";
  if (parts[0] === "used-jcb" || parts[0] === "jcb-oman") return "src/pages/JcbLanding.tsx";
  if (parts[0] === "cars" && parts.length === 1) return "src/pages/CarsHub.tsx";
  if (parts[0] === "spare-parts" && parts.length === 1) return "src/pages/SparePartsHub.tsx";
  if (parts[0] === "machinery" && parts.length === 2) return "src/pages/MachineryRoute.tsx";
  if (parts[0] === "machinery" && parts.length === 3) return "src/pages/MachineryBrandDetail.tsx";
  if (parts[0] === "machinery") return "src/pages/ShowcaseDetail.tsx";
  if (parts[0] === "cars" && parts.length === 2) return "src/pages/BrandDetail.tsx";
  if (parts[0] === "cars") return "src/pages/ShowcaseDetail.tsx";
  if (parts[0] === "spare-parts") return "src/pages/ShowcaseDetail.tsx";
  return "src/pages/NotFound.tsx";
}

function preloadTags(source: string | null, manifest: Record<string, { file?: string; imports?: string[]; isEntry?: boolean }>) {
  if (!source) return "";
  const files: string[] = [];
  const seen = new Set<string>();
  const walk = (key: string) => {
    if (seen.has(key)) return;
    seen.add(key);
    const item = manifest[key];
    if (!item || item.isEntry) return;
    if (item.file) files.push(item.file);
    for (const dep of item.imports ?? []) walk(dep);
  };
  walk(source);
  return [...new Set(files)].map((file) => `<link rel="modulepreload" href="/${file}">`).join("\n");
}

const template = readFileSync(resolve(DIST, "index.html"), "utf8");
const shell = stripSeo(template)
  .replace("<!--prerender-head-->", `<meta name="robots" content="noindex, nofollow" />\n<title>ADNEX</title>`)
  .replace("<!--prerender-body-->", "");
writeFileSync(resolve(DIST, "shell.html"), shell.startsWith("<!doctype") ? shell : `<!doctype html>\n${shell}`);

const manifest = JSON.parse(readFileSync(resolve(DIST, ".vite/manifest.json"), "utf8"));
const { render } = await import(pathToFileURL(resolve("dist-server/entry-server.js")).href);
const entries = await collectEntries();
const routes = [...withLocales(entries.map((entry) => entry.path)), NOT_FOUND_PATH];

let failed = 0;
for (const route of routes) {
  const rendered = await render(route);
  if (!rendered.head.includes("<title") || !rendered.html.includes("<h1")) {
    console.error(`Prerender missing title or h1: ${route}`);
    failed += 1;
    continue;
  }
  let page = applyPage(template, rendered, preloadTags(pageSource(route), manifest));
  if (rendered.prefetch) {
    const json = JSON.stringify(rendered.prefetch).replace(/</g, "\\u003c");
    page = page.replace("</head>", `<script>window.__ADNEX_PREFETCH__=${json}</script>\n</head>`);
  }
  if (route === NOT_FOUND_PATH) {
    page = page.replaceAll("/__prerender-not-found__", "/");
    writeFileSync(resolve(DIST, "404.html"), page);
    continue;
  }
  const out = route === "/" ? resolve(DIST, "index.html") : resolve(DIST, `.${route}`, "index.html");
  mkdirSync(dirname(out), { recursive: true });
  writeFileSync(out, page);
}

if (failed) {
  console.error(`Prerender failed for ${failed} route(s)`);
  process.exit(1);
}
console.log(`Prerendered ${routes.length - 1} routes + 404.html`);
