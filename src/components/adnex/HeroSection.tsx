import { ChevronDown } from "lucide-react";
import { Helmet } from "react-helmet-async";
import { motion, useReducedMotion } from "framer-motion";
import { useRef } from "react";
import { LocaleLink as Link } from "@/components/LocaleLink";
import { useLanguage } from "@/contexts/LanguageContext";
import { useScrollParallax } from "@/hooks/useScrollParallax";

const HERO_SRCSET = {
  avif: "/hero/hero-640.avif 640w, /hero/hero-960.avif 960w, /hero/hero-1280.avif 1280w",
  webp: "/hero/hero-640.webp 640w, /hero/hero-960.webp 960w, /hero/hero-1280.webp 1280w",
  jpg: "/hero/hero-640.jpg 640w, /hero/hero-960.jpg 960w, /hero/hero-1280.jpg 1280w",
};

export const HeroSection = () => {
  const { t } = useLanguage();
  const sectionRef = useRef<HTMLElement | null>(null);
  const bgRef = useRef<HTMLDivElement | null>(null);
  const overlayRef = useRef<HTMLDivElement | null>(null);
  const glowRef = useRef<HTMLDivElement | null>(null);
  const prefersReducedMotion = useReducedMotion();

  // Single rAF-throttled, IO-gated scroll listener drives all three hero
  // layers (background translate, overlay opacity, glow opacity curve).
  // Writes go straight to compositor-only props (transform/opacity), so we
  // never trigger layout or paint while scrolling.
  useScrollParallax(sectionRef, bgRef, (progress, bg) => {
    // Translate background up to 14% of its own height.
    const translateY = progress * 14;
    bg.style.transform = `translate3d(0, ${translateY}%, 0)`;

    const overlay = overlayRef.current;
    if (overlay) {
      const opacity = 0.22 + (0.42 - 0.22) * progress;
      overlay.style.opacity = String(opacity);
    }

    const glow = glowRef.current;
    if (glow) {
      // 4-stop curve: [0, .35, .7, 1] -> [.95, 1, .95, .8]
      let g: number;
      if (progress < 0.35) g = 0.95 + (1 - 0.95) * (progress / 0.35);
      else if (progress < 0.7) g = 1 + (0.95 - 1) * ((progress - 0.35) / 0.35);
      else g = 0.95 + (0.8 - 0.95) * ((progress - 0.7) / 0.3);
      glow.style.opacity = String(g);
    }
  });

  return (
    <section
      id="home"
      ref={sectionRef}
      className="relative flex min-h-[100svh] items-center justify-center overflow-hidden"
    >
      <div
        ref={bgRef}
        className="absolute -inset-y-[12%] inset-x-0 z-0 will-change-transform"
        style={{ transform: "translate3d(0, 0, 0)" }}
      >
        <Helmet>
          <link
            rel="preload"
            as="image"
            href="/hero/hero-640.avif"
            imageSrcSet={HERO_SRCSET.avif}
            imageSizes="100vw"
            type="image/avif"
            fetchPriority="high"
          />
        </Helmet>
        <picture>
          <source type="image/avif" srcSet={HERO_SRCSET.avif} sizes="100vw" />
          <source type="image/webp" srcSet={HERO_SRCSET.webp} sizes="100vw" />
          <img
            src="/hero/hero-1280.jpg"
            srcSet={HERO_SRCSET.jpg}
            sizes="100vw"
            alt={t("hero.imageAlt")}
            width={1280}
            height={720}
            className="h-full w-full object-cover object-center opacity-90"
            loading="eager"
            fetchPriority="high"
            decoding="async"
          />
        </picture>
      </div>

      <div
        ref={overlayRef}
        className="absolute inset-0 z-10 bg-background will-change-[opacity] [transform:translateZ(0)] [backface-visibility:hidden]"
        style={{ opacity: prefersReducedMotion ? 0.34 : 0.22 }}
      />

      {/* Sunset sky ambient glows */}
      <div
        ref={glowRef}
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-10 will-change-[opacity] [transform:translateZ(0)] [backface-visibility:hidden] [contain:paint]"
        style={{
          opacity: prefersReducedMotion ? 1 : 0.95,
          backgroundImage: [
            "radial-gradient(ellipse at center, transparent 35%, hsl(var(--background)/0.40) 95%)",
            "radial-gradient(circle at 92% 90%, hsl(16 100% 62% / 0.62), transparent 50%)",
            "radial-gradient(circle at 8% 95%, hsl(350 90% 55% / 0.58), transparent 50%)",
            "radial-gradient(circle at 50% 115%, hsl(22 100% 64% / 0.78), transparent 62%)",
            "radial-gradient(circle at 50% 0%, hsl(18 95% 58% / 0.22), transparent 55%)",
          ].join(", "),
        }}
      />

      {/* Floating sunset sparks */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 z-10 overflow-hidden">
        {[
          { top: "18%", left: "12%", size: 4, delay: 0, color: "hsl(18 100% 64%)" },
          { top: "62%", left: "8%", size: 5, delay: 1.4, color: "hsl(350 92% 58%)" },
          { top: "82%", left: "28%", size: 3, delay: 0.7, color: "hsl(24 100% 66%)" },
          { top: "14%", left: "78%", size: 4, delay: 2.1, color: "hsl(20 100% 65%)" },
          { top: "70%", left: "84%", size: 5, delay: 0.4, color: "hsl(352 88% 60%)" },
          { top: "38%", left: "60%", size: 3, delay: 1.8, color: "hsl(30 100% 70%)" },
          { top: "88%", left: "55%", size: 6, delay: 1.1, color: "hsl(14 100% 56%)" },
          { top: "8%", left: "48%", size: 3, delay: 2.4, color: "hsl(22 100% 72%)" },
          { top: "48%", left: "92%", size: 4, delay: 0.9, color: "hsl(16 100% 62%)" },
          { top: "30%", left: "32%", size: 3, delay: 1.6, color: "hsl(28 100% 66%)" },
        ].map((s, i) => (
          <motion.span
            key={i}
            initial={prefersReducedMotion ? false : { opacity: 0.2, y: 0 }}
            animate={prefersReducedMotion ? undefined : { opacity: [0.2, 0.9, 0.2], y: [0, -22, 0] }}
            transition={prefersReducedMotion ? undefined : { duration: 3.4, repeat: Infinity, delay: s.delay, ease: "easeInOut" }}
            className="absolute rounded-full"
            style={{
              top: s.top,
              left: s.left,
              width: s.size,
              height: s.size,
              background: s.color,
              boxShadow: `0 0 ${s.size * 3}px ${s.color}`,
              filter: "blur(0.4px)",
            }}
          />
        ))}
      </div>

      <div className="relative z-20 mx-auto flex w-full max-w-5xl flex-col items-center px-5 pb-16 pt-28 text-center sm:px-6 sm:pb-20 sm:pt-36">
        <motion.p
          initial={prefersReducedMotion ? false : { opacity: 0, y: 18 }}
          animate={prefersReducedMotion ? undefined : { opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
          className="font-display text-[0.65rem] uppercase tracking-[0.4em] text-primary sm:text-xs sm:tracking-[0.5em] md:text-sm"
        >
          {t("hero.tag")}
        </motion.p>

        <p
          aria-hidden="true"
          className="hero-title mt-5 font-display text-[3.25rem] leading-none tracking-[0.1em] text-gradient-fire xs:text-6xl sm:mt-6 sm:text-7xl md:text-8xl lg:text-[9rem]"
        >
          ADNEX
        </p>
        <motion.h1
          initial={prefersReducedMotion ? false : { opacity: 0, y: 24 }}
          animate={prefersReducedMotion ? undefined : { opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.1 }}
          className="mt-4 max-w-4xl text-balance font-display text-xl uppercase leading-tight tracking-[0.12em] text-foreground sm:text-2xl md:text-4xl"
        >
          {t("hero.h1")}
        </motion.h1>

        <motion.p
          initial={prefersReducedMotion ? false : { opacity: 0, y: 16 }}
          animate={prefersReducedMotion ? undefined : { opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="mt-6 max-w-3xl font-display text-[0.7rem] uppercase tracking-[0.28em] text-foreground/90 sm:mt-8 sm:text-sm sm:tracking-[0.38em] md:text-lg"
        >
          {t("hero.subtitle")}
        </motion.p>

        <motion.div
          initial={prefersReducedMotion ? false : { opacity: 0, y: 20 }}
          animate={prefersReducedMotion ? undefined : { opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.35 }}
          className="mt-10 flex w-full flex-col justify-center gap-3 sm:mt-12 sm:w-auto sm:flex-row sm:gap-4"
        >
          <Link
            to="/#contact"
            className="bg-gradient-fire px-6 py-3.5 text-xs font-display uppercase tracking-[0.2em] text-primary-foreground shadow-fire transition-all hover:shadow-fire sm:px-8 sm:py-4 sm:text-sm sm:tracking-[0.24em] sm:min-w-60"
          >
            {t("hero.cta1")}
          </Link>
          <Link
            to="/#machinery"
            className="border-2 border-foreground/35 bg-background/10 px-6 py-3.5 text-xs font-display uppercase tracking-[0.2em] text-foreground backdrop-blur-sm transition-all hover:border-primary hover:text-primary sm:px-8 sm:py-4 sm:text-sm sm:tracking-[0.24em] sm:min-w-60"
          >
            {t("hero.cta2")}
          </Link>
        </motion.div>
      </div>

      <motion.div
        initial={prefersReducedMotion ? false : { opacity: 0 }}
        animate={prefersReducedMotion ? undefined : { opacity: 1, y: [0, 8, 0] }}
        transition={prefersReducedMotion ? undefined : { opacity: { duration: 0.8, delay: 0.5 }, y: { repeat: Infinity, duration: 1.8 } }}
        className="absolute bottom-5 left-1/2 z-20 -translate-x-1/2 text-primary sm:bottom-8"
      >
        <Link to="/#about" aria-label={t("hero.scroll")}><ChevronDown className="h-7 w-7 sm:h-8 sm:w-8" /></Link>
      </motion.div>
    </section>
  );
};