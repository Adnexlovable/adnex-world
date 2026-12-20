import { PageNavigation } from "@/components/adnex/PageNavigation";
import { useParams } from "react-router-dom";
import { LocaleLink as Link } from "@/components/LocaleLink";
import { Header } from "@/components/adnex/Header";
import { Footer } from "@/components/adnex/Footer";
import { Seo } from "@/components/Seo";
import { WhatsAppButton } from "@/components/adnex/WhatsAppButton";
import { EnquireButton } from "@/components/adnex/EnquireButton";
import { ResponsiveCover } from "@/components/ResponsiveCover";
import { MACHINERY_CATEGORIES } from "@/data/machinery";
import { useLanguage } from "@/contexts/LanguageContext";
import NotFound from "./NotFound";
import { localizedForSaleTitle, SITE_URL } from "@/lib/site";

/**
 * Dedicated landing page for a machinery category (Mobile Crane, Piling
 * Machine, …): SEO metadata, structured data and a horizontal model carousel
 * under each brand heading.
 */
const MachineryCategoryDetail = () => {
  const { t, lang } = useLanguage();
  const { slug } = useParams<{ slug: string }>();
  const category = MACHINERY_CATEGORIES.find((c) => c.id === slug);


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
        title={localizedForSaleTitle(localName, lang)}
        description={
          lang === "ar"
            ? `${localName} للبيع في مسقط، عُمان. تورّد أدنكس ${category.brands.map((b) => b.name).join("، ")} مع المواصفات واستفسار واتساب من المنطقة الصناعية بغلا.`
            : `${category.name} for sale in Muscat, Oman and the GCC. ADNEX supplies ${category.brands
                .map((b) => b.name)
                .join(", ")} with specifications and WhatsApp enquiry from Ghala Industrial Area.`
        }
        path={path}
        jsonLd={[
          {
            "@context": "https://schema.org",
            "@type": "BreadcrumbList",
            itemListElement: [
              { "@type": "ListItem", position: 1, name: "Machinery", item: `${SITE_URL}/#machinery` },
              { "@type": "ListItem", position: 2, name: category.name, item: `${SITE_URL}${path}` },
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
                  url: `${SITE_URL}/machinery/${category.id}/${m.brandId}`,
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
            <h1 className="font-display text-2xl sm:text-4xl md:text-6xl uppercase tracking-wider break-words">
              <span className="text-gradient-fire">{localName}</span>
              <span className="mt-2 block text-base font-display tracking-[0.16em] text-foreground sm:text-lg md:text-2xl">{t("local.forSale")}</span>
            </h1>
            <p className="text-muted-foreground mt-3 sm:mt-4 max-w-2xl text-sm sm:text-base line-clamp-3 sm:line-clamp-none">{localDesc}</p>
          </div>
        </div>
      </section>

      <section className="w-full max-w-7xl mx-auto px-4 sm:px-6 py-8 min-h-screen overflow-x-hidden">
        <div className="w-full">
          <PageNavigation fallbackTo="/#machinery" items={[
            { label: t("nav.home"), to: "/#home" },
            { label: t("brand.machinery"), to: "/#machinery" },
            { label: localName },
          ]} />

          <div className="max-w-md mb-10">
            <EnquireButton subject={localName} />
          </div>
          <div className="mb-14 max-w-3xl">
            <h2 className="font-display text-2xl md:text-3xl tracking-tight">
              {lang === "ar" ? `شراء ${localName} في عُمان والخليج` : `Buy ${category.name.toLowerCase()} in Oman and the GCC`}
            </h2>
            <p className="mt-3 text-muted-foreground leading-relaxed">
              {lang === "ar"
                ? `يمكن معاينة ${localName} في المنطقة الصناعية بغلا، مسقط. تتوفر المواصفات والصور عبر واتساب، مع دعم التوريد داخل عُمان والتصدير إلى دول الخليج.`
                : `Inspect ${category.name.toLowerCase()} stock in Ghala Industrial Area, Muscat. Specifications and photos are shared on WhatsApp, with supply across Oman and export support to the GCC.`}
            </p>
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
