import { defineTool } from "@lovable.dev/mcp-js";
import { z } from "zod";
import { supabaseForUser } from "../supabase";

export default defineTool({
  name: "list_products",
  title: "List inventory",
  description:
    "List machinery and vehicle inventory items, optionally filtered by kind, brand, category or a text search on the title.",
  inputSchema: {
    kind: z.enum(["machinery", "car"]).optional().describe("Filter by product kind."),
    brand: z.string().trim().optional().describe("Filter by brand name (case-insensitive)."),
    category: z.string().trim().optional().describe("Filter by category (case-insensitive)."),
    search: z.string().trim().optional().describe("Text match against the product title."),
    limit: z.number().int().min(1).max(100).optional().describe("Max rows to return (default 25)."),
  },
  annotations: { readOnlyHint: true, idempotentHint: true, openWorldHint: false },
  handler: async ({ kind, brand, category, search, limit }, ctx) => {
    if (!ctx.isAuthenticated()) {
      return { content: [{ type: "text", text: "Not authenticated" }], isError: true };
    }
    const supabase = supabaseForUser(ctx);
    let query = supabase
      .from("admin_products")
      .select("id, kind, slug, title, category, brand, model, price, color, published, updated_at")
      .order("updated_at", { ascending: false })
      .limit(limit ?? 25);

    if (kind) query = query.eq("kind", kind);
    if (brand) query = query.ilike("brand", brand);
    if (category) query = query.ilike("category", category);
    if (search) query = query.ilike("title", `%${search}%`);

    const { data, error } = await query;
    if (error) return { content: [{ type: "text", text: error.message }], isError: true };
    return {
      content: [{ type: "text", text: JSON.stringify(data ?? [], null, 2) }],
      structuredContent: { products: data ?? [] },
    };
  },
});
