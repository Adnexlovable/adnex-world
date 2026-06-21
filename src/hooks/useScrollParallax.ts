import { useEffect, useRef } from "react";

type ParallaxApply = (progress: number, el: HTMLElement) => void;

interface Options {
  /** Disable on mobile widths (default true) */
  disableOnMobile?: boolean;
  /** Width breakpoint for "mobile" (default 768px) */
  mobileBreakpoint?: number;
  /** Respect prefers-reduced-motion (default true) */
  respectReducedMotion?: boolean;
  /** IntersectionObserver root margin (default "200px 0px") */
  rootMargin?: string;
}

/**
 * Scroll-linked parallax using a single rAF loop per element, throttled so
 * we never run more than once per animation frame, gated by an
 * IntersectionObserver so off-screen sections cost nothing.
 *
 * `apply` receives a progress value in [0,1] describing how far the section
 * has travelled through the viewport (0 = entering bottom, 1 = leaving top)
 * and the target element. The callback is expected to mutate `transform`
 * (or other compositor-friendly properties) directly — never layout props.
 */
export const useScrollParallax = (
  sectionRef: React.RefObject<HTMLElement>,
  targetRef: React.RefObject<HTMLElement>,
  apply: ParallaxApply,
  options: Options = {},
) => {
  const applyRef = useRef(apply);
  applyRef.current = apply;

  useEffect(() => {
    const {
      disableOnMobile = true,
      mobileBreakpoint = 768,
      respectReducedMotion = true,
      rootMargin = "200px 0px",
    } = options;

    const section = sectionRef.current;
    const target = targetRef.current;
    if (!section || !target) return;

    const mobileMq = window.matchMedia(`(max-width: ${mobileBreakpoint}px)`);
    const reducedMq = window.matchMedia("(prefers-reduced-motion: reduce)");

    const isDisabled = () =>
      (disableOnMobile && mobileMq.matches) ||
      (respectReducedMotion && reducedMq.matches);

    if (isDisabled()) {
      applyRef.current(0.5, target);
      return;
    }

    let frame = 0;
    let ticking = false;
    let inView = false;

    const update = () => {
      ticking = false;
      frame = 0;
      const rect = section.getBoundingClientRect();
      const vh = window.innerHeight;
      const raw = (vh - rect.top) / (vh + rect.height);
      const progress = raw < 0 ? 0 : raw > 1 ? 1 : raw;
      applyRef.current(progress, target);
    };

    const schedule = () => {
      if (!inView || ticking) return;
      ticking = true;
      frame = window.requestAnimationFrame(update);
    };

    const io = new IntersectionObserver(
      (entries) => {
        inView = entries[0]?.isIntersecting ?? false;
        if (inView) schedule();
      },
      { rootMargin },
    );
    io.observe(section);

    window.addEventListener("scroll", schedule, { passive: true });
    window.addEventListener("resize", schedule, { passive: true });

    return () => {
      io.disconnect();
      window.removeEventListener("scroll", schedule);
      window.removeEventListener("resize", schedule);
      if (frame) cancelAnimationFrame(frame);
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [sectionRef, targetRef, options.disableOnMobile, options.mobileBreakpoint, options.respectReducedMotion, options.rootMargin]);
};