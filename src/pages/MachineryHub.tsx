import { useMemo, useState } from "react";
import { LocaleLink as Link } from "@/components/LocaleLink";
import { Header } from "@/components/adnex/Header";
import { Footer } from "@/components/adnex/Footer";
import { WhatsAppButton } from "@/components/adnex/WhatsAppButton";
import { Seo } from "@/components/Seo";
import { MACHINERY_CATEGORIES } from "@/data/machinery";
import { useLanguage } from "@/contexts/LanguageContext";
import { SITE_URL } from "@/lib/site";
import { JCB_FILTERS } from "@/lib/jcb";
import { MapPin, ShieldCheck, Ship } from "lucide-react";

const MachineryHub = () => {
  const { t, lang } = useLanguage();
  const [filter, setFilter] = useState("all");
  const title =
    lang === "ar"
      ? "معدات ثقيلة ومعدات إنشاءات للبيع في عُمان | أدنكس"
      : "Heavy Machinery and Construction Equipment for Sale in Oman | ADNEX";
  const description =
    lang === "ar"
      ? "كتالوج أدنكس للمعدات الثقيلة في مسقط: حفارات، لودرات، جرافات، رافعات، رافعات شوكية وقلابات مع معاينة في غلا وتوريد إلى الخليج. JCB مستعملة وJCB في مسقط."
      : "ADNEX catalogue of heavy machinery in Muscat: excavators, wheel loaders, bulldozers, cranes, forklifts and dump trucks, with inspection in Ghala and GCC supply. Used JCB and JCB Muscat pages included.";

  const categories = useMemo(() => {
    if (filter === "all" || filter === "jcb") return MACHINERY_CATEGORIES;
    return MACHINERY_CATEGORIES.filter((category) => category.id === filter);
  }, [filter]);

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
        <p className="mb-4 font-display text-xs uppercase tracking-[0.28em] text-primary">{t("machinery.tag")}</p>
        <h1 className="font-display text-4xl tracking-tight md:text-5xl">{t("hub.machineryTitle")}</h1>
        <p className="mt-4 max-w-3xl leading-relaxed text-muted-foreground">{t("hub.machineryIntro")}</p>

        <div className="mt-8 grid gap-3 sm:grid-cols-3">
          {[
            { Icon: MapPin, label: lang === "ar" ? "معاينة غلا، مسقط" : "Inspect in Ghala, Muscat" },
            { Icon: ShieldCheck, label: lang === "ar" ? "وحدات مفحوصة وموثّقة" : "Inspected, documented units" },
            { Icon: Ship, label: lang === "ar" ? "توريد وتصدير إلى الخليج" : "Oman supply and GCC export" },
          ].map(({ Icon, label }) => (
            <div key={label} className="flex items-center gap-3 rounded-lg border border-border bg-card px-4 py-3">
              <Icon className="h-4 w-4 text-primary" />
              <span className="text-xs">{label}</span>
            </div>
          ))}
        </div>

        <div className="mt-8 flex flex-wrap gap-2">
          <button
            type="button"
            onClick={() => setFilter("all")}
            className={`rounded-sm border px-3 py-2 text-xs font-display uppercase tracking-wider ${
              filter === "all" ? "border-primary bg-primary text-primary-foreground" : "border-border"
            }`}
          >
            {lang === "ar" ? "الكل" : "All"}
          </button>
          {JCB_FILTERS.map((item) => (
            <button
              key={item.id}
              type="button"
              onClick={() => setFilter(item.id)}
              className={`rounded-sm border px-3 py-2 text-xs font-display uppercase tracking-wider ${
                filter === item.id ? "border-primary bg-primary text-primary-foreground" : "border-border hover:border-primary"
              }`}
            >
              {lang === "ar" ? item.ar : item.en}
            </button>
          ))}
        </div>

        <div className="mt-6 flex flex-wrap gap-3">
          <Link to="/used-jcb" className="bg-gradient-fire px-5 py-3 text-xs font-display uppercase tracking-[0.2em] text-primary-foreground">
            {lang === "ar" ? "JCB مستعملة في عُمان" : "Used JCB for sale in Oman"}
          </Link>
          <Link to="/jcb-oman" className="border border-primary px-5 py-3 text-xs font-display uppercase tracking-[0.2em] text-primary">
            {lang === "ar" ? "JCB مسقط" : "JCB Muscat"}
          </Link>
        </div>

        {filter === "jcb" && (
          <p className="mt-6 text-sm text-muted-foreground">
            {lang === "ar" ? "افتح صفحات JCB المخصصة للمخزون والأسئلة الشائعة." : "Open the dedicated JCB pages for live stock, buyer FAQ and WhatsApp enquiry."}{" "}
            <Link to="/used-jcb" className="text-primary underline-offset-4 hover:underline">
              /used-jcb
            </Link>
          </p>
        )}

        <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {categories.map((category) => (
            <article key={category.id} className="overflow-hidden rounded-lg border border-border bg-card shadow-card-elevated">
              <Link to={`/machinery/${category.id}`} className="block">
                <img
                  src={category.image}
                  alt={t(`machinery.cat.${category.id}`, category.name)}
                  className="h-52 w-full object-cover"
                  width={800}
                  height={480}
                />
                <div className="p-5">
                  <h2 className="font-display text-xl">{t(`machinery.cat.${category.id}`, category.name)}</h2>
                  <p className="mt-2 text-sm text-muted-foreground">{t(`machinery.desc.${category.id}`, category.description)}</p>
                  {category.brands[0]?.models[0] && (
                    <p className="mt-3 text-xs text-primary">
                      {category.brands[0].models[0].power} · {category.brands[0].models[0].highlight}
                    </p>
                  )}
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
