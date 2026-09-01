import { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";
import { ArrowLeft, ChevronRight, Loader2 } from "lucide-react";
import { Header } from "@/components/adnex/Header";
import { Seo } from "@/components/Seo";
import { Footer } from "@/components/adnex/Footer";
import { WhatsAppButton } from "@/components/adnex/WhatsAppButton";
import { EnquireButton } from "@/components/adnex/EnquireButton";
import { StoredImage } from "@/components/admin/StoredImage";
import { getMachineryBrand } from "@/data/machinery";
import { listingForModel, listingPath } from "@/data/showcase";
import { fetchBrandProducts, powerOrHours, type CatalogProduct } from "@/lib/catalog";
import { useSmartBack } from "@/hooks/useSmartBack";
import NotFound from "./NotFound";
import { useLanguage } from "@/contexts/LanguageContext";

const MachineryBrandDetail = () => {
  const { t } = useLanguage();
  const { category: categoryId, brand: brandId } = useParams<{
    category: string;
    brand: string;
  }>();
  const result =
    categoryId && brandId ? getMachineryBrand(categoryId, brandId) : undefined;

  const goBack = useSmartBack("/#machinery");
  const [products, setProducts] = useState<CatalogProduct[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: "instant" as ScrollBehavior });
  }, [categoryId, brandId]);

  const categoryName = result?.category.name;
  const brandName = result?.brand.name;

  useEffect(() => {
    if (!categoryName || !brandName) return;
    let active = true;
    setLoading(true);
    fetchBrandProducts(categoryName, brandName).then((rows) => {
      if (!active) return;
      setProducts(rows);
      setLoading(false);
    });
    return () => {
      active = false;
    };
  }, [categoryName, brandName]);

  if (!result) return <NotFound />;
  const { category, brand } = result;

  const heroImage = brand.models[0]?.img ?? category.image;

  /** Live admin stock first; fall back to the reference model catalogue. */
  const cards = products.length
    ? products.map((p) => ({
        key: p.id,
        title: p.model?.trim() || p.title,
        spec: powerOrHours(p),
        storagePath: p.cover_image ?? p.images[0] ?? null,
        staticImg: null as string | null,
        href: `/machinery/${category.id}/${brand.id}/${p.slug}` as string | null,
      }))
    : brand.models.map((m) => {
        const listing = listingForModel("machinery", brand.id, m.name);
        return {
          key: m.name,
          title: m.name,
          spec: m.power,
          storagePath: null,
          staticImg: m.img,
          href: listing ? listingPath(listing) : null,
        };
      });

  return (
    <div className="min-h-screen text-foreground overflow-x-hidden">
      <Seo
        title={`${brand.name} ${t(`machinery.cat.${category.id}`, category.name)} | ADNEX Oman`.slice(0, 60)}
        description={`${brand.name} ${category.name.toLowerCase()} stock supplied by ADNEX in Oman — live availability, specifications and WhatsApp enquiry.`}
        path={`/machinery/${category.id}/${brand.id}`}
        jsonLd={[
          {
            "@context": "https://schema.org",
            "@type": "BreadcrumbList",
            itemListElement: [
              { "@type": "ListItem", position: 1, name: "Machinery", item: "https://adnex.world/#machinery" },
              { "@type": "ListItem", position: 2, name: category.name, item: `https://adnex.world/machinery/${category.id}` },
              { "@type": "ListItem", position: 3, name: brand.name, item: `https://adnex.world/machinery/${category.id}/${brand.id}` },
            ],
          },
          {
            "@context": "https://schema.org",
            "@type": "ItemList",
            name: `${brand.name} ${t(`machinery.cat.${category.id}`, category.name)} — ADNEX Oman`,
            itemListElement: cards.map((c, i) => ({
              "@type": "ListItem",
              position: i + 1,
              item: {
                "@type": "Product",
                name: c.title,
                category: category.name,
                brand: { "@type": "Brand", name: brand.name },
                ...(c.spec ? { description: String(c.spec) } : {}),
                offers: {
                  "@type": "Offer",
                  availability: "https://schema.org/InStock",
                  priceCurrency: "OMR",
                  url: `https://adnex.world/machinery/${category.id}/${brand.id}`,
                },
              },
            })),
          },
        ]}
      />

      <Header />

      {/* Full-width premium brand hero */}
      <section className="relative w-full aspect-[16/10] sm:aspect-[21/9] max-h-[60vh] overflow-hidden">
        <img
          src={heroImage}
          alt={`${brand.name} ${t(`machinery.cat.${category.id}`, category.name)}`}
          className="absolute inset-0 h-full w-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-background via-background/70 to-background/40" />
        <div className="absolute inset-x-0 bottom-0 px-4 sm:px-6 pb-6 sm:pb-10">
          <div className="w-full max-w-7xl mx-auto">
            <p className="font-display text-xs uppercase tracking-[0.4em] text-primary mb-3">
              {t(`machinery.cat.${category.id}`, category.name)}
            </p>
            <h1 className="font-display text-2xl sm:text-4xl md:text-6xl uppercase tracking-wider break-words">
              {brand.name} <span className="text-gradient-fire">{t("brand.stock")}</span>
            </h1>
          </div>
        </div>
      </section>

      <section className="w-full max-w-7xl mx-auto px-4 sm:px-6 py-8 min-h-screen overflow-x-hidden">
        <div className="w-full">
          <div className="flex flex-wrap items-center justify-between gap-4 mb-10">
            <button
              type="button"
              onClick={() => goBack()}
              className="inline-flex items-center gap-2 px-4 py-2 border border-border text-sm font-display uppercase tracking-widest text-foreground hover:border-primary hover:text-primary transition-all rounded-sm"
            >
              <ArrowLeft className="h-4 w-4 rtl:rotate-180" /> {t("brand.backToMachinery")}
            </button>


            <nav
              aria-label={t("brand.breadcrumb")}
              className="flex items-center gap-2 text-[11px] font-display uppercase tracking-[0.25em] px-3 py-2 border border-border/60 rounded-sm bg-card/40 backdrop-blur-sm"
            >
              <Link to="/#machinery" className="text-muted-foreground hover:text-primary transition-all">
                {t("brand.machinery")}
              </Link>
              <ChevronRight className="h-3 w-3 text-primary/50 rtl:rotate-180" />
              <span className="text-muted-foreground">{t(`machinery.cat.${category.id}`, category.name)}</span>
              <ChevronRight className="h-3 w-3 text-primary/50 rtl:rotate-180" />
              <span
                aria-current="page"
                className="px-2 py-1 -my-1 rounded-sm bg-gradient-fire text-primary-foreground shadow-fire"
              >
                {brand.name}
              </span>
            </nav>
          </div>

          {category.brands.length > 1 && (
            <div className="mb-12 flex flex-wrap justify-center gap-2">
              {category.brands.map((b) => {
                const isActive = b.id === brandId;
                return (
                  <Link
                    key={b.id}
                    to={`/machinery/${category.id}/${b.id}`}
                    aria-current={isActive ? "page" : undefined}
                    className={
                      "text-[11px] font-display uppercase tracking-wider px-4 py-2 border rounded-sm transition-all " +
                      (isActive
                        ? "bg-gradient-fire border-transparent text-primary-foreground shadow-fire"
                        : "cta-button-glow border-primary/50 text-foreground hover:bg-gradient-fire hover:border-transparent hover:text-primary-foreground")
                    }
                  >
                    {b.name}
                  </Link>
                );
              })}
            </div>
          )}

          {loading ? (
            <div className="flex justify-center py-20 text-primary">
              <Loader2 className="h-6 w-6 animate-spin" />
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {cards.map((card) => (
                <article
                  key={card.key}
                  className="group overflow-hidden rounded-lg border border-border/70 bg-card/80 transition-all duration-500 hover:border-primary hover:-translate-y-1 glow-fire-hover"
                >
                  <div className="relative aspect-[4/3] overflow-hidden bg-secondary">
                    {card.storagePath ? (
                      <StoredImage
                        value={card.storagePath}
                        alt={card.title}
                        className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
                      />
                    ) : (
                      <img
                        src={card.staticImg ?? category.image}
                        alt={card.title}
                        loading="lazy"
                        width={1280}
                        height={864}
                        className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
                      />
                    )}
                    <div className="absolute inset-0 bg-gradient-to-t from-card via-transparent to-transparent" />
                  </div>
                  <div className="p-6">
                    <h2 className="font-display text-lg uppercase tracking-wider text-foreground mb-2">
                      {card.title}
                    </h2>
                    {card.spec && (
                      <p className="font-display text-xs uppercase tracking-[0.2em] text-primary mb-4">
                        {card.spec}
                      </p>
                    )}
                    <div className="grid gap-3">
                      {card.href && (
                        <Link
                          to={card.href}
                          className="w-full inline-flex items-center justify-center gap-2 px-4 py-3 rounded-sm bg-gradient-fire text-primary-foreground font-display text-xs uppercase tracking-[0.18em] hover:shadow-fire transition-all"
                        >
                          {t("listing.viewDetails")}
                          <ChevronRight className="h-4 w-4 rtl:rotate-180" />
                        </Link>
                      )}
                      <EnquireButton
                        subject={`${brand.name} ${card.title} (${t(`machinery.cat.${category.id}`, category.name)})`}
                        variant={card.href ? "outline" : "solid"}
                        label={t("enquire.askPrice")}
                      />
                    </div>
                  </div>
                </article>
              ))}
            </div>
          )}
        </div>
      </section>

      <Footer />
      <WhatsAppButton />
    </div>
  );
};

export default MachineryBrandDetail;
