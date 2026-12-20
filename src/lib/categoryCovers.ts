/**
 * Responsive cover art for the homepage machinery categories.
 *
 * Each source photo is pre-encoded at 480 / 800 / 1280 px in AVIF, WebP and
 * JPEG (see `src/assets/covers`). The URLs are resolved at build time through
 * Vite's glob import so the hashed asset names stay correct in production.
 */

const files = import.meta.glob("../assets/covers/*.{avif,webp,jpg}", {
  eager: true,
  query: "?url",
  import: "default",
}) as Record<string, string>;

export const COVER_WIDTHS = [480, 800, 1280] as const;

/** Category id -> base filename of its cover photo. */
export const CATEGORY_COVER_BASE: Record<string, string> = {
  "backhoe-loader": "machinery-backhoe",
  "wheel-loader": "machinery-wheel-loader",
  excavator: "machinery-excavator",
  "dump-trucks": "machinery-dumptruck",
  "mobile-crane": "machinery-mobile-crane",
  "piling-machine": "machinery-piling",
  telehandler: "machinery-backhoe",
  bulldozer: "machinery-excavator",
  forklift: "machinery-wheel-loader",
};

const url = (base: string, width: number, ext: string) =>
  files[`../assets/covers/${base}-${width}.${ext}`];

const srcSet = (base: string, ext: string) =>
  COVER_WIDTHS.map((w) => (url(base, w, ext) ? `${url(base, w, ext)} ${w}w` : null))
    .filter(Boolean)
    .join(", ");

export interface CoverSources {
  avif: string;
  webp: string;
  jpeg: string;
  src: string;
  preload: string;
}

/** Returns the `<picture>` sources for a category, or null when unmapped. */
export const getCategoryCover = (categoryId: string): CoverSources | null => {
  const base = CATEGORY_COVER_BASE[categoryId];
  if (!base || !url(base, 1280, "jpg")) return null;
  return {
    avif: srcSet(base, "avif"),
    webp: srcSet(base, "webp"),
    jpeg: srcSet(base, "jpg"),
    src: url(base, 800, "jpg"),
    preload: url(base, 480, "avif") || url(base, 480, "webp") || url(base, 800, "jpg"),
  };
};
