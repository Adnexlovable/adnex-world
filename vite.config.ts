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
