import { useEffect } from "react";
import { Link, useParams } from "react-router-dom";
import { ArrowLeft, ChevronRight } from "lucide-react";
import { Header } from "@/components/adnex/Header";
import { Footer } from "@/components/adnex/Footer";
import { Seo } from "@/components/Seo";
import { WhatsAppButton } from "@/components/adnex/WhatsAppButton";
import { EnquireButton } from "@/components/adnex/EnquireButton";
import { ShowcaseGallery } from "@/components/adnex/ShowcaseGallery";
import { getShowcaseListing, listingPath } from "@/data/showcase";
import { useLanguage } from "@/contexts/LanguageContext";
import NotFound from "./NotFound";

/** Tier 3 deep detail page for machinery, vehicles and spare parts. */
const ShowcaseDetail = () => {
  const { t } = useLanguage();
  const { slug } = useParams<{ slug: string }>();
  const listing = slug ? getShowcaseListing(slug) : undefined;

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: "instant" as ScrollBehavior });
  }, [slug]);

  if (!listing) return <NotFound />;

  const backTo =
    listing.kind === "machinery"
      ? `/machinery/${listing.category}/${listing.brand}`
      : listing.kind === "car"
        ? `/cars/${listing.brand}`
        : "/#spare-parts";

  const backLabel =
    listing.kind === "car"
      ? t("brand.backToCars")
      : listing.kind === "machinery"
        ? listing.brandName ?? t("brand.backToMachinery")
        : t("spare.title");

  const url = `https://adnex.world${listingPath(listing)}`;

  return (
    <div className="min-h-screen text-foreground">
      <Seo
        title={`${listing.title} | ADNEX Oman`.slice(0, 60)}
        description={listing.description.slice(0, 155)}
        path={listingPath(listing)}
        image={listing.gallery[0]?.src}
        jsonLd={[
          {
            "@context": "https://schema.org",
            "@type": "Product",
            name: listing.title,
            description: listing.description,
            category: listing.categoryName,
            image: listing.gallery.map((g) => g.src),
            ...(listing.brandName
              ? { brand: { "@type": "Brand", name: listing.brandName } }
              : {}),
            additionalProperty: listing.specs.map((s) => ({
              "@type": "PropertyValue",
              name: s.label,
              value: s.value,
            })),
            offers: {
              "@type": "Offer",
              availability: "https://schema.org/InStock",
              priceCurrency: "OMR",
              url,
              seller: { "@type": "Organization", name: "ADNEX" },
            },
          },
          {
            "@context": "https://schema.org",
            "@type": "BreadcrumbList",
            itemListElement: [
              {
                "@type": "ListItem",
                position: 1,
                name: listing.categoryName,
                item: `https://adnex.world${backTo}`,
              },
              { "@type": "ListItem", position: 2, name: listing.title, item: url },
            ],
          },
        ]}
      />

      <Header />

      <section className="pt-28 pb-16 px-6">
        <div className="max-w-6xl mx-auto">
          <div className="flex flex-wrap items-center justify-between gap-4 mb-10">
            <Link
              to={backTo}
              className="inline-flex items-center gap-2 px-4 py-2 border border-border text-sm font-display uppercase tracking-widest text-foreground hover:border-primary hover:text-primary transition-all rounded-sm"
            >
              <ArrowLeft className="h-4 w-4 rtl:rotate-180" /> {backLabel}
            </Link>
            <nav
              aria-label="Breadcrumb"
              className="flex items-center gap-2 text-[11px] font-display uppercase tracking-[0.25em] px-3 py-2 border border-border/60 rounded-sm bg-card/40"
            >
              <span className="text-muted-foreground">{listing.categoryName}</span>
              <ChevronRight className="h-3 w-3 text-primary/50 rtl:rotate-180" />
              <span aria-current="page" className="text-primary">
                {listing.brandName ?? listing.tagline}
              </span>
            </nav>
          </div>

          <div className="grid lg:grid-cols-2 gap-10 items-start">
            <ShowcaseGallery images={listing.gallery} title={listing.title} />

            <div>
              <p className="font-display text-xs uppercase tracking-[0.4em] text-primary mb-3">
                {listing.categoryName}
              </p>
              <h1 className="font-display text-3xl md:text-5xl uppercase tracking-wider mb-3">
                {listing.title}
              </h1>
              <p className="font-display text-sm uppercase tracking-[0.25em] text-gradient-fire mb-6">
                {listing.tagline}
              </p>
              <p className="text-muted-foreground leading-relaxed mb-8">
                {listing.description}
              </p>

              <div className="mb-8">
                <EnquireButton
                  subject={listing.title}
                  label={t("enquire.askPrice")}
                  className="py-4 text-sm"
                />
              </div>

              <div className="border border-border bg-card/70 rounded-lg p-6">
                <h2 className="font-display text-lg uppercase tracking-wider text-primary mb-4">
                  {t("machine.specs")}
                </h2>
                <ul>
                  {listing.specs.map((s) => (
                    <li
                      key={s.label}
                      className="flex flex-wrap justify-between gap-3 py-3 border-b border-border last:border-0"
                    >
                      <span className="text-muted-foreground text-xs uppercase tracking-wider">
                        {s.label}
                      </span>
                      <span className="font-display text-sm text-foreground">{s.value}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>

          <div className="mt-12 border border-border bg-card/70 rounded-lg p-8">
            <h2 className="font-display text-xl uppercase tracking-wider text-primary mb-6">
              {t("machine.features")}
            </h2>
            <ul className="grid sm:grid-cols-2 gap-4">
              {listing.features.map((f) => (
                <li key={f} className="flex gap-3">
                  <span className="text-primary font-display">▸</span>
                  <span className="text-foreground/90">{f}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      <Footer />
      <WhatsAppButton />
    </div>
  );
};

export default ShowcaseDetail;
