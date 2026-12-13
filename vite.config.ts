import { spawnSync } from "node:child_process";
import { defineConfig, type Plugin } from "vite";
import react from "@vitejs/plugin-react-swc";
import fs from "fs";
import path from "path";
import { componentTagger } from "lovable-tagger";
import { mcpPlugin } from "@lovable.dev/mcp-js/stacks/supabase/vite";

/** Point SSR image imports at the client build's hashed files. */
function clientAssetUrls(): Plugin {
  return {
    name: "client-asset-urls",
    enforce: "pre",
    load(id) {
      const manifestPath = process.env.SSR_ASSET_MANIFEST;
      if (!manifestPath || !fs.existsSync(manifestPath)) return null;
      const clean = id.split("?")[0];
      if (!/\.(png|jpe?g|webp|avif|gif|svg)$/i.test(clean)) return null;
      const manifest = JSON.parse(fs.readFileSync(manifestPath, "utf8")) as Record<string, { file?: string }>;
      const norm = clean.replace(/\\/g, "/");
      const srcAt = norm.lastIndexOf("/src/");
      const rel = srcAt >= 0 ? norm.slice(srcAt + 1) : "";
      const file = rel ? manifest[rel]?.file : undefined;
      if (!file) return null;
      return `export default "/${file}";`;
    },
  };
}

/** Vercel runs `vite build`. Prerender in that same build so each route's HTML is in dist. */
function prerenderAfterClientBuild(mode: string): Plugin {
  return {
    name: "adnex-prerender",
    apply: "build",
    closeBundle() {
      if (mode !== "production" || process.env.ADNEX_SSR_BUILD === "1") return;
      const shared = { ...process.env, ADNEX_SSR_BUILD: "1", SSR_ASSET_MANIFEST: "dist/.vite/manifest.json" };
      const ssr = spawnSync(
        process.execPath,
        [path.resolve("node_modules/vite/bin/vite.js"), "build", "--ssr", "src/entry-server.tsx", "--outDir", "dist-server"],
        { stdio: "inherit", env: shared },
      );
      if (ssr.status !== 0) throw new Error("SSR build failed");
      const html = spawnSync(process.execPath, [path.resolve("node_modules/tsx/dist/cli.mjs"), "scripts/prerender-html.ts"], {
        stdio: "inherit",
        env: process.env,
      });
      if (html.status !== 0) throw new Error("HTML prerender failed");
    },
  };
}

// https://vitejs.dev/config/
export default defineConfig(({ mode, isSsrBuild }) => ({
  server: {
    host: "::",
    port: 8080,
    hmr: {
      overlay: false,
    },
  },
  plugins: [
    react(),
    isSsrBuild && clientAssetUrls(),
    !isSsrBuild && mcpPlugin(),
    mode === "development" && componentTagger(),
    !isSsrBuild && prerenderAfterClientBuild(mode),
  ].filter(Boolean),
  build: {
    manifest: true,
  },
  resolve: {
    alias: {
      "@": path.resolve(__dirname, "./src"),
    },
    dedupe: ["react", "react-dom", "react/jsx-runtime", "react/jsx-dev-runtime", "@tanstack/react-query", "@tanstack/query-core"],
  },
}));
