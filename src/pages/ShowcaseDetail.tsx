import { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";
import { ArrowLeft, ChevronRight, Loader2 } from "lucide-react";
import { Header } from "@/components/adnex/Header";
import { Footer } from "@/components/adnex/Footer";
import { Seo } from "@/components/Seo";
import { useSeoOverrides } from "@/hooks/useSeoSettings";
import { WhatsAppButton } from "@/components/adnex/WhatsAppButton";
import { EnquireButton } from "@/components/adnex/EnquireButton";
import { ShowcaseGallery } from "@/components/adnex/ShowcaseGallery";
import { getShowcaseListing, listingPath, type ShowcaseListing } from "@/data/showcase";
import { fetchProductBySlug, slugifyValue } from "@/lib/catalog";
import { resolveImageUrls } from "@/lib/productImages";
import { useLanguage } from "@/contexts/LanguageContext";
import NotFound from "./NotFound";

/** Tier 3 deep detail page for machinery, vehicles and spare parts. */
const ShowcaseDetail = () => {
  const { t } = useLanguage();
  const { slug } = useParams<{ slug: string }>();
  const seoO = useSeoOverrides(slug ? `product:${slug}` : undefined);
  const staticListing = slug ? getShowcaseListing(slug) : undefined;

  const [dbListing, setDbListing] = useState<ShowcaseListing | null>(null);
  const [loading, setLoading] = useState(!staticListing);

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: "instant" as ScrollBehavior });
  }, [slug]);

  // Admin-created inventory renders through the same Tier-3 template.
  useEffect(() => {
    if (staticListing || !slug) return;
    let active = true;
    setLoading(true);
    (async () => {
      const product = await fetchProductBySlug(slug);
      if (!active) return;
      if (!product) {
        setDbListing(null);
        setLoading(false);
        return;
      }
      const paths = product.images.length
        ? product.images
        : product.cover_image
          ? [product.cover_image]
          : [];
      const urls = (await resolveImageUrls(paths)).filter(Boolean);
      if (!active) return;
      setDbListing({
        kind: product.kind === "car" ? "car" : product.kind === "part" ? "part" : "machinery",
        slug: product.slug,
        category: slugifyValue(product.category) || "spare-parts",
        categoryName: product.category ?? "Inventory",
        brand: product.brand ? slugifyValue(product.brand) : undefined,
        brandName: product.brand ?? undefined,
        title: product.title,
        tagline: product.model ?? product.brand ?? product.category ?? "",
        description: product.long_description || product.description || "",
        gallery: urls.map((src, i) => ({
          src,
          caption: i === 0 ? product.title : `${product.title} — view ${i + 1}`,
        })),
        headline: product.specs[0]?.value ?? "",
        specs: product.specs,
        features: product.features ?? [],
      });
      setLoading(false);
    })();
    return () => {
      active = false;
    };
  }, [slug, staticListing]);

  if (!staticListing && loading) {
    return (
      <div className="min-h-screen flex items-center justify-center text-primary">
        <Loader2 className="h-6 w-6 animate-spin" />
      </div>
    );
  }

  const listing = staticListing ?? dbListing;
  if (!listing) return <NotFound />;

  const backTo =
    listing.kind === "machinery" && listing.brand
      ? `/machinery/${listing.category}/${listing.brand}`
      : listing.kind === "car" && listing.brand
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
    <div className="min-h-screen text-foreground overflow-x-hidden">
      <Seo
        title={seoO.title || `${listing.title} | ADNEX Oman`.slice(0, 60)}
        description={seoO.description || (listing.description || listing.title).slice(0, 155)}
        ogTitle={seoO.og_title}
        ogDescription={seoO.og_description}
        path={listingPath(listing)}
        image={seoO.image_url || listing.gallery[0]?.src}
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

      <section className="w-full max-w-7xl mx-auto px-4 sm:px-6 pt-24 pb-12 min-h-screen overflow-x-hidden">
        <div className="flex flex-wrap items-center justify-between gap-3 mb-8">
          <Link
            to={backTo}
            className="inline-flex items-center gap-2 px-4 py-2 border border-border text-sm font-display uppercase tracking-widest text-foreground hover:border-primary hover:text-primary transition-all rounded-sm"
          >
            <ArrowLeft className="h-4 w-4 rtl:rotate-180" /> {backLabel}
          </Link>
          <nav
            aria-label="Breadcrumb"
            className="flex flex-wrap items-center gap-2 text-[11px] font-display uppercase tracking-[0.25em] px-3 py-2 border border-border/60 rounded-sm bg-card/40"
          >
            <span className="text-muted-foreground">{listing.categoryName}</span>
            <ChevronRight className="h-3 w-3 text-primary/50 rtl:rotate-180" />
            <span aria-current="page" className="text-primary">
              {listing.brandName ?? listing.tagline}
            </span>
          </nav>
        </div>

        <div className="grid lg:grid-cols-2 gap-8 lg:gap-10 items-start">
          {listing.gallery.length > 0 && (
            <ShowcaseGallery images={listing.gallery} title={listing.title} />
          )}

          <div className="min-w-0">
            <p className="font-display text-xs uppercase tracking-[0.4em] text-primary mb-3">
              {listing.categoryName}
            </p>
            <h1 className="font-display text-3xl md:text-5xl uppercase tracking-wider mb-3 break-words">
              {listing.title}
            </h1>
            {listing.tagline && (
              <p className="font-display text-sm uppercase tracking-[0.25em] text-gradient-fire mb-6">
                {listing.tagline}
              </p>
            )}
            {listing.description && (
              <p className="text-muted-foreground leading-relaxed mb-8">{listing.description}</p>
            )}

            <div className="mb-8">
              <EnquireButton
                subject={listing.title}
                label={t("enquire.askPrice")}
                className="py-4 text-sm"
              />
            </div>

            {listing.specs.length > 0 && (
              <div className="border border-border bg-card/70 rounded-lg p-5 sm:p-6">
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
            )}
          </div>
        </div>

        {listing.features.length > 0 && (
          <div className="mt-10 border border-border bg-card/70 rounded-lg p-6 sm:p-8">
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
        )}
      </section>

      <Footer />
      <WhatsAppButton />
    </div>
  );
};

export default ShowcaseDetail;
