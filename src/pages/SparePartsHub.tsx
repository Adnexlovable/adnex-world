import { LocaleLink as Link } from "@/components/LocaleLink";
import { Header } from "@/components/adnex/Header";
import { Footer } from "@/components/adnex/Footer";
import { WhatsAppButton } from "@/components/adnex/WhatsAppButton";
import { EnquireButton } from "@/components/adnex/EnquireButton";
import { Seo } from "@/components/Seo";
import { SHOWCASE_LISTINGS } from "@/data/showcase";
import { useLanguage } from "@/contexts/LanguageContext";
import { SITE_URL } from "@/lib/site";

const SparePartsHub = () => {
  const { t, lang } = useLanguage();
  const parts = SHOWCASE_LISTINGS.filter((item) => item.kind === "part");
  const title =
    lang === "ar"
      ? "قطع غيار المعدات الثقيلة في عُمان | أدنكس"
      : "Heavy Machinery Spare Parts in Oman | ADNEX";
  const description =
    lang === "ar"
      ? "قطع غيار JCB والمعدات الثقيلة في مسقط: محركات، هيدروليك، فلاتر وقطع تآكل مع استفسار عبر واتساب."
      : "JCB and heavy machinery spare parts in Muscat, Oman: engines, hydraulics, filters and wear parts, with WhatsApp enquiry from Ghala Industrial Area.";

  return (
    <div className="min-h-screen text-foreground">
      <Seo
        title={title}
        description={description}
        path="/spare-parts"
        jsonLd={[
          {
            "@context": "https://schema.org",
            "@type": "ItemList",
            name: title,
            itemListElement: parts.map((part, index) => ({
              "@type": "ListItem",
              position: index + 1,
              name: part.title,
              url: `${SITE_URL}/spare-parts/${part.slug}`,
            })),
          },
          {
            "@context": "https://schema.org",
            "@type": "BreadcrumbList",
            itemListElement: [
              { "@type": "ListItem", position: 1, name: t("nav.home"), item: `${SITE_URL}${lang === "ar" ? "/ar" : "/"}` },
              { "@type": "ListItem", position: 2, name: t("nav.spareParts"), item: `${SITE_URL}${lang === "ar" ? "/ar/spare-parts" : "/spare-parts"}` },
            ],
          },
        ]}
      />
      <Header />
      <main className="mx-auto max-w-6xl px-6 pb-20 pt-28">
        <p className="font-display text-xs uppercase tracking-[0.28em] text-primary mb-4">{t("spare.tag")}</p>
        <h1 className="font-display text-4xl md:text-5xl tracking-tight">{t("hub.spareTitle")}</h1>
        <p className="mt-4 max-w-3xl text-muted-foreground leading-relaxed">{t("hub.spareIntro")}</p>
        <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {parts.map((part) => (
            <article key={part.slug} className="rounded-lg border border-border bg-card p-6 shadow-card-elevated">
              <h2 className="font-display text-xl">
                <Link to={`/spare-parts/${part.slug}`} className="hover:text-primary">
                  {part.title}
                </Link>
              </h2>
              <p className="mt-3 text-sm text-muted-foreground leading-relaxed">{part.description}</p>
              <div className="mt-5">
                <EnquireButton subject={part.title} />
              </div>
            </article>
          ))}
        </div>
      </main>
      <Footer />
      <WhatsAppButton />
    </div>
  );
};

export default SparePartsHub;
