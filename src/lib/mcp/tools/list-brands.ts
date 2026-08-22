import { defineTool } from "@lovable.dev/mcp-js";
import { z } from "zod";
import { supabaseForUser } from "../supabase";

export default defineTool({
  name: "list_brands",
  title: "List brands",
  description: "List machinery and vehicle brands managed in the catalog.",
  inputSchema: {
    kind: z.enum(["machinery", "car"]).optional().describe("Filter by brand kind."),
  },
  annotations: { readOnlyHint: true, idempotentHint: true, openWorldHint: false },
  handler: async ({ kind }, ctx) => {
    if (!ctx.isAuthenticated()) {
      return { content: [{ type: "text", text: "Not authenticated" }], isError: true };
    }
    const supabase = supabaseForUser(ctx);
    let query = supabase
      .from("admin_brands")
      .select("id, kind, slug, name, description, published, updated_at")
      .order("name", { ascending: true });
    if (kind) query = query.eq("kind", kind);
    const { data, error } = await query;
    if (error) return { content: [{ type: "text", text: error.message }], isError: true };
    return {
      content: [{ type: "text", text: JSON.stringify(data ?? [], null, 2) }],
      structuredContent: { brands: data ?? [] },
    };
  },
});
