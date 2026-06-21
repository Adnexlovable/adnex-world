import { useEffect } from "react";

export const PARALLAX_STORAGE_KEY = "adnex:parallax-enabled";
export const PARALLAX_CHANGE_EVENT = "adnex:parallax-change";

export const getParallaxEnabled = (): boolean => {
  if (typeof window === "undefined") return true;
  const stored = window.localStorage.getItem(PARALLAX_STORAGE_KEY);
  if (stored === null) {
    // Default: respect reduced-motion preference, otherwise enabled.
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    return !reduced;
  }
  return stored === "1";
};

export const setParallaxEnabled = (enabled: boolean) => {
  window.localStorage.setItem(PARALLAX_STORAGE_KEY, enabled ? "1" : "0");
  window.dispatchEvent(
    new CustomEvent(PARALLAX_CHANGE_EVENT, { detail: { enabled } })
  );
};

/**
 * Lightweight mobile parallax: animates background-position-y on elements
 * matching the given selectors as the user scrolls. iOS Safari ignores
 * `background-attachment: fixed`, so we fake parallax via JS on mobile only.
 *
 * Respects the user's saved preference (localStorage) and
 * `prefers-reduced-motion`. When disabled, restores backgrounds to their
 * default centered position so scrolling stays smooth.
 */
export const useMobileParallax = (
  selectors: string[] = [".parallax-fixed", ".parallax-bg", ".parallax-section"],
  speed = 0.25
) => {
  useEffect(() => {
    // Mobile parallax has been disabled for smoother scrolling and battery life.
    // Backgrounds remain static (CSS handles `background-attachment: scroll` on mobile).
    // The toggle/preference is preserved for the ParallaxToggle UI but is a no-op here.
    void selectors;
    void speed;
    return;
  }, [selectors.join(","), speed]);
};