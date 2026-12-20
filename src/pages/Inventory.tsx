import { PageNavigation } from "@/components/adnex/PageNavigation";
import { useEffect, useMemo, useState } from "react";
import { useSearchParams } from "react-router-dom";
import { LocaleLink as Link } from "@/components/LocaleLink";
import { Loader2 } from "lucide-react";
import { Header } from "@/components/adnex/Header";
import { Footer } from "@/components/adnex/Footer";
import { EnquireButton } from "@/components/adnex/EnquireButton";
import { Seo } from "@/components/Seo";
import { fetchPublished, slugifyValue, type CatalogProduct } from "@/lib/catalog";
import { resolveImageUrl } from "@/lib/productImages";
import { cn } from "@/lib/utils";
import { useSeoOverrides } from "@/hooks/useSeoSettings";
import { SITE_URL } from "@/lib/site";

type KindFilter = "all" | "machinery" | "car" | "part";

const FILTERS: { id: KindFilter; label: string }[] = [
  { id: "all", label: "All Inventory" },
  { id: "machinery", label: "Heavy Machinery" },
  { id: "car", label: "Cars & 4x4" },
  { id: "part", label: "Spare Parts" },
];

const detailPath = (p: CatalogProduct): string => {
  const slug = encodeURIComponent(slugifyValue(p.slug) || p.slug);
  if (p.kind === "car") return `/cars/${slugifyValue(p.brand) || "vehicle"}/${slug}`;
  if (p.kind === "part") return `/spare-parts/${slug}`;
  const cat = slugifyValue(p.category) || (/forklift/i.test(p.slug) || /forklift/i.test(p.title) ? "forklift" : "machinery");
  const brand = slugifyValue(p.brand) || (/forklift/i.test(p.slug) || /forklift/i.test(p.title) ? "industrial" : "brand");
  return `/machinery/${cat}/${brand}/${slug}`;
};

const formatPrice = (price?: number | null) =>
  price == null ? null : `OMR ${price.toLocaleString("en-US")}`;

interface InventoryItem extends CatalogProduct {
  imageUrl: string;
}

