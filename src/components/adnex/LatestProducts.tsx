import { useEffect, useState } from "react";
import { LocaleLink as Link } from "@/components/LocaleLink";
import { Loader2, ArrowRight } from "lucide-react";
import { supabase } from "@/integrations/supabase/client";
import { StoredImage } from "@/components/admin/StoredImage";
import { toSpecs, slugifyValue, type CatalogProduct } from "@/lib/catalog";
import { EnquireButton } from "./EnquireButton";
import { useLanguage } from "@/contexts/LanguageContext";

export function LatestProducts() {
  const { lang } = useLanguage();
  const ar = lang === "ar";
  const [products, setProducts] = useState<CatalogProduct[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(false);
  useEffect(() => {
    let active = true;
    const load = async () => {
      try {
        const { data, error } = await supabase.from("admin_products").select("*").eq("published", true).order("created_at", { ascending: false }).limit(6);
        if (error) throw error;
        if (active) {
          setProducts((data ?? []).map((row) => ({ ...row, specs: toSpecs(row.specs), images: Array.isArray(row.images) ? row.images.filter((x): x is string => typeof x === "string") : [], features: Array.isArray(row.features) ? row.features.filter((x): x is string => typeof x === "string") : [] })));
          setError(false);
        }
      } catch { if (active) setError(true); }
      finally { if (active) setLoading(false); }
    };
    void load();
    const refresh = () => { if (document.visibilityState === "visible") void load(); };
    window.addEventListener("focus", refresh);
    const timer = window.setInterval(refresh, 30000);
    return () => { active = false; window.clearInterval(timer); window.removeEventListener("focus", refresh); };
  }, []);
  const path = (p: CatalogProduct) => {
    const slug = encodeURIComponent(slugifyValue(p.slug) || p.slug);
    if (p.kind === "car") return `/cars/${slugifyValue(p.brand) || "vehicle"}/${slug}`;
    if (p.kind === "part") return `/spare-parts/${slug}`;
    const category = slugifyValue(p.category) || (/forklift/i.test(p.slug) || /forklift/i.test(p.title) ? "forklift" : "equipment");
    const brand = slugifyValue(p.brand) || (/forklift/i.test(p.slug) || /forklift/i.test(p.title) ? "industrial" : "brand");
    return `/machinery/${category}/${brand}/${slug}`;
  };
  return <section id="inventory" className="scroll-mt-24 border-b border-border px-5 py-16 sm:px-6">
    <div className="mx-auto max-w-7xl">
      <div className="mb-8 flex flex-wrap justify-between items-end gap-5">
        <div><p className="text-xs uppercase tracking-widest text-primary mb-3">ADNEX · B2B</p><h2 className="text-3xl font-semibold">{ar ? "المخزون" : "Inventory"}</h2><p className="mt-3 text-sm text-muted-foreground">{ar ? "صور ومواصفات المنتجات المنشورة. يرجى تأكيد المخزون ومدة التوريد قبل الطلب." : "Published products with photos and specifications. Confirm stock and delivery before ordering."}</p></div>
        <Link to="/inventory" className="inline-flex items-center gap-2 text-sm text-primary">{ar ? "جميع المنتجات" : "View all products"}<ArrowRight className="h-4 w-4 rtl:rotate-180" /></Link>
      </div>
      {loading ? <div role="status" className="flex gap-2 py-10"><Loader2 className="h-5 w-5 animate-spin" />{ar ? "جارٍ التحميل…" : "Loading products…"}</div>
        : error ? <p role="alert" className="border rounded-lg p-6 text-sm">{ar ? "تعذر تحميل المنتجات. يرجى تحديث الصفحة." : "Products could not be loaded. Please refresh the page."}</p>
        : !products.length ? <div className="max-w-md"><EnquireButton subject="B2B machinery sourcing request" label={ar ? "أرسل متطلباتك" : "Send your sourcing requirements"} /></div>
        : <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">{products.map((p) => {
          const image = p.cover_image || p.images[0];
          const stock = p.specs.find((s) => s.label.toLowerCase() === "stock status")?.value;
          return <article key={p.id} className="flex flex-col overflow-hidden rounded-xl border border-border bg-card">
            <Link to={path(p)} className="relative block h-60 shrink-0 overflow-hidden bg-muted">{image ? <StoredImage value={image} alt={p.title} className="h-full w-full object-cover" /> : <span className="flex h-full items-center justify-center text-sm text-muted-foreground">{ar ? "الصورة قريباً" : "Photo coming soon"}</span>}</Link>
            <div className="flex flex-1 flex-col p-5">
              <p className="mb-3 text-xs text-primary">{stock || (ar ? "التوفر عند الاستفسار" : "Availability on request")}</p>
              <Link to={path(p)}><h3 className="mb-2 text-xl font-semibold break-words">{p.title}</h3></Link>
              <p className="mb-3 text-xs text-muted-foreground">{[p.brand, p.model].filter(Boolean).join(" · ")}</p>
              {p.description && <p className="mb-4 line-clamp-2 text-sm text-muted-foreground">{p.description}</p>}
              <div className="mt-auto"><p className="mb-4 font-semibold">{p.price == null ? (ar ? "السعر عند الطلب" : "Price on request") : `OMR ${p.price.toLocaleString("en-OM", { maximumFractionDigits: 3 })}`}</p><EnquireButton subject={p.title} /></div>
            </div>
          </article>;
        })}</div>}
    </div>
  </section>;
}
