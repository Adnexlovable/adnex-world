import { useEffect, useMemo, useState } from "react";
import { Link } from "react-router-dom";
import { supabase } from "@/integrations/supabase/client";
import { StoredImage } from "@/components/admin/StoredImage";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";

interface Product {
  id: string;
  title: string;
  kind: string;
  category: string | null;
  brand: string | null;
  cover_image: string | null;
  images: unknown;
}

export default function AdminCatalogue() {
  const [rows, setRows] = useState<Product[]>([]);
  const [q, setQ] = useState("");
  const [quickName, setQuickName] = useState("");
  const [category, setCategory] = useState("all");

  useEffect(() => {
    supabase
      .from("admin_products")
      .select("id, title, kind, category, brand, cover_image, images")
      .order("created_at", { ascending: false })
      .then(({ data }) => setRows((data ?? []) as Product[]));
  }, []);

  const categories = useMemo(() => ["all", ...new Set(rows.map((row) => row.category || row.kind))], [rows]);
  const filtered = rows.filter((row) => {
    const matchesQ = [row.title, row.brand, row.category, row.kind].filter(Boolean).join(" ").toLowerCase().includes(q.toLowerCase());
    const matchesCat = category === "all" || row.category === category || row.kind === category;
    return matchesQ && matchesCat;
  });

  const editPath = (row: Product) =>
    row.kind === "car" ? "/admin/cars" : row.kind === "part" ? "/admin/spare-parts" : "/admin/machinery";

  return (
    <div className="space-y-6">
      <h1 className="text-3xl font-semibold">Catalogue</h1>
      <div className="grid gap-3 md:grid-cols-[1fr_1fr_180px_auto]">
        <Input value={q} onChange={(e) => setQ(e.target.value)} placeholder="Search products" className="border-[#f99532]/20 bg-[#13161b]" />
        <Input value={quickName} onChange={(e) => setQuickName(e.target.value)} placeholder="New product name" className="border-[#f99532]/20 bg-[#13161b]" />
        <select value={category} onChange={(e) => setCategory(e.target.value)} className="rounded-md border border-[#f99532]/20 bg-[#13161b] px-3 text-sm">
          {categories.map((item) => (
            <option key={item} value={item}>{item === "all" ? "All categories" : item}</option>
          ))}
        </select>
        <Button asChild className="bg-[#f99532] text-[#0e0d0c] hover:bg-[#C88A2E]">
          <Link to={`/admin/machinery?new=1${quickName ? `&title=${encodeURIComponent(quickName)}` : ""}`}>Add product</Link>
        </Button>
      </div>
      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
        {filtered.map((row) => {
          const image = row.cover_image || (Array.isArray(row.images) ? String(row.images[0] ?? "") : "");
          return (
            <article key={row.id} className="overflow-hidden rounded-2xl border border-[#f99532]/25 bg-[#13161b]">
              <div className="h-40 bg-[#0e0d0c]">
                {image ? <StoredImage value={image} alt={row.title} className="h-full w-full object-cover" /> : null}
              </div>
              <div className="p-4">
                <p className="text-xs uppercase tracking-wider text-[#f99532]">{row.category || row.kind}</p>
                <h2 className="mt-1 font-semibold">{row.title}</h2>
                <Link to={editPath(row)} className="mt-3 inline-block text-sm text-[#f99532]">Edit product</Link>
              </div>
            </article>
          );
        })}
      </div>
    </div>
  );
}
