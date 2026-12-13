import { useEffect } from "react";
import { Helmet } from "react-helmet-async";
import { useLanguage } from "@/contexts/LanguageContext";
import { absoluteUrl, isPrivatePath, localizePath, SITE_URL, stripLocale } from "@/lib/site";

const STATIC_DUPLICATE_SELECTORS = [
  'meta[name="description"]',
  'meta[property="og:title"]',
  'meta[property="og:description"]',
  'meta[property="og:url"]',
  'meta[name="twitter:title"]',
  'meta[name="twitter:description"]',
  'link[rel="canonical"]',
];

const DEFAULT_IMAGE = `${SITE_URL}/og-image.jpg`;

interface SeoProps {
  title: string;
  description: string;
  path: string;
  image?: string;
  ogTitle?: string;
  ogDescription?: string;
  noindex?: boolean;
  jsonLd?: Record<string, unknown> | Record<string, unknown>[];
}

export const Seo = ({ title, description, path, image, ogTitle, ogDescription, noindex, jsonLd }: SeoProps) => {
  const { lang } = useLanguage();
  const bare = stripLocale(path);
  const privatePage = noindex || isPrivatePath(bare);
  const canonicalPath = localizePath(bare, lang);
  const url = absoluteUrl(canonicalPath);
  const enUrl = absoluteUrl(localizePath(bare, "en"));
  const arUrl = absoluteUrl(localizePath(bare, "ar"));
  const shareTitle = ogTitle || title;
  const shareDescription = ogDescription || description;
  const imageUrl = !image
    ? DEFAULT_IMAGE
    : image.startsWith("http")
      ? image
      : absoluteUrl(image.startsWith("/") ? image : `/${image}`);

  useEffect(() => {
    for (const selector of STATIC_DUPLICATE_SELECTORS) {
      document.querySelectorAll(`head ${selector}:not([data-rh])`).forEach((el) => el.remove());
    }
  }, []);

  return (
    <Helmet>
      <html lang={lang} dir={lang === "ar" ? "rtl" : "ltr"} />
      <title>{title}</title>
      <meta name="description" content={description} />
      {privatePage ? (
        <meta name="robots" content="noindex, nofollow" />
      ) : (
        <link rel="canonical" href={url} />
      )}
      {!privatePage && <link rel="alternate" hrefLang="en" href={enUrl} />}
      {!privatePage && <link rel="alternate" hrefLang="ar" href={arUrl} />}
      {!privatePage && <link rel="alternate" hrefLang="x-default" href={enUrl} />}

      <meta property="og:site_name" content="ADNEX" />
      <meta property="og:locale" content={lang === "ar" ? "ar_OM" : "en_OM"} />
      <meta property="og:locale:alternate" content={lang === "ar" ? "en_OM" : "ar_OM"} />
      <meta property="og:title" content={shareTitle} />
      <meta property="og:description" content={shareDescription} />
      <meta property="og:url" content={url} />
      <meta property="og:type" content="website" />
      <meta property="og:image" content={imageUrl} />
      <meta property="og:image:alt" content={shareTitle} />

      <meta name="twitter:card" content="summary_large_image" />
      <meta name="twitter:title" content={shareTitle} />
      <meta name="twitter:description" content={shareDescription} />
      <meta name="twitter:image" content={imageUrl} />

      {jsonLd && <script type="application/ld+json">{JSON.stringify(jsonLd)}</script>}
    </Helmet>
  );
};

export default Seo;
