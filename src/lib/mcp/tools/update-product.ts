import { defineTool } from "@lovable.dev/mcp-js";
import { z } from "zod";
import { supabaseForUser } from "../supabase";

export default defineTool({
  name: "update_product",
  title: "Update product",
  description:
    "Update fields of an existing inventory listing, identified by slug. Requires an admin account; RLS rejects non-admins.",
  inputSchema: {
    slug: z.string().trim().min(1).describe("Slug of the product to update."),
    title: z.string().trim().min(1).optional(),
    brand: z.string().trim().optional(),
    category: z.string().trim().optional(),
    model: z.string().trim().optional(),
    price: z.number().nonnegative().optional(),
    color: z.string().trim().optional(),
    description: z.string().trim().optional(),
    long_description: z.string().trim().optional(),
    published: z.boolean().optional(),
  },
  annotations: { readOnlyHint: false, destructiveHint: true, openWorldHint: false },
  handler: async ({ slug, ...patch }, ctx) => {
    if (!ctx.isAuthenticated()) {
      return { content: [{ type: "text", text: "Not authenticated" }], isError: true };
    }
    const fields = Object.fromEntries(Object.entries(patch).filter(([, v]) => v !== undefined));
    if (Object.keys(fields).length === 0) {
      return { content: [{ type: "text", text: "Provide at least one field to update." }], isError: true };
    }
    const supabase = supabaseForUser(ctx);
    const { data, error } = await supabase
      .from("admin_products")
      .update(fields)
      .eq("slug", slug)
      .select()
      .maybeSingle();
    if (error) return { content: [{ type: "text", text: error.message }], isError: true };
    if (!data) {
      return { content: [{ type: "text", text: `No product updated for slug "${slug}".` }], isError: true };
    }
    return {
      content: [{ type: "text", text: `Updated "${data.title}" (${data.slug}).` }],
      structuredContent: { product: data },
    };
  },
});
