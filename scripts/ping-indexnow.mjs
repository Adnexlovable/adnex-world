#!/usr/bin/env node
/**
 * Notify IndexNow (Bing, Yandex and participating engines) of updated ADNEX URLs.
 * Run after deploy: node scripts/ping-indexnow.mjs
 */

import { readFileSync } from "node:fs";
import { resolve } from "node:path";

const HOST = "www.adnex.world";
const KEY = "283ce9be9f0f770fedc367174f4f1827";
const KEY_LOCATION = `https://${HOST}/${KEY}.txt`;
const ENDPOINT = "https://api.indexnow.org/indexnow";

function urlsFromSitemap(xml) {
  return [...xml.matchAll(/<loc>(https:\/\/www\.adnex\.world[^<]*)<\/loc>/g)].map((match) => match[1]);
}

const sitemap = readFileSync(resolve("public/sitemap.xml"), "utf8");
const urlList = [...new Set(urlsFromSitemap(sitemap))];

if (!urlList.length) {
  console.error("No URLs found in public/sitemap.xml");
  process.exit(1);
}

const response = await fetch(ENDPOINT, {
  method: "POST",
  headers: { "Content-Type": "application/json; charset=utf-8" },
  body: JSON.stringify({
    host: HOST,
    key: KEY,
    keyLocation: KEY_LOCATION,
    urlList,
  }),
});

const body = await response.text();
if (!response.ok) {
  console.error(`IndexNow failed (${response.status}): ${body}`);
  process.exit(1);
}

console.log(`IndexNow accepted ${urlList.length} URLs (${response.status}).`);
