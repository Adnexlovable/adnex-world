// @ts-nocheck — Node SSR entry; the app tsconfig is DOM-only.
import { renderToPipeableStream } from "react-dom/server";
import { PassThrough } from "node:stream";
import type { ReactElement } from "react";
import { HelmetProvider, type HelmetServerState } from "react-helmet-async";
import { StaticRouter } from "react-router-dom/server";
import { PrefetchContext, prefetchListing, type PrefetchPayload } from "./lib/prefetch";
import { languageFromPath } from "./lib/site";
import App from "./App";

export interface RenderedPage {
  html: string;
  head: string;
  lang: "en" | "ar";
  dir: "ltr" | "rtl";
  prefetch: PrefetchPayload | null;
}

function renderHtml(element: ReactElement): Promise<string> {
  return new Promise((resolve, reject) => {
    const pass = new PassThrough();
    const chunks: Buffer[] = [];
    pass.on("data", (chunk) => chunks.push(Buffer.from(chunk)));
    pass.on("end", () => resolve(Buffer.concat(chunks).toString("utf8")));
    pass.on("error", reject);

    let settled = false;
    const fail = (error: unknown) => {
      if (settled) return;
      settled = true;
      reject(error instanceof Error ? error : new Error(String(error)));
    };

    const { pipe, abort } = renderToPipeableStream(element, {
      onAllReady() {
        if (settled) return;
        settled = true;
        pipe(pass);
      },
      onError: fail,
    });

    setTimeout(() => {
      abort();
      fail(new Error("SSR timed out"));
    }, 20000).unref();
  });
}

export async function render(url: string): Promise<RenderedPage> {
  const prefetch = await prefetchListing(url);
  const helmetContext = {} as { helmet?: HelmetServerState };
  const html = await renderHtml(
    <HelmetProvider context={helmetContext}>
      <PrefetchContext.Provider value={prefetch}>
        <StaticRouter location={url}>
          <App />
        </StaticRouter>
      </PrefetchContext.Provider>
    </HelmetProvider>,
  );

  const helmet = helmetContext.helmet;
  const head = helmet
    ? [helmet.title, helmet.meta, helmet.link, helmet.script]
        .map((part) => part?.toString?.() ?? "")
        .filter(Boolean)
        .join("\n")
    : "";
  const lang = languageFromPath(url);
  return { html, head, lang, dir: lang === "ar" ? "rtl" : "ltr", prefetch };
}
