import { PageNavigation, type PageCrumb } from "@/components/adnex/PageNavigation";
import { useRouteHistory } from "@/components/layout/RouteHistory";
import { getMachineryCategory } from "@/data/machinery";
import { BRANDS } from "@/data/brands";
import { useEffect, useState } from "react";
import { useLocation, useParams } from "react-router-dom";
import { Loader2 } from "lucide-react";
import { Header } from "@/components/adnex/Header";
import { Footer } from "@/components/adnex/Footer";
import { Seo } from "@/components/Seo";
import { useSeoOverrides } from "@/hooks/useSeoSettings";
import { WhatsAppButton } from "@/components/adnex/WhatsAppButton";
import { EnquireButton } from "@/components/adnex/EnquireButton";
import { ShowcaseGallery } from "@/components/adnex/ShowcaseGallery";
import { getShowcaseListing, type ShowcaseListing } from "@/data/showcase";
import { fetchProductBySlug, slugifyValue } from "@/lib/catalog";
import { resolveImageUrls } from "@/lib/productImages";
import { useLanguage } from "@/contexts/LanguageContext";
import NotFound from "./NotFound";

/** Tier 3 deep detail page for machinery, vehicles and spare parts. */
const ShowcaseDetail = () => {
  const { t } = useLanguage();
  const location = useLocation();
  const { previousUrl } = useRouteHistory();
  const { slug } = useParams<{ slug: string }>();
  const seoO = useSeoOverrides(slug ? `product:${slug}` : undefined);
  const staticListing = slug ? getShowcaseListing(slug) : undefined;

  const [dbListing, setDbListing] = useState<ShowcaseListing | null>(null);
  const [loading, setLoading] = useState(true);


  // Admin-created inventory renders through the same Tier-3 template.
  useEffect(() => {
    if (!slug) return;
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

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center text-primary">
        <Loader2 className="h-6 w-6 animate-spin" />
      </div>
    );
  }

  const listing = dbListing ?? staticListing;
  if (!listing) return <NotFound />;

  const crumbs: PageCrumb[] = [{ label: t("nav.home"), to: "/#home" }];
  const fromInventory = previousUrl?.split(/[?#]/)[0] === "/inventory";
  const category = listing.kind === "machinery" ? getMachineryCategory(listing.category) : undefined;
  const machineryBrand = category?.brands.find((brand) => brand.id === listing.brand);
  const carBrand = listing.kind === "car" && listing.brand ? BRANDS[listing.brand] : undefined;

  if (fromInventory) {
    crumbs.push({ label: "Inventory", to: previousUrl! });
  } else if (category) {
    crumbs.push(
      { label: t("brand.machinery"), to: "/#machinery" },
      { label: t(`machinery.cat.${category.id}`, category.name), to: `/machinery/${category.id}` },
    );
    if (machineryBrand) crumbs.push({ label: machineryBrand.name, to: `/machinery/${category.id}/${machineryBrand.id}` });
  } else if (carBrand) {
    crumbs.push({ label: t("nav.cars"), to: "/#cars" }, { label: carBrand.name, to: `/cars/${carBrand.id}` });
  } else if (listing.kind === "part") {
    crumbs.push({ label: t("nav.spareParts"), to: "/#spare-parts" });
  } else {
    crumbs.push({ label: "Inventory", to: "/inventory" });
  }
  const backTo = crumbs[crumbs.length - 1].to || "/inventory";
  crumbs.push({ label: listing.title });
  const url = `https://adnex.world${location.pathname}`;

  return (
    <div className="min-h-screen text-foreground overflow-x-hidden">
      <Seo
        title={seoO.title || `${listing.title} | ADNEX Oman`.slice(0, 60)}
        description={seoO.description || (listing.description || listing.title).slice(0, 155)}
        ogTitle={seoO.og_title}
        ogDescription={seoO.og_description}
        path={location.pathname}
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
              // Availability must be confirmed for the actual unit.
              priceCurrency: "OMR",
              url,
              seller: { "@type": "Organization", name: "ADNEX" },
            },
          },
          {
            "@context": "https://schema.org",
            "@type": "BreadcrumbList",
            itemListElement: crumbs.map((crumb, index) => ({
              "@type": "ListItem",
              position: index + 1,
              name: crumb.label,
              item: crumb.to ? `https://adnex.world${crumb.to}` : url,
            })),
          },
        ]}
      />

      <Header />

      <section className="w-full max-w-7xl mx-auto px-4 sm:px-6 pt-24 pb-12 min-h-screen overflow-x-hidden">
        <PageNavigation items={crumbs} fallbackTo={backTo} />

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
