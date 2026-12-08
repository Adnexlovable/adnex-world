import { useEffect } from "react";
import { Helmet } from "react-helmet-async";

/**
 * Tags that also exist statically in index.html (as a fallback for crawlers
 * that don't run JS). Once this component mounts, the static copies are
 * removed so each route exposes exactly one description / og / twitter tag.
 */
const STATIC_DUPLICATE_SELECTORS = [
  'meta[name="description"]',
  'meta[property="og:title"]',
  'meta[property="og:description"]',
  'meta[property="og:url"]',
  'meta[name="twitter:title"]',
  'meta[name="twitter:description"]',
];

const SITE_URL = "https://adnex.world";
const DEFAULT_IMAGE = `${SITE_URL}/og-image.jpg`;

interface SeoProps {
  /** Page title — keep under 60 characters. */
  title: string;
  /** Meta description — aim for 50–160 characters. */
  description: string;
  /** Route path, e.g. "/machinery/case-cx210b". Used for canonical + og:url. */
  path: string;
  /** Absolute or root-relative social preview image for this page. */
  image?: string;
  /** Optional social-share headline (defaults to `title`). */
  ogTitle?: string;
  /** Optional social-share text (defaults to `description`). */
  ogDescription?: string;

  /** Set for pages that should not be indexed (404, admin, auth). */
  noindex?: boolean;
  /** Optional JSON-LD structured data for this page (object or array). */
  jsonLd?: Record<string, unknown> | Record<string, unknown>[];
}

/**
 * Per-route head metadata. Renders a unique <title>, description,
 * self-referencing canonical and matching Open Graph / Twitter tags.
 */
export const Seo = ({ title, description, path, image, ogTitle, ogDescription, noindex, jsonLd }: SeoProps) => {
  const url = `${SITE_URL}${path}`;
  const shareTitle = ogTitle || title;
  const shareDescription = ogDescription || description;

  const imageUrl = !image
    ? DEFAULT_IMAGE
    : image.startsWith("http")
      ? image
      : `${SITE_URL}${image.startsWith("/") ? "" : "/"}${image}`;

  useEffect(() => {
    for (const selector of STATIC_DUPLICATE_SELECTORS) {
      document
        .querySelectorAll(`head ${selector}:not([data-rh])`)
        .forEach((el) => el.remove());
    }
  }, []);

  return (
    <Helmet>
      <title>{title}</title>
      <meta name="description" content={description} />
      <link rel="canonical" href={url} />
      {noindex && <meta name="robots" content="noindex, nofollow" />}

      <meta property="og:site_name" content="ADNEX World — ADNEX Solution" />
      <meta property="og:title" content={shareTitle} />
      <meta property="og:description" content={shareDescription} />
      <meta property="og:url" content={url} />
      <meta property="og:type" content="website" />
      <meta property="og:image" content={imageUrl} />

      <meta name="twitter:card" content="summary_large_image" />
      <meta name="twitter:title" content={shareTitle} />
      <meta name="twitter:description" content={shareDescription} />
      <meta name="twitter:image" content={imageUrl} />


      {jsonLd && (
        <script type="application/ld+json">{JSON.stringify(jsonLd)}</script>
      )}
    </Helmet>
  );
};

export default Seo;
