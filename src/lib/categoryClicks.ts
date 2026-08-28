import { supabase } from "@/integrations/supabase/client";

/**
 * Records a homepage category tile click. Fire-and-forget: analytics must
 * never block or break navigation for the visitor.
 */
export const trackCategoryClick = (categoryId: string, categoryName: string) => {
  try {
    void supabase
      .from("category_clicks")
      .insert({
        category_id: categoryId.slice(0, 80),
        category_name: categoryName.slice(0, 120),
        source_path: window.location.pathname.slice(0, 300),
      })
      .then(() => undefined, () => undefined);
  } catch {
    /* ignore */
  }
};

export interface CategoryClickStat {
  categoryId: string;
  categoryName: string;
  clicks: number;
}

/** Top clicked categories, most popular first (admin dashboard). */
export const fetchTopCategoryClicks = async (
  limit = 6,
): Promise<CategoryClickStat[]> => {
  const { data, error } = await supabase
    .from("category_clicks")
    .select("category_id, category_name")
    .order("created_at", { ascending: false })
    .limit(5000);
  if (error || !data) return [];

  const totals = new Map<string, CategoryClickStat>();
  for (const row of data) {
    const entry = totals.get(row.category_id) ?? {
      categoryId: row.category_id,
      categoryName: row.category_name,
      clicks: 0,
    };
    entry.clicks += 1;
    totals.set(row.category_id, entry);
  }
  return [...totals.values()].sort((a, b) => b.clicks - a.clicks).slice(0, limit);
};
