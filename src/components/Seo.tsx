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
  'meta[name="twitter:title"]',
  'meta[name="twitter:description"]',
];


const SITE_URL = "https://adnex.world";

interface SeoProps {
  /** Page title — keep under 60 characters. */
  title: string;
  /** Meta description — aim for 50–160 characters. */
  description: string;
  /** Route path, e.g. "/machinery/case-cx210b". Used for canonical + og:url. */
  path: string;
  /** Set for pages that should not be indexed (404, admin, auth). */
  noindex?: boolean;
  /** Optional JSON-LD structured data for this page. */
  jsonLd?: Record<string, unknown>;
}

/**
 * Per-route head metadata. Renders a unique <title>, description,
 * self-referencing canonical and matching Open Graph / Twitter tags.
 */
export const Seo = ({ title, description, path, noindex, jsonLd }: SeoProps) => {
  const url = `${SITE_URL}${path}`;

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

      <meta property="og:title" content={title} />
      <meta property="og:description" content={description} />
      <meta property="og:url" content={url} />
      <meta property="og:type" content="website" />

      <meta name="twitter:title" content={title} />
      <meta name="twitter:description" content={description} />

      {jsonLd && (
        <script type="application/ld+json">{JSON.stringify(jsonLd)}</script>
      )}
    </Helmet>
  );
};

export default Seo;
