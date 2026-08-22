import { defineTool } from "@lovable.dev/mcp-js";
import { z } from "zod";
import { supabaseForUser } from "../supabase";

export default defineTool({
  name: "create_product",
  title: "Create product",
  description:
    "Add a new machinery or vehicle listing to the inventory. Requires an admin account; RLS rejects non-admins.",
  inputSchema: {
    kind: z.enum(["machinery", "car"]).describe("Product kind."),
    slug: z.string().trim().min(1).regex(/^[a-z0-9-]+$/, "Use lowercase letters, numbers and hyphens."),
    title: z.string().trim().min(1).describe("Display title of the listing."),
    brand: z.string().trim().optional(),
    category: z.string().trim().optional(),
    model: z.string().trim().optional(),
    price: z.number().nonnegative().optional(),
    color: z.string().trim().optional(),
    description: z.string().trim().optional(),
    long_description: z.string().trim().optional(),
    published: z.boolean().optional().describe("Publish immediately (default true)."),
  },
  annotations: { readOnlyHint: false, destructiveHint: false, openWorldHint: false },
  handler: async (input, ctx) => {
    if (!ctx.isAuthenticated()) {
      return { content: [{ type: "text", text: "Not authenticated" }], isError: true };
    }
    const supabase = supabaseForUser(ctx);
    const { data, error } = await supabase
      .from("admin_products")
      .insert({ ...input, created_by: ctx.getUserId() })
      .select()
      .single();
    if (error) return { content: [{ type: "text", text: error.message }], isError: true };
    return {
      content: [{ type: "text", text: `Created "${data.title}" (${data.slug}).` }],
      structuredContent: { product: data },
    };
  },
});
