import { useEffect, useMemo, useState } from "react";
import { useLocation } from "react-router-dom";
import { LocaleLink as Link } from "@/components/LocaleLink";
import { Header } from "@/components/adnex/Header";
import { Footer } from "@/components/adnex/Footer";
import { WhatsAppButton } from "@/components/adnex/WhatsAppButton";
import { EnquireButton } from "@/components/adnex/EnquireButton";
import { OrderButton } from "@/components/adnex/OrderButton";
import { Seo } from "@/components/Seo";
import { useLanguage } from "@/contexts/LanguageContext";
import { fetchPublished, type CatalogProduct } from "@/lib/catalog";
import { resolveImageUrl } from "@/lib/productImages";
import {
  isJcbProduct,
  isUsedListing,
  JCB_FILTERS,
  JCB_SHOWCASE,
  productDetailPath,
  showcaseDetailPath,
} from "@/lib/jcb";
import { JCB_FAQ, jcbFaqJsonLd } from "@/data/jcbFaq";
import { BUSINESS_JSON_LD, SITE_URL, stripLocale } from "@/lib/site";
import { waLink } from "@/lib/contact";
import jcbBackhoe from "@/assets/brand-jcb-backhoe.jpg";
import jcbExcavator from "@/assets/brand-jcb-excavator.jpg";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";

type Variant = "used" | "oman";

interface LiveCard {
  key: string;
  title: string;
  href: string;
  image: string;
  headline: string;
  specs: { label: string; value: string }[];
  price?: number | null;
}

const COPY = {
  used: {
    en: {
      title: "Used JCB for Sale in Oman | Muscat | ADNEX",
      description:
        "Used JCB for sale in Oman. Inspect JCB 3CX, 4CX, 3DX backhoe loaders and JCB excavators in Ghala Industrial Area, Muscat. WhatsApp ADNEX for hours, photos and GCC export.",
      h1: "Used JCB for sale in Oman",
      intro:
        "Buy a used JCB in Muscat with a yard inspection in Ghala Industrial Area. ADNEX lists used JCB backhoe loaders, excavators and telehandlers for contractors across Oman and the GCC.",
    },
    ar: {
      title: "JCB مستعملة للبيع في عُمان | مسقط | أدنكس",
      description:
        "JCB مستعملة للبيع في عُمان. عاين حفارات لودر JCB 3CX و4CX و3DX وحفارات JCB في المنطقة الصناعية بغلا، مسقط. راسل أدنكس عبر واتساب لساعات التشغيل والصور والتصدير إلى الخليج.",
      h1: "JCB مستعملة للبيع في عُمان",
      intro:
        "اشترِ JCB مستعملة في مسقط مع معاينة في المنطقة الصناعية بغلا. تعرض أدنكس حفارات لودر وحفارات ورافعات تلسكوبية JCB مستعملة للمقاولين في عُمان ودول الخليج.",
    },
  },
  oman: {
    en: {
      title: "JCB Oman | JCB Muscat Backhoe Loaders | ADNEX",
      description:
        "JCB Oman and JCB Muscat supply: backhoe loaders, excavators and JCB spare parts. Inspect machines in Ghala Industrial Area. Target models include JCB 3CX Oman and JCB 4CX Oman.",
      h1: "JCB in Oman and Muscat",
      intro:
        "ADNEX is the JCB machinery desk in Muscat for backhoe loaders, excavators and spare parts. Book a Ghala inspection, request JCB 3CX or 4CX availability, and arrange GCC delivery.",
    },
    ar: {
      title: "JCB عُمان | JCB مسقط حفارات لودر | أدنكس",
      description:
        "توريد JCB في عُمان ومسقط: حفارات لودر وحفارات وقطع غيار JCB. عاين المعدات في المنطقة الصناعية بغلا. تشمل الطرازات JCB 3CX وJCB 4CX.",
      h1: "JCB في عُمان ومسقط",
      intro:
        "أدنكس هي جهة توريد معدات JCB في مسقط لحفارات اللودر والحفارات وقطع الغيار. احجز معاينة في غلا، واطلب توفر JCB 3CX أو 4CX، ورتّب التسليم في الخليج.",
    },
  },
} as const;