const Inventory = () => {
  const [items, setItems] = useState<InventoryItem[]>([]);
  const [loading, setLoading] = useState(true);
  const [searchParams, setSearchParams] = useSearchParams();
  const kind = searchParams.get("kind");
  const query = (searchParams.get("q") || "").trim().toLowerCase();
  const filter: KindFilter = kind === "machinery" || kind === "car" || kind === "part" ? kind : "all";
  const setFilter = (next: KindFilter) => {
    const params = new URLSearchParams(searchParams);
    if (next === "all") params.delete("kind");
    else params.set("kind", next);
    setSearchParams(params, { replace: true });
  };
  const seoO = useSeoOverrides("inventory");

  useEffect(() => {
    let alive = true;
    (async () => {
      const rows = await fetchPublished();
      const resolved = await Promise.all(
        rows.map(async (row) => ({
          ...row,
          imageUrl: row.cover_image
            ? await resolveImageUrl(row.cover_image)
            : row.images[0]
              ? await resolveImageUrl(row.images[0])
              : "",
        })),
      );
      if (alive) {
        setItems(resolved);
        setLoading(false);
      }
    })();
    return () => {
      alive = false;
    };
  }, []);

  const counts = useMemo(() => {
    const c: Record<KindFilter, number> = { all: items.length, machinery: 0, car: 0, part: 0 };
    for (const i of items) {
      if (i.kind === "machinery" || i.kind === "car" || i.kind === "part") c[i.kind] += 1;
    }
    return c;
  }, [items]);

  const list = useMemo(
    () => {
      const byKind = filter === "all" ? items : items.filter((i) => i.kind === filter);
      if (!query) return byKind;
      return byKind.filter((item) =>
        [item.title, item.brand, item.model, item.category, item.kind]
          .filter(Boolean)
          .join(" ")
          .toLowerCase()
          .includes(query),
      );
    },
    [items, filter, query],
  );

  return (
    <div className="min-h-screen bg-background">
      <Seo
        title={seoO.title || "Heavy Machinery and 4x4 Inventory in Muscat | ADNEX"}
        description={
          seoO.description ||
          "Live inventory of heavy machinery, 4x4 vehicles and JCB spare parts for sale in Muscat, Oman. Photos, specifications and WhatsApp enquiry from Ghala Industrial Area."
        }
        ogTitle={seoO.og_title}
        ogDescription={seoO.og_description}
        image={seoO.image_url}
        path="/inventory"
        jsonLd={{
          "@context": "https://schema.org",
          "@type": "ItemList",
          name: "ADNEX Inventory",
          itemListElement: items.slice(0, 50).map((p, i) => ({
            "@type": "ListItem",
            position: i + 1,
            name: p.title,
            url: `${SITE_URL}${detailPath(p)}`,
          })),
        }}
      />
      <Header />

      <main className="w-full max-w-7xl mx-auto px-4 sm:px-6 pt-28 pb-16 min-h-screen overflow-x-hidden">
        <PageNavigation fallbackTo="/#home" items={[{ label: "Home", to: "/#home" }, { label: "Inventory" }]} />
        <p className="font-display text-xs uppercase tracking-[0.3em] text-primary mb-2">
          Live Stock
        </p>
        <h1 className="font-display text-4xl sm:text-5xl uppercase tracking-wider text-foreground mb-3">
          Inventory
        </h1>
        <p className="text-muted-foreground max-w-2xl mb-8">
          Every machine, vehicle and spare part currently published by ADNEX — with photos,
          key specifications and a direct enquiry line.
        </p>

        <div className="flex flex-wrap gap-2 mb-8">
          {FILTERS.map((f) => (
            <button
              key={f.id}
              onClick={() => setFilter(f.id)}
              className={cn(
                "px-4 py-2 border font-display text-xs uppercase tracking-wider transition-all",
                filter === f.id
                  ? "border-primary bg-primary text-primary-foreground"
                  : "border-border text-muted-foreground hover:border-primary hover:text-primary",
              )}
            >
              {f.label} ({counts[f.id]})
            </button>
          ))}
        </div>

        {loading ? (
          <div className="flex items-center justify-center py-24 text-muted-foreground">
            <Loader2 className="h-6 w-6 animate-spin mr-2" /> Loading inventory…
          </div>
        ) : list.length === 0 ? (
          <p className="text-muted-foreground py-16 text-center">
            No published items in this category yet.
          </p>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {list.map((p) => (
              <article
                key={p.id}
                className="group relative overflow-hidden border border-border/70 rounded-lg bg-card/80 transition-all duration-500 hover:border-primary hover:shadow-fire hover:-translate-y-1"
              >
                <Link to={detailPath(p)} className="block relative h-56 overflow-hidden bg-muted">
                  {p.imageUrl ? (
                    <img
                      src={p.imageUrl}
                      alt={p.title}
                      loading="lazy"
                      width={800}
                      height={640}
                      className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-110"
                      onError={(event) => {
                        event.currentTarget.style.display = "none";
                      }}
                    />
                  ) : (
                    <div className="h-full w-full flex items-center justify-center text-muted-foreground text-sm">
                      Photo coming soon
                    </div>
                  )}
                  <div className="absolute inset-0 bg-gradient-to-t from-card via-transparent to-transparent" />
                  {p.category && (
                    <span className="absolute top-3 left-3 px-2 py-1 bg-background/80 border border-primary/50 text-primary font-display text-[10px] uppercase tracking-wider">
                      {p.category}
                    </span>
                  )}
                </Link>
                <div className="p-6">
                  <Link to={detailPath(p)}>
                    <h3 className="font-display text-xl uppercase tracking-wider text-foreground mb-1 hover:text-primary transition-colors">
                      {p.title}
                    </h3>
                  </Link>
                  {(p.brand || p.model) && (
                    <p className="text-xs text-muted-foreground uppercase tracking-wider mb-3">
                      {[p.brand, p.model].filter(Boolean).join(" · ")}
                    </p>
                  )}
                  {formatPrice(p.price) && (
                    <p className="text-sm text-muted-foreground mb-3">
                      Price:{" "}
                      <span className="text-accent font-display tracking-wider">
                        {formatPrice(p.price)}
                      </span>
                    </p>
                  )}
                  {p.specs.length > 0 && (
                    <ul className="grid grid-cols-1 gap-1.5 mb-4 border-t border-border pt-3">
                      {p.specs.slice(0, 4).map((s) => (
                        <li key={s.label} className="flex justify-between text-xs">
                          <span className="text-muted-foreground uppercase tracking-wider">
                            {s.label}
                          </span>
                          <span className="text-primary font-display tracking-wider">
                            {s.value}
                          </span>
                        </li>
                      ))}
                    </ul>
                  )}
                  <EnquireButton subject={p.title} />
                </div>
              </article>
            ))}
          </div>
        )}
      </main>

      <Footer />
    </div>
  );
};

export default Inventory;
