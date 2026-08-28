import { useEffect } from "react";
import { Link, useParams } from "react-router-dom";
import { ArrowLeft } from "lucide-react";
import { Header } from "@/components/adnex/Header";
import { Seo } from "@/components/Seo";
import { Footer } from "@/components/adnex/Footer";
import { WhatsAppButton } from "@/components/adnex/WhatsAppButton";
import { EnquireButton } from "@/components/adnex/EnquireButton";
import { BRANDS } from "@/data/brands";
import NotFound from "./NotFound";
import { useLanguage } from "@/contexts/LanguageContext";

const BrandDetail = () => {
  const { t } = useLanguage();
  const { brand: brandId } = useParams<{ brand: string }>();
  const brand = brandId ? BRANDS[brandId] : undefined;

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: "instant" as ScrollBehavior });
  }, [brandId]);

  if (!brand) return <NotFound />;

  return (
    <div className="min-h-screen text-foreground">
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

      <section className="relative pt-32 pb-20 px-6 overflow-hidden">
        <div className="max-w-7xl mx-auto">
          <Link
            to="/#cars"
            className="inline-flex items-center gap-2 mb-10 px-4 py-2 border border-border text-sm font-display uppercase tracking-widest text-foreground hover:border-primary hover:text-primary transition-all rounded-sm"
          >
            <ArrowLeft className="h-4 w-4 rtl:rotate-180" /> {t("brand.backToCars")}
          </Link>

          <div className="text-center mb-14">
            <p className="font-display text-xs uppercase tracking-[0.4em] text-primary mb-4">
              {t(`cars.cat.${brand.category}`, brand.category)}
            </p>
            <h1 className="font-display text-4xl md:text-6xl uppercase tracking-wider">
              {brand.name} <span className="text-gradient-fire">{t("brand.collection")}</span>
            </h1>
          </div>

          <div className="-mx-6 px-6 flex gap-4 sm:gap-6 overflow-x-auto snap-x snap-mandatory pb-4 scroll-smooth">
            {brand.models.map((model) => (
              <article
                key={model.name}
                className="group shrink-0 w-[78%] sm:w-[46%] lg:w-[31%] snap-start relative overflow-hidden rounded-lg border border-border/70 bg-card/80 transition-all duration-500 hover:border-primary hover:-translate-y-2 glow-fire-hover"
              >

                <div className="relative h-56 overflow-hidden">
                  <img
                    src={model.img}
                    alt={model.name}
                    loading="lazy"
                    className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-110"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-card via-transparent to-transparent" />
                </div>
                <div className="p-6">
                  <h2 className="font-display text-xl uppercase tracking-wider text-primary mb-2">
                    {model.name}
                  </h2>
                  <p className="text-sm text-muted-foreground mb-5">{model.desc}</p>
                  <EnquireButton subject={`${brand.name} ${model.name}`} />
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <Footer />
      <WhatsAppButton />
    </div>
  );
};

export default BrandDetail;
