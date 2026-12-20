import { useRef, useCallback } from "react";
import { LocaleLink as Link } from "@/components/LocaleLink";
import { ArrowDown, ArrowRight } from "lucide-react";
import parallaxBg from "@/assets/parallax-machinery.jpg";
import { MACHINERY_CATEGORIES, type MachineryBrand } from "@/data/machinery";
import { useScrollParallax } from "@/hooks/useScrollParallax";
import { useLanguage } from "@/contexts/LanguageContext";
import { ResponsiveCover } from "@/components/ResponsiveCover";
import { trackCategoryClick } from "@/lib/categoryClicks";
import { EnquireButton } from "@/components/adnex/EnquireButton";

export const MachinerySection = () => {
  const { t } = useLanguage();
  const sectionRef = useRef<HTMLElement | null>(null);
  const overlayRef = useRef<HTMLDivElement | null>(null);
  const gridRef = useRef<HTMLDivElement | null>(null);
  const prefetchedRef = useRef<Set<string>>(new Set());

  const handleExplore = () => {
    gridRef.current?.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  const prefetchBrandImages = useCallback((brand: MachineryBrand) => {
    if (prefetchedRef.current.has(brand.id)) return;
    prefetchedRef.current.add(brand.id);
    brand.models.forEach((model) => {
      if (!model.img) return;
      const img = new Image();
      img.decoding = "async";
      (img as HTMLImageElement & { fetchPriority?: string }).fetchPriority = "low";
      img.src = model.img;
    });
  }, []);

  useScrollParallax(sectionRef, overlayRef, (progress, el) => {
    const isTablet = window.matchMedia(
      "(min-width: 769px) and (max-width: 1024px)",
    ).matches;
    const range = isTablet ? 14 : 32;
    const translateY = (progress - 0.5) * range;
    el.style.transform = `translate3d(0, ${translateY}px, 0) scale(1.08)`;
  });

  return (
    <section
      ref={sectionRef}
      id="machinery"
      className="surface-dark relative py-24 px-6 parallax-bg section-fade-top section-fade-bottom overflow-hidden text-foreground"
      style={{ backgroundImage: `url(${parallaxBg})` }}
    >
      <div
        ref={overlayRef}
        aria-hidden="true"
        className="pointer-events-none absolute -inset-y-10 inset-x-0 z-[1] will-change-transform parallax-overlay-dark"
        style={{ transform: "translate3d(0, 0, 0) scale(1.08)" }}
      />
      <div className="relative z-[2] max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <p className="font-display text-xs uppercase tracking-[0.4em] text-primary mb-4">
            {t("machinery.tag")}
          </p>
          <h2 className="font-display text-4xl md:text-6xl uppercase tracking-wider">
            {t("machinery.title")} <span className="text-gradient-fire">{t("machinery.titleAccent")}</span>
          </h2>
          <p className="text-muted-foreground mt-4 max-w-2xl mx-auto">
            {t("machinery.intro")}
          </p>
          <div className="mt-8 flex justify-center">
            <button
              type="button"
              onClick={handleExplore}
              className="group inline-flex items-center gap-2 bg-gradient-fire px-8 py-3.5 text-xs font-display uppercase tracking-[0.28em] text-primary-foreground shadow-fire transition-all hover:scale-[1.03]"
            >
              {t("machinery.explore")}
              <ArrowDown className="h-4 w-4 transition-transform group-hover:translate-y-0.5" />
            </button>
          </div>
        </div>
        <div ref={gridRef} className="flex flex-col gap-8 scroll-mt-24">
          {MACHINERY_CATEGORIES.map((cat, i) => (
            <article
              key={cat.id}
              className="group relative grid lg:grid-cols-2 overflow-hidden rounded-xl border border-border/70 bg-card/70 backdrop-blur-md transition-all duration-500 hover:border-primary glow-fire-hover"
            >
              <div
                className={`relative h-56 sm:h-72 lg:h-full lg:min-h-[22rem] overflow-hidden ${
                  i % 2 === 1 ? "lg:order-2" : ""
                }`}
              >
                <Link
                  to={`/machinery/${cat.id}`}
                  onClick={() => trackCategoryClick(cat.id, cat.name)}
                  aria-label={t(`machinery.cat.${cat.id}`, cat.name)}
                  className="block h-full w-full"
                >
                  <ResponsiveCover
                    categoryId={cat.id}
                    fallbackSrc={cat.image}
                    alt={t(`machinery.cat.${cat.id}`, cat.name)}
                    priority={i === 0}
                    className="machinery-thumb transition-transform duration-700 group-hover:scale-105"
                  />
                </Link>
                <div className="absolute inset-0 bg-gradient-to-t from-card/90 via-card/20 to-transparent lg:bg-gradient-to-r lg:from-transparent lg:via-card/10 lg:to-card/80" />
              </div>
              <div className="flex flex-col justify-center p-6 sm:p-10">
                <h3 className="font-display text-2xl sm:text-4xl uppercase tracking-wider text-gradient-fire">
                  <Link
                    to={`/machinery/${cat.id}`}
                    onClick={() => trackCategoryClick(cat.id, cat.name)}
                    className="hover:opacity-90 transition-opacity"
                  >
                    {t(`machinery.cat.${cat.id}`, cat.name)}
                  </Link>
                </h3>
                <p className="text-sm sm:text-base text-muted-foreground mt-4 leading-relaxed max-w-xl">
                  {t(`machinery.desc.${cat.id}`, cat.description)}
                </p>
                <p className="font-display text-[10px] uppercase tracking-[0.3em] text-primary mt-8 mb-3">
                  {t("machinery.selectBrand")}
                </p>
                <div className="flex flex-wrap gap-2">
                  {cat.brands.map((b) => (
                    <Link
                      key={b.id}
                      to={`/machinery/${cat.id}/${b.id}`}
                      onMouseEnter={() => prefetchBrandImages(b)}
                      onFocus={() => prefetchBrandImages(b)}
                      onTouchStart={() => prefetchBrandImages(b)}
                      className="cta-button-glow inline-flex items-center gap-1.5 text-[11px] font-display uppercase tracking-wider px-3.5 py-2 border border-primary/60 text-foreground hover:bg-gradient-fire hover:border-transparent hover:text-primary-foreground transition-all rounded-sm"
                    >
                      {b.name}
                      <ArrowRight className="h-3 w-3 rtl:rotate-180" />
                    </Link>
                  ))}
                </div>
                <div className="mt-6 max-w-xs">
                  <EnquireButton
                    subject={t(`machinery.cat.${cat.id}`, cat.name)}
                    variant="outline"
                  />
                </div>
              </div>
            </article>
          ))}
        </div>

      </div>
    </section>
  );
};
