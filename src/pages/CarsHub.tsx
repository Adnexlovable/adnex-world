import { LocaleLink as Link } from "@/components/LocaleLink";
import { Header } from "@/components/adnex/Header";
import { Footer } from "@/components/adnex/Footer";
import { WhatsAppButton } from "@/components/adnex/WhatsAppButton";
import { Seo } from "@/components/Seo";
import { BRANDS } from "@/data/brands";
import { useLanguage } from "@/contexts/LanguageContext";
import { SITE_URL } from "@/lib/site";

const CarsHub = () => {
  const { t, lang } = useLanguage();
  const brands = Object.values(BRANDS);
  const title =
    lang === "ar"
      ? "سيارات دفع رباعي للبيع في مسقط | أدنكس"
      : "4x4 Vehicles for Sale in Muscat | ADNEX";
  const description =
    lang === "ar"
      ? "سيارات دفع رباعي ومركبات فاخرة للبيع في مسقط، عُمان. تصفح العلامات واطلب المعاينة عبر واتساب."
      : "4x4 vehicles and premium cars for sale in Muscat, Oman. Browse brands and enquire on WhatsApp from Ghala Industrial Area.";

  return (
    <div className="min-h-screen text-foreground">
      <Seo
        title={title}
        description={description}
        path="/cars"
        jsonLd={[
          {
            "@context": "https://schema.org",
            "@type": "ItemList",
            name: title,
            itemListElement: brands.map((brand, index) => ({
              "@type": "ListItem",
              position: index + 1,
              name: brand.name,
              url: `${SITE_URL}/cars/${brand.id}`,
            })),
          },
          {
            "@context": "https://schema.org",
            "@type": "BreadcrumbList",
            itemListElement: [
              { "@type": "ListItem", position: 1, name: t("nav.home"), item: `${SITE_URL}${lang === "ar" ? "/ar" : "/"}` },
              { "@type": "ListItem", position: 2, name: t("nav.cars"), item: `${SITE_URL}${lang === "ar" ? "/ar/cars" : "/cars"}` },
            ],
          },
        ]}
      />
      <Header />
      <main className="mx-auto max-w-6xl px-6 pb-20 pt-28">
        <p className="font-display text-xs uppercase tracking-[0.28em] text-primary mb-4">{t("cars.tag")}</p>
        <h1 className="font-display text-4xl md:text-5xl tracking-tight">{t("hub.carsTitle")}</h1>
        <p className="mt-4 max-w-3xl text-muted-foreground leading-relaxed">{t("hub.carsIntro")}</p>
        <div className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {brands.map((brand) => (
            <Link
              key={brand.id}
              to={`/cars/${brand.id}`}
              className="rounded-lg border border-border bg-card p-5 shadow-card-elevated transition-colors hover:border-primary"
            >
              <h2 className="font-display text-xl">{brand.name}</h2>
              <p className="mt-2 text-sm text-muted-foreground">{brand.category}</p>
            </Link>
          ))}
        </div>
      </main>
      <Footer />
      <WhatsAppButton />
    </div>
  );
};

export default CarsHub;
