import { useRef, useState, useCallback } from "react";
import { ArrowDown, ArrowRight } from "lucide-react";
import parallaxBg from "@/assets/parallax-machinery.jpg";
import {
  MACHINERY_CATEGORIES,
  type MachineryBrand,
  type MachineryCategory,
} from "@/data/machinery";
import { MachineryBrandModal } from "./MachineryBrandModal";
import { useScrollParallax } from "@/hooks/useScrollParallax";

export const MachinerySection = () => {
  const sectionRef = useRef<HTMLElement | null>(null);
  const overlayRef = useRef<HTMLDivElement | null>(null);
  const gridRef = useRef<HTMLDivElement | null>(null);
  const prefetchedRef = useRef<Set<string>>(new Set());
  const [activeBrand, setActiveBrand] = useState<{
    category: MachineryCategory;
    brand: MachineryBrand;
  } | null>(null);

  const handleExplore = () => {
    gridRef.current?.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  const prefetchBrandImages = useCallback((brand: MachineryBrand) => {
    if (prefetchedRef.current.has(brand.id)) return;
    prefetchedRef.current.add(brand.id);
    brand.models.forEach((model) => {
      if (!model.img) return;
      const img = new Image();
      // Hint the browser this is a low-priority warm-up.
      img.decoding = "async";
      // `fetchPriority` is supported in modern browsers; safe to set as any.
      (img as HTMLImageElement & { fetchPriority?: string }).fetchPriority = "low";
      img.src = model.img;
    });
  }, []);

  // Scroll-linked parallax — rAF-throttled, IntersectionObserver-gated.
  // Range narrows on tablet so scrolling stays buttery on weaker GPUs.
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
      className="relative py-24 px-6 parallax-bg border-y border-primary/30 overflow-hidden"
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
            Heavy Equipment
          </p>
          <h2 className="font-display text-4xl md:text-6xl uppercase tracking-wider">
            Machinery <span className="text-gradient-fire">Section</span>
          </h2>
          <p className="text-muted-foreground mt-4 max-w-2xl mx-auto">
            Eight categories. Top global brands. Pick a brand to view models, specs and pricing.
          </p>
          <div className="mt-8 flex justify-center">
            <button
              type="button"
              onClick={handleExplore}
              className="group inline-flex items-center gap-2 bg-gradient-fire px-8 py-3.5 text-xs font-display uppercase tracking-[0.28em] text-primary-foreground shadow-fire transition-all hover:scale-[1.03]"
            >
              Explore Equipment
              <ArrowDown className="h-4 w-4 transition-transform group-hover:translate-y-0.5" />
            </button>
          </div>
        </div>
        <div ref={gridRef} className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6 scroll-mt-24">
          {MACHINERY_CATEGORIES.map((cat) => (
            <article
              key={cat.id}
              className="group relative flex flex-col overflow-hidden border border-border bg-card/70 backdrop-blur-md transition-all duration-500 hover:border-primary hover:-translate-y-2 glow-fire-hover"
            >
              <div className="relative h-44 overflow-hidden">
                <img
                  src={cat.image}
                  alt={cat.name}
                  loading="lazy"
                  width={1280}
                  height={832}
                  className="machinery-thumb h-full w-full object-cover transition-transform duration-700 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-card/90 via-card/10 to-transparent" />
                <div className="absolute bottom-3 left-5 right-5">
                  <h3 className="font-display text-xl uppercase tracking-wider text-gradient-fire">
                    {cat.name}
                  </h3>
                </div>
              </div>
              <div className="flex flex-1 flex-col p-5">
                <p className="text-xs text-muted-foreground mb-4 leading-relaxed">
                  {cat.description}
                </p>
                <p className="font-display text-[10px] uppercase tracking-[0.3em] text-primary mb-3">
                  Tap Brand → View Models
                </p>
                <div className="flex flex-wrap gap-2 mt-auto">
                  {cat.brands.map((b) => (
                    <button
                      key={b.id}
                      type="button"
                      onClick={() => {
                        prefetchBrandImages(b);
                        setActiveBrand({ category: cat, brand: b });
                      }}
                      onMouseEnter={() => prefetchBrandImages(b)}
                      onFocus={() => prefetchBrandImages(b)}
                      onTouchStart={() => prefetchBrandImages(b)}
                      className="cta-button-glow inline-flex items-center gap-1.5 text-[11px] font-display uppercase tracking-wider px-3 py-1.5 border border-primary/60 text-foreground hover:bg-gradient-fire hover:border-transparent hover:text-primary-foreground transition-all rounded-sm"
                    >
                      {b.name}
                      <ArrowRight className="h-3 w-3" />
                    </button>
                  ))}
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
      <MachineryBrandModal
        open={activeBrand !== null}
        onOpenChange={(open) => {
          if (!open) setActiveBrand(null);
        }}
        category={activeBrand?.category ?? null}
        brand={activeBrand?.brand ?? null}
      />
    </section>
  );
};