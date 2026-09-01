import { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";
import { ArrowLeft, ChevronRight } from "lucide-react";
import { Header } from "@/components/adnex/Header";
import { Seo } from "@/components/Seo";
import { Footer } from "@/components/adnex/Footer";
import { WhatsAppButton } from "@/components/adnex/WhatsAppButton";
import { EnquireButton } from "@/components/adnex/EnquireButton";
import { BRANDS } from "@/data/brands";
import { StoredImage } from "@/components/admin/StoredImage";
import { fetchCarProducts, type CatalogProduct } from "@/lib/catalog";
import { listingForModel, listingPath } from "@/data/showcase";
import { useSmartBack } from "@/hooks/useSmartBack";
import NotFound from "./NotFound";
import { useLanguage } from "@/contexts/LanguageContext";

const BrandDetail = () => {
  const { t } = useLanguage();
  const { brand: brandId } = useParams<{ brand: string }>();
  const brand = brandId ? BRANDS[brandId] : undefined;

  const goBack = useSmartBack("/#cars");
  const [liveStock, setLiveStock] = useState<CatalogProduct[]>([]);

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: "instant" as ScrollBehavior });
  }, [brandId]);

  // Live inventory added from the admin panel, rendered alongside the catalogue.
  useEffect(() => {
    if (!brandId) return;
    let active = true;
    fetchCarProducts(brandId).then((rows) => {
      if (active) setLiveStock(rows);
    });
    return () => {
      active = false;
    };
  }, [brandId]);

  if (!brand) return <NotFound />;

  return (
    <div className="min-h-screen text-foreground overflow-x-hidden">
      <Seo
        title={`${brand.name} ${t(`cars.cat.${brand.category}`, brand.category)} in Oman | ADNEX`.slice(0, 60)}
        description={`Explore ${brand.models.length} ${brand.name} ${brand.category.toLowerCase()} available for import and delivery in Oman through ADNEX.`}
        path={`/cars/${brand.id}`}
        jsonLd={[
          {
            "@context": "https://schema.org",
            "@type": "BreadcrumbList",
            itemListElement: [
              { "@type": "ListItem", position: 1, name: "Vehicles", item: "https://adnex.world/#cars" },
              { "@type": "ListItem", position: 2, name: brand.name, item: `https://adnex.world/cars/${brand.id}` },
            ],
          },
          {
            "@context": "https://schema.org",
            "@type": "ItemList",
            name: `${brand.name} ${t(`cars.cat.${brand.category}`, brand.category)} — ADNEX Oman`,
            itemListElement: brand.models.map((model, i) => ({
              "@type": "ListItem",
              position: i + 1,
              item: {
                "@type": "Product",
                name: `${brand.name} ${model.name}`,
                description: model.desc,
                category: brand.category,
                brand: { "@type": "Brand", name: brand.name },
                offers: {
                  "@type": "Offer",
                  availability: "https://schema.org/InStock",
                  priceCurrency: "OMR",
                  url: `https://adnex.world/cars/${brand.id}`,
                },
              },
            })),
          },
        ]}
      />

      <Header />

      <section className="w-full max-w-7xl mx-auto px-4 sm:px-6 pt-24 pb-12 min-h-screen overflow-x-hidden">
        <div className="w-full">
          <button
            type="button"
            onClick={() => goBack()}
            className="inline-flex items-center gap-2 mb-10 px-4 py-2 border border-border text-sm font-display uppercase tracking-widest text-foreground hover:border-primary hover:text-primary transition-all rounded-sm"
          >
            <ArrowLeft className="h-4 w-4 rtl:rotate-180" /> {t("brand.backToCars")}
          </button>


          <div className="text-center mb-14">
            <p className="font-display text-xs uppercase tracking-[0.4em] text-primary mb-4">
              {t(`cars.cat.${brand.category}`, brand.category)}
            </p>
            <h1 className="font-display text-2xl sm:text-4xl md:text-6xl uppercase tracking-wider break-words">
              {brand.name} <span className="text-gradient-fire">{t("brand.collection")}</span>
            </h1>
          </div>

          {liveStock.length > 0 && (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-10">
              {liveStock.map((p) => {
                const image = p.cover_image ?? p.images[0] ?? null;
                return (
                  <article
                    key={p.id}
                    className="group relative overflow-hidden rounded-lg border border-primary/40 bg-card/80 transition-all duration-500 hover:border-primary hover:-translate-y-1 glow-fire-hover"
                  >
                    <div className="relative aspect-[4/3] overflow-hidden bg-secondary">
                      {image && (
                        <StoredImage
                          value={image}
                          alt={p.title}
                          className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
                        />
                      )}
                      <div className="absolute inset-0 bg-gradient-to-t from-card via-transparent to-transparent" />
                    </div>
                    <div className="p-6">
                      <h2 className="font-display text-xl uppercase tracking-wider text-primary mb-2 break-words">
                        {p.model?.trim() || p.title}
                      </h2>
                      {p.description && (
                        <p className="text-sm text-muted-foreground mb-5 line-clamp-2">{p.description}</p>
                      )}
                      <div className="grid gap-3">
                        <Link
                          to={`/cars/${brand.id}/${p.slug}`}
                          className="w-full inline-flex items-center justify-center gap-2 px-4 py-3 rounded-sm bg-gradient-fire text-primary-foreground font-display text-xs uppercase tracking-[0.18em] hover:shadow-fire transition-all"
                        >
                          {t("listing.viewDetails")}
                          <ChevronRight className="h-4 w-4 rtl:rotate-180" />
                        </Link>
                        <EnquireButton
                          subject={`${brand.name} ${p.model?.trim() || p.title}`}
                          variant="outline"
                          label={t("enquire.askPrice")}
                        />
                      </div>
                    </div>
                  </article>
                );
              })}
            </div>
          )}

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {brand.models.map((model) => {
              const listing = listingForModel("car", brand.id, model.name);
              return (
                <article
                  key={model.name}
                  className="group relative overflow-hidden rounded-lg border border-border/70 bg-card/80 transition-all duration-500 hover:border-primary hover:-translate-y-1 glow-fire-hover"
                >
                  <div className="relative aspect-[4/3] overflow-hidden">
                    <img
                      src={listing?.gallery[0]?.src ?? model.img}
                      alt={`${brand.name} ${model.name}`}
                      loading="lazy"
                      width={1280}
                      height={864}
                      className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-card via-transparent to-transparent" />
                  </div>
                  <div className="p-6">
                    <h2 className="font-display text-xl uppercase tracking-wider text-primary mb-2">
                      {model.name}
                    </h2>
                    <p className="text-sm text-muted-foreground mb-5">{model.desc}</p>
                    <div className="grid gap-3">
                      {listing && (
                        <Link
                          to={listingPath(listing)}
                          className="w-full inline-flex items-center justify-center gap-2 px-4 py-3 rounded-sm bg-gradient-fire text-primary-foreground font-display text-xs uppercase tracking-[0.18em] hover:shadow-fire transition-all"
                        >
                          {t("listing.viewDetails")}
                          <ChevronRight className="h-4 w-4 rtl:rotate-180" />
                        </Link>
                      )}
                      <EnquireButton
                        subject={`${brand.name} ${model.name}`}
                        variant={listing ? "outline" : "solid"}
                        label={t("enquire.askPrice")}
                      />
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      <Footer />
      <WhatsAppButton />
    </div>
  );
};

export default BrandDetail;
