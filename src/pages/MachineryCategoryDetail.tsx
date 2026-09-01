import { useEffect } from "react";
import { Link, useParams } from "react-router-dom";
import { ArrowLeft, ChevronRight } from "lucide-react";
import { Header } from "@/components/adnex/Header";
import { Footer } from "@/components/adnex/Footer";
import { Seo } from "@/components/Seo";
import { WhatsAppButton } from "@/components/adnex/WhatsAppButton";
import { EnquireButton } from "@/components/adnex/EnquireButton";
import { ResponsiveCover } from "@/components/ResponsiveCover";
import { MACHINERY_CATEGORIES } from "@/data/machinery";
import { useLanguage } from "@/contexts/LanguageContext";
import { useSmartBack } from "@/hooks/useSmartBack";
import NotFound from "./NotFound";

const SITE = "https://adnex.world";

/**
 * Dedicated landing page for a machinery category (Mobile Crane, Piling
 * Machine, …): SEO metadata, structured data and a horizontal model carousel
 * under each brand heading.
 */
const MachineryCategoryDetail = () => {
  const { t } = useLanguage();
  const { slug } = useParams<{ slug: string }>();
  const goBack = useSmartBack("/#machinery");
  const category = MACHINERY_CATEGORIES.find((c) => c.id === slug);

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: "instant" as ScrollBehavior });
  }, [slug]);

  if (!category) return <NotFound />;

  const localName = t(`machinery.cat.${category.id}`, category.name);
  const localDesc = t(`machinery.desc.${category.id}`, category.description);
  const path = `/machinery/${category.id}`;
  const models = category.brands.flatMap((b) =>
    b.models.map((m) => ({ ...m, brandName: b.name, brandId: b.id })),
  );

  return (
    <div className="min-h-screen text-foreground overflow-x-hidden">
      <Seo
        title={`${category.name} for Sale & Hire in Oman | ADNEX`.slice(0, 60)}
        description={`${category.name} supply in Oman by ADNEX — ${category.brands
          .map((b) => b.name)
          .join(", ")} models with specifications, availability and instant WhatsApp enquiry.`}
        path={path}
        jsonLd={[
          {
            "@context": "https://schema.org",
            "@type": "BreadcrumbList",
            itemListElement: [
              { "@type": "ListItem", position: 1, name: "Machinery", item: `${SITE}/#machinery` },
              { "@type": "ListItem", position: 2, name: category.name, item: `${SITE}${path}` },
            ],
          },
          {
            "@context": "https://schema.org",
            "@type": "ItemList",
            name: `${category.name} — ADNEX Oman`,
            description: category.description,
            itemListElement: models.map((m, i) => ({
              "@type": "ListItem",
              position: i + 1,
              item: {
                "@type": "Product",
                name: m.name,
                category: category.name,
                description: m.desc,
                brand: { "@type": "Brand", name: m.brandName },
                offers: {
                  "@type": "Offer",
                  availability: "https://schema.org/InStock",
                  priceCurrency: "OMR",
                  url: `${SITE}/machinery/${category.id}/${m.brandId}`,
                },
              },
            })),
          },
        ]}
      />

      <Header />

      <section className="relative w-full aspect-[16/10] sm:aspect-[21/9] max-h-[60vh] overflow-hidden">
        <div className="absolute inset-0">
          <ResponsiveCover
            categoryId={category.id}
            fallbackSrc={category.image}
            alt={localName}
            sizes="100vw"
            priority
          />
        </div>
        <div className="absolute inset-0 bg-gradient-to-t from-background via-background/70 to-background/40" />
        <div className="absolute inset-x-0 bottom-0 px-4 sm:px-6 pb-6 sm:pb-10">
          <div className="w-full max-w-7xl mx-auto">
            <p className="font-display text-xs uppercase tracking-[0.4em] text-primary mb-3">
              {t("machinery.tag")}
            </p>
            <h1 className="font-display text-2xl sm:text-4xl md:text-6xl uppercase tracking-wider text-gradient-fire break-words">
              {localName}
            </h1>
            <p className="text-muted-foreground mt-3 sm:mt-4 max-w-2xl text-sm sm:text-base line-clamp-3 sm:line-clamp-none">{localDesc}</p>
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
              <span
                aria-current="page"
                className="px-2 py-1 -my-1 rounded-sm bg-gradient-fire text-primary-foreground shadow-fire"
              >
                {localName}
              </span>
            </nav>
          </div>

          <div className="mb-14">
            <EnquireButton subject={localName} />
          </div>

          {category.brands.map((brand) => (
            <div key={brand.id} className="mb-16">
              <div className="flex flex-wrap items-baseline justify-between gap-3 mb-6">
                <h2 className="font-display text-2xl md:text-3xl uppercase tracking-wider">
                  {brand.name}{" "}
                  <span className="text-gradient-fire">{localName}</span>
                </h2>
                <Link
                  to={`/machinery/${category.id}/${brand.id}`}
                  className="text-[11px] font-display uppercase tracking-wider px-4 py-2 border border-primary/60 rounded-sm hover:bg-gradient-fire hover:border-transparent hover:text-primary-foreground transition-all"
                >
                  {brand.name} {t("brand.stock")}
                </Link>
              </div>

              <div className="-mx-4 sm:-mx-6 px-4 sm:px-6 flex gap-4 md:gap-6 overflow-x-auto snap-x snap-mandatory pb-4 scroll-smooth">
                {brand.models.map((model) => (
                  <article
                    key={`${brand.id}-${model.name}`}
                    className="group shrink-0 w-[78%] sm:w-[46%] lg:w-[31%] snap-start overflow-hidden rounded-lg border border-border/70 bg-card/80 transition-all duration-500 hover:border-primary hover:-translate-y-2 glow-fire-hover"
                  >
                    <div className="relative aspect-[4/3] overflow-hidden bg-secondary">
                      <img
                        src={model.img ?? category.image}
                        alt={`${model.name} — ${localName}`}
                        loading="lazy"
                        decoding="async"
                        width={1280}
                        height={864}
                        className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-110"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-card via-transparent to-transparent" />
                    </div>
                    <div className="p-5">
                      <h3 className="font-display text-lg uppercase tracking-wider mb-2">
                        {model.name}
                      </h3>
                      <p className="font-display text-xs uppercase tracking-[0.2em] text-primary mb-1">
                        {model.power}
                      </p>
                      <p className="text-xs text-muted-foreground mb-4">{model.highlight}</p>
                      <EnquireButton subject={`${model.name} (${localName})`} />
                    </div>
                  </article>
                ))}
              </div>
            </div>
          ))}
        </div>
      </section>

      <Footer />
      <WhatsAppButton />
    </div>
  );
};

export default MachineryCategoryDetail;
