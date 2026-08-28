import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { ChevronRight, Loader2 } from "lucide-react";
import { StoredImage } from "@/components/admin/StoredImage";
import { sparePartListings, listingPath } from "@/data/showcase";
import { EnquireButton } from "./EnquireButton";
import {
  fetchCategoryProducts,
  SPARE_PARTS_CATEGORY,
  type CatalogProduct,
} from "@/lib/catalog";
import { useLanguage } from "@/contexts/LanguageContext";

/**
 * Machinery Spare Parts — live catalogue of engines, hydraulics and
 * components uploaded by the admin. Every card leads to a WhatsApp enquiry.
 */
export const SparePartsSection = () => {
  const { t } = useLanguage();
  const [products, setProducts] = useState<CatalogProduct[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let active = true;
    fetchCategoryProducts(SPARE_PARTS_CATEGORY.id)
      .then((rows) => {
        if (active) setProducts(rows);
      })
      .finally(() => {
        if (active) setLoading(false);
      });
    return () => {
      active = false;
    };
  }, []);

  const demo = sparePartListings();
  const showDemo = !loading && products.length === 0;

  return (
    <section id="spare-parts" className="section-seamless relative py-24 px-6 overflow-hidden">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-16">
          <p className="font-display text-xs uppercase tracking-[0.4em] text-primary mb-4">
            {t("spare.tag")}
          </p>
          <h2 className="font-display text-4xl md:text-6xl uppercase tracking-wider">
            {t("spare.title")} <span className="text-gradient-fire">{t("spare.titleAccent")}</span>
          </h2>
          <p className="text-muted-foreground mt-4 max-w-2xl mx-auto">
            {t("spare.intro")}
          </p>
        </div>

        {loading ? (
          <div className="flex justify-center py-16 text-primary">
            <Loader2 className="h-6 w-6 animate-spin" />
          </div>
        ) : showDemo ? (
          <div className="-mx-6 px-6 flex gap-6 overflow-x-auto snap-x snap-mandatory pb-4 scroll-smooth md:mx-0 md:px-0 md:grid md:grid-cols-3 md:overflow-visible">
            {demo.map((part) => (
              <article
                key={part.slug}
                className="group shrink-0 w-[80%] sm:w-[55%] md:w-auto snap-start overflow-hidden rounded-lg border border-border/70 bg-card/80 transition-all duration-500 hover:border-primary hover:-translate-y-2 glow-fire-hover"
              >
                <Link to={listingPath(part)} className="block relative h-52 overflow-hidden bg-secondary">
                  <img
                    src={part.gallery[0]?.src}
                    alt={part.title}
                    loading="lazy"
                    width={1280}
                    height={864}
                    className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-110"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-card via-transparent to-transparent" />
                </Link>
                <div className="p-6">
                  <h3 className="font-display text-xl uppercase tracking-wider mb-2">
                    <Link to={listingPath(part)} className="hover:text-primary transition-colors">
                      {part.title}
                    </Link>
                  </h3>
                  <p className="text-sm text-muted-foreground mb-4 line-clamp-2">
                    {part.description}
                  </p>
                  <div className="grid gap-3">
                    <Link
                      to={listingPath(part)}
                      className="w-full inline-flex items-center justify-center gap-2 px-4 py-3 rounded-sm bg-gradient-fire text-primary-foreground font-display text-xs uppercase tracking-[0.18em] hover:shadow-fire transition-all"
                    >
                      {t("listing.viewDetails")}
                      <ChevronRight className="h-4 w-4 rtl:rotate-180" />
                    </Link>
                    <EnquireButton
                      subject={`${t("spare.subject")}: ${part.title}`}
                      variant="outline"
                      label={t("enquire.askPrice")}
                    />
                  </div>
                </div>
              </article>
            ))}
          </div>
        ) : (
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {products.map((p) => {
              const image = p.cover_image ?? p.images[0] ?? null;
              const specs = Object.entries(p.specs).slice(0, 3);
              return (
                <article
                  key={p.id}
                  className="group overflow-hidden rounded-lg border border-border/70 bg-card/80 transition-all duration-500 hover:border-primary hover:-translate-y-2 glow-fire-hover"
                >
                  <div className="relative h-52 overflow-hidden bg-secondary">
                    {image && (
                      <StoredImage
                        value={image}
                        alt={p.title}
                        className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-110"
                      />
                    )}
                    <div className="absolute inset-0 bg-gradient-to-t from-card via-transparent to-transparent" />
                  </div>
                  <div className="p-6">
                    <h3 className="font-display text-xl uppercase tracking-wider mb-2">
                      {p.title}
                    </h3>
                    {p.description && (
                      <p className="text-sm text-muted-foreground mb-4 line-clamp-2">
                        {p.description}
                      </p>
                    )}
                    {specs.length > 0 && (
                      <ul className="grid gap-1.5 mb-4 border-t border-border pt-3">
                        {specs.map(([label, value]) => (
                          <li key={label} className="flex justify-between text-xs">
                            <span className="text-muted-foreground uppercase tracking-wider">
                              {label}
                            </span>
                            <span className="text-primary font-display tracking-wider">
                              {value}
                            </span>
                          </li>
                        ))}
                      </ul>
                    )}
                    <EnquireButton subject={`${t("spare.subject")}: ${p.title}`} />
                  </div>
                </article>
              );
            })}
          </div>
        )}
      </div>
    </section>
  );
};

export default SparePartsSection;