function variantFromPath(pathname: string): Variant {
  return stripLocale(pathname).includes("jcb-oman") ? "oman" : "used";
}

const JcbLanding = () => {
  const { lang } = useLanguage();
  const location = useLocation();
  const variant = variantFromPath(location.pathname);
  const copy = COPY[variant][lang];
  const path = variant === "oman" ? "/jcb-oman" : "/used-jcb";
  const [live, setLive] = useState<LiveCard[]>([]);
  const [loaded, setLoaded] = useState(false);

  useEffect(() => {
    let alive = true;
    (async () => {
      const rows = await fetchPublished();
      const matched = rows.filter((row) => row.kind !== "car" && isJcbProduct(row));
      const preferred =
        variant === "used" ? matched.filter(isUsedListing).concat(matched.filter((row) => !isUsedListing(row))) : matched;
      const unique = preferred.filter((row, index, all) => all.findIndex((item) => item.id === row.id) === index);
      const cards = await Promise.all(
        unique.slice(0, 9).map(async (row: CatalogProduct) => ({
          key: row.id,
          title: row.title,
          href: productDetailPath(row),
          image: row.cover_image
            ? await resolveImageUrl(row.cover_image)
            : row.images[0]
              ? await resolveImageUrl(row.images[0])
              : "",
          headline: row.specs[0] ? `${row.specs[0].label}: ${row.specs[0].value}` : row.model || row.brand || "JCB",
          specs: row.specs.slice(0, 3),
          price: row.price,
        })),
      );
      if (alive) {
        setLive(cards);
        setLoaded(true);
      }
    })();
    return () => {
      alive = false;
    };
  }, [variant]);

  const fallback: LiveCard[] = useMemo(
    () =>
      JCB_SHOWCASE.map((listing) => ({
        key: listing.slug,
        title: listing.title,
        href: showcaseDetailPath(listing),
        image: listing.gallery[0]?.src ?? "",
        headline: listing.headline,
        specs: listing.specs.slice(0, 3),
      })),
    [],
  );

  const cards = live.length ? live : fallback;
  const showingFallback = loaded && live.length === 0;
  const canonical = `${SITE_URL}${lang === "ar" ? `/ar${path}` : path}`;

  const itemList = {
    "@context": "https://schema.org",
    "@type": "ItemList",
    name: copy.h1,
    itemListElement: cards.map((card, index) => ({
      "@type": "ListItem",
      position: index + 1,
      url: `${SITE_URL}${lang === "ar" ? `/ar${card.href}` : card.href}`,
      name: card.title,
    })),
  };

  const products = cards.slice(0, 6).map((card) => ({
    "@context": "https://schema.org",
    "@type": "Product",
    name: card.title,
    image: card.image.startsWith("http") ? card.image : `${SITE_URL}${card.image.startsWith("/") ? card.image : ""}`,
    brand: { "@type": "Brand", name: "JCB" },
    description: copy.description,
    offers: {
      "@type": "Offer",
      url: `${SITE_URL}${card.href}`,
      priceCurrency: "OMR",
      availability: "https://schema.org/InStock",
      ...(card.price != null ? { price: card.price } : {}),
      seller: { "@id": `${SITE_URL}/#business` },
    },
  }));

  return (
    <div className="min-h-screen text-foreground">
      <Seo
        title={copy.title}
        description={copy.description}
        path={path}
        jsonLd={[
          BUSINESS_JSON_LD as unknown as Record<string, unknown>,
          itemList,
          ...products,
          jcbFaqJsonLd(lang),
          {
            "@context": "https://schema.org",
            "@type": "BreadcrumbList",
            itemListElement: [
              { "@type": "ListItem", position: 1, name: lang === "ar" ? "الرئيسية" : "Home", item: `${SITE_URL}${lang === "ar" ? "/ar" : "/"}` },
              { "@type": "ListItem", position: 2, name: lang === "ar" ? "المعدات" : "Machinery", item: `${SITE_URL}${lang === "ar" ? "/ar/machinery" : "/machinery"}` },
              { "@type": "ListItem", position: 3, name: copy.h1, item: canonical },
            ],
          },
        ]}
      />
      <Header />
      <main>
        <section className="relative overflow-hidden px-6 pb-16 pt-28">
          <img
            src={jcbBackhoe}
            alt={lang === "ar" ? "حفار لودر JCB في ساحة أدنكس بمسقط" : "JCB backhoe loader at the ADNEX yard in Muscat"}
            className="absolute inset-0 h-full w-full object-cover opacity-35"
            width={1600}
            height={900}
          />
          <div className="absolute inset-0 bg-gradient-to-t from-background via-background/80 to-background/55" />
          <div className="relative mx-auto max-w-6xl">
            <p className="font-display text-xs uppercase tracking-[0.32em] text-primary">
              {lang === "ar" ? "JCB · غلا · مسقط" : "JCB · Ghala · Muscat"}
            </p>
            <h1 className="mt-4 max-w-4xl font-display text-4xl tracking-tight md:text-6xl">{copy.h1}</h1>
            <p className="mt-5 max-w-3xl text-base leading-relaxed text-muted-foreground md:text-lg">{copy.intro}</p>
            <div className="mt-8 flex flex-wrap gap-3">
              <a
                href={waLink(
                  lang === "ar"
                    ? "مرحباً أدنكس، أرغب في الاستفسار عن JCB في مسقط."
                    : "Hello ADNEX, I would like to enquire about a JCB in Muscat.",
                )}
                target="_blank"
                rel="noopener noreferrer"
                className="bg-gradient-fire px-6 py-3 font-display text-xs uppercase tracking-[0.2em] text-primary-foreground shadow-fire"
              >
                {lang === "ar" ? "استفسر عبر واتساب" : "WhatsApp JCB enquiry"}
              </a>
              <Link
                to="/machinery"
                className="border border-primary/60 px-6 py-3 font-display text-xs uppercase tracking-[0.2em] text-foreground hover:border-primary hover:text-primary"
              >
                {lang === "ar" ? "كل المعدات الثقيلة" : "All heavy machinery"}
              </Link>
            </div>
            <dl className="mt-10 grid gap-4 sm:grid-cols-3">
              {[
                { k: lang === "ar" ? "المعاينة" : "Inspection", v: lang === "ar" ? "غلا، مسقط" : "Ghala, Muscat" },
                { k: lang === "ar" ? "الطرازات" : "Models", v: "3CX · 4CX · 3DX" },
                { k: lang === "ar" ? "التصدير" : "Export", v: lang === "ar" ? "عُمان والخليج" : "Oman & GCC" },
              ].map((item) => (
                <div key={item.k} className="rounded-lg border border-border bg-card p-4 shadow-card-elevated">
                  <dt className="font-display text-[11px] uppercase tracking-[0.2em] text-primary">{item.k}</dt>
                  <dd className="mt-2 text-sm text-foreground">{item.v}</dd>
                </div>
              ))}
            </dl>
          </div>
        </section>

        <section className="px-6 py-10">
          <div className="mx-auto flex max-w-6xl flex-wrap gap-2">
            {JCB_FILTERS.map((filter) => (
              <Link
                key={filter.id}
                to={filter.href}
                className="rounded-sm border border-border bg-card px-3 py-2 font-display text-xs uppercase tracking-wider hover:border-primary hover:text-primary"
              >
                {lang === "ar" ? filter.ar : filter.en}
              </Link>
            ))}
            <Link
              to="/#spare-parts"
              className="rounded-sm border border-border bg-card px-3 py-2 font-display text-xs uppercase tracking-wider hover:border-primary hover:text-primary"
            >
              {lang === "ar" ? "قطع غيار JCB مسقط" : "JCB spare parts Muscat"}
            </Link>
          </div>
        </section>

        <section className="px-6 pb-16">
          <div className="mx-auto max-w-6xl">
            <div className="mb-8 flex flex-wrap items-end justify-between gap-4">
              <div>
                <h2 className="font-display text-3xl">
                  {lang === "ar" ? "مخزون JCB والمعدات المطابقة" : "Matching JCB and heavy machinery stock"}
                </h2>
                <p className="mt-2 max-w-2xl text-sm text-muted-foreground">
                  {showingFallback
                    ? lang === "ar"
                      ? "لا توجد وحدات JCB منشورة حالياً. هذه نماذج العرض — راسلنا عبر واتساب لتأكيد المخزون الحي."
                      : "No live JCB listings are published right now. These showcase units stay available for enquiry — WhatsApp ADNEX to confirm current stock."
                    : lang === "ar"
                      ? "وحدات منشورة من مخزون أدنكس. أكّد الساعات والسعر قبل الزيارة."
                      : "Published ADNEX stock. Confirm hours and price before you visit the yard."}
                </p>
              </div>
              <div className="flex flex-col items-stretch gap-2 sm:items-end">
                <EnquireButton
                  subject={variant === "used" ? "Used JCB enquiry" : "JCB Oman enquiry"}
                  label={lang === "ar" ? "اطلب عرض سعر" : "Request a quote"}
                />
                <OrderButton
                  product={variant === "used" ? "Used JCB" : "JCB Oman"}
                  category="JCB"
                />
              </div>
            </div>
            <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
              {cards.map((card) => (
                <article key={card.key} className="overflow-hidden rounded-xl border border-border bg-card shadow-card-elevated">
                  <Link to={card.href} className="block">
                    {card.image ? (
                      <img src={card.image} alt={card.title} className="h-48 w-full object-cover" width={800} height={480} />
                    ) : (
                      <div className="flex h-48 items-center justify-center bg-muted text-sm text-muted-foreground">
                        {lang === "ar" ? "الصورة عند الطلب" : "Photo on request"}
                      </div>
                    )}
                    <div className="p-5">
                      <h3 className="font-display text-xl">{card.title}</h3>
                      <p className="mt-2 text-xs text-primary">{card.headline}</p>
                      <ul className="mt-3 space-y-1">
                        {card.specs.map((spec) => (
                          <li key={spec.label} className="flex justify-between gap-3 text-xs text-muted-foreground">
                            <span>{spec.label}</span>
                            <span className="text-foreground">{spec.value}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </Link>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="section-seamless px-6 py-16">
          <div className="mx-auto grid max-w-6xl gap-10 lg:grid-cols-2">
            <div>
              <h2 className="font-display text-3xl">
                {lang === "ar" ? "حفار لودر JCB وحفارة JCB في عُمان" : "JCB backhoe loader and JCB excavator in Oman"}
              </h2>
              <p className="mt-4 leading-relaxed text-muted-foreground">
                {lang === "ar"
                  ? "يبحث المقاولون عن JCB 3CX عُمان وJCB 4CX عُمان وحفار لودر JCB في مسقط. نطابق الوحدة حسب ساعات التشغيل والملحقات، ثم نرتب المعاينة في غلا."
                  : "Contractors search for JCB 3CX Oman, JCB 4CX Oman and JCB backhoe loader Oman. ADNEX matches the unit by hours and attachments, then books a Ghala inspection."}
              </p>
              <img
                src={jcbExcavator}
                alt={lang === "ar" ? "حفارة JCB" : "JCB excavator"}
                className="mt-6 h-56 w-full rounded-xl object-cover"
                width={1200}
                height={700}
              />
            </div>
            <div>
              <h2 className="font-display text-3xl">{lang === "ar" ? "أسئلة مشتري JCB" : "Used JCB buyer questions"}</h2>
              <Accordion type="single" collapsible className="mt-6 border-t border-border">
                {JCB_FAQ.map((item) => (
                  <AccordionItem key={item.id} value={item.id}>
                    <AccordionTrigger className="text-start">{item.question[lang]}</AccordionTrigger>
                    <AccordionContent className="text-muted-foreground">{item.answer[lang]}</AccordionContent>
                  </AccordionItem>
                ))}
              </Accordion>
            </div>
          </div>
        </section>
      </main>
      <Footer />
      <WhatsAppButton />
    </div>
  );
};

export default JcbLanding;
