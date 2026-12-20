import { LocaleLink as Link } from "@/components/LocaleLink";
import { Header } from "@/components/adnex/Header";
import { Footer } from "@/components/adnex/Footer";
import { WhatsAppButton } from "@/components/adnex/WhatsAppButton";
import { Seo } from "@/components/Seo";
import { MACHINERY_CATEGORIES } from "@/data/machinery";
import { useLanguage } from "@/contexts/LanguageContext";
import { SITE_URL } from "@/lib/site";

const MachineryHub = () => {
  const { t, lang } = useLanguage();
  const title =
    lang === "ar"
      ? "معدات ثقيلة ومعدات إنشاءات للبيع في عُمان | أدنكس"
      : "Heavy Machinery and Construction Equipment for Sale in Oman | ADNEX";
  const description =
    lang === "ar"
      ? "كتالوج أدنكس للمعدات الثقيلة في مسقط: حفارات، لودرات، جرافات، رافعات، رافعات شوكية وقلابات مع معاينة في غلا وتوريد إلى الخليج."
      : "ADNEX catalogue of heavy machinery in Muscat: excavators, wheel loaders, bulldozers, cranes, forklifts and dump trucks, with inspection in Ghala and GCC supply.";

  return (
    <div className="min-h-screen text-foreground">
      <Seo
        title={title}
        description={description}
        path="/machinery"
        jsonLd={[
          {
            "@context": "https://schema.org",
            "@type": "CollectionPage",
            name: title,
            description,
            url: `${SITE_URL}${lang === "ar" ? "/ar/machinery" : "/machinery"}`,
          },
          {
            "@context": "https://schema.org",
            "@type": "ItemList",
            name: "ADNEX machinery categories",
            itemListElement: MACHINERY_CATEGORIES.map((category, index) => ({
              "@type": "ListItem",
              position: index + 1,
              name: category.name,
              url: `${SITE_URL}/machinery/${category.id}`,
            })),
          },
          {
            "@context": "https://schema.org",
            "@type": "BreadcrumbList",
            itemListElement: [
              { "@type": "ListItem", position: 1, name: t("nav.home"), item: `${SITE_URL}${lang === "ar" ? "/ar" : "/"}` },
              { "@type": "ListItem", position: 2, name: t("nav.machinery"), item: `${SITE_URL}${lang === "ar" ? "/ar/machinery" : "/machinery"}` },
            ],
          },
        ]}
      />
      <Header />
      <main className="mx-auto max-w-6xl px-6 pb-20 pt-28">
        <p className="font-display text-xs uppercase tracking-[0.28em] text-primary mb-4">{t("machinery.tag")}</p>
        <h1 className="font-display text-4xl md:text-5xl tracking-tight">{t("hub.machineryTitle")}</h1>
        <p className="mt-4 max-w-3xl text-muted-foreground leading-relaxed">{t("hub.machineryIntro")}</p>
        <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {MACHINERY_CATEGORIES.map((category) => (
            <article key={category.id} className="overflow-hidden rounded-lg border border-border bg-card shadow-card-elevated">
              <Link to={`/machinery/${category.id}`} className="block">
                <img
                  src={category.image}
                  alt={t(`machinery.cat.${category.id}`, category.name)}
                  className="h-44 w-full object-cover"
                  width={800}
                  height={480}
                />
                <div className="p-5">
                  <h2 className="font-display text-xl">{t(`machinery.cat.${category.id}`, category.name)}</h2>
                  <p className="mt-2 text-sm text-muted-foreground">{t(`machinery.desc.${category.id}`, category.description)}</p>
                </div>
              </Link>
            </article>
          ))}
        </div>
      </main>
      <Footer />
      <WhatsAppButton />
    </div>
  );
};

export default MachineryHub;
