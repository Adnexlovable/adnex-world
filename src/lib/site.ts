import { COMPANY, CONTACT, SOCIAL_URLS } from "@/lib/contact";
import { ECOSYSTEM_URLS } from "@/lib/corporate";

/** Canonical origin. Apex adnex.world 308-redirects here. */
export const SITE_URL = "https://www.adnex.world";

export const HOME_TITLE = "Heavy Machinery, Spare Parts and 4x4 for Sale in Muscat | ADNEX";
export const HOME_DESCRIPTION =
  "Buy heavy machinery, construction equipment, JCB spare parts and 4x4 vehicles in Muscat, Oman and the GCC. ADNEX — Adnan Trading Services LLC, Ghala Industrial Area. WhatsApp +968 9867 5132.";

export const DEFAULT_OG_IMAGE = `${SITE_URL}/og-image.jpg`;

export const MAPS_URL =
  "https://www.google.com/maps/search/?api=1&query=Ghala+Industrial+Area%2C+Muscat%2C+Oman";

/**
 * Centroid of Ghala Industrial Area (OpenStreetMap way 289011558).
 * The site does not publish a street number or plot.
 */
export const GEO = { latitude: 23.57275, longitude: 58.35779 };

export const FOUNDER = {
  name: "Adnan Thottathil",
  jobTitle: "Founder & Managing Director",
} as const;

/** Official ADNEX properties for JSON-LD sameAs only. */
export const SAME_AS = [...new Set([...SOCIAL_URLS, ...ECOSYSTEM_URLS])];

export type Lang = "en" | "ar";

export function stripLocale(pathname: string): string {
  const path = (pathname.split("?")[0].split("#")[0] || "/").replace(/\/+$/, "") || "/";
  if (path === "/ar") return "/";
  if (path.startsWith("/ar/")) return path.slice(3) || "/";
  return path;
}

export function languageFromPath(pathname: string): Lang {
  const path = pathname.split("?")[0].split("#")[0] || "/";
  return path === "/ar" || path.startsWith("/ar/") ? "ar" : "en";
}

export function isPrivatePath(pathname: string): boolean {
  const bare = stripLocale(pathname);
  return (
    bare === "/auth" ||
    bare.startsWith("/auth/") ||
    bare === "/admin" ||
    bare.startsWith("/admin/") ||
    bare === "/reset-password" ||
    bare.startsWith("/reset-password/") ||
    bare === "/investor" ||
    bare.startsWith("/investor/") ||
    bare.startsWith("/.lovable") ||
    bare === "/admin-preview" ||
    bare.startsWith("/admin-preview/") ||
    bare === "/shell.html"
  );
}

export function localizePath(pathname: string, lang: Lang): string {
  const bare = stripLocale(pathname);
  if (isPrivatePath(bare)) return bare || "/";
  if (lang === "ar") return bare === "/" ? "/ar" : `/ar${bare}`;
  return bare || "/";
}

/** Localize an in-app href, keeping query and hash. */
export function localizeHref(href: string, lang: Lang): string {
  if (!href.startsWith("/") || href.startsWith("//")) return href;
  const hashAt = href.indexOf("#");
  const beforeHash = hashAt === -1 ? href : href.slice(0, hashAt);
  const hash = hashAt === -1 ? "" : href.slice(hashAt);
  const queryAt = beforeHash.indexOf("?");
  const path = queryAt === -1 ? beforeHash : beforeHash.slice(0, queryAt);
  const query = queryAt === -1 ? "" : beforeHash.slice(queryAt);
  return `${localizePath(path || "/", lang)}${query}${hash}`;
}

export function absoluteUrl(path: string): string {
  if (/^https?:\/\//i.test(path)) return path;
  const normalized = path.startsWith("/") ? path : `/${path}`;
  return `${SITE_URL}${normalized}`;
}

export function forSaleTitle(name: string): string {
  const full = `${name} for Sale in Muscat, Oman | ADNEX`;
  if (full.length <= 65) return full;
  const shorter = `${name} for Sale in Muscat | ADNEX`;
  return shorter.length <= 65 ? shorter : `${name} | ADNEX`.slice(0, 60);
}

export function forSaleTitleAr(name: string): string {
  const full = `${name} للبيع في مسقط، عُمان | أدنكس`;
  return full.length <= 70 ? full : `${name} | أدنكس`;
}

export function localizedForSaleTitle(name: string, lang: Lang): string {
  return lang === "ar" ? forSaleTitleAr(name) : forSaleTitle(name);
}

/** Known investor-pitch strings replaced by the buyer-focused defaults. */
export function isStaleSeoCopy(value: string | null | undefined): boolean {
  if (!value) return false;
  return (
    value.includes("Vision 2040 Machinery Investment") ||
    value.includes("Deploy capital into asset-backed") ||
    value.includes("US 4x4 Sourcing")
  );
}

const AREA_SERVED = [
  { "@type": "City", name: "Muscat" },
  { "@type": "Country", name: "Oman" },
  { "@type": "Place", name: "GCC" },
  { "@type": "Country", name: "United Arab Emirates" },
  { "@type": "Country", name: "Saudi Arabia" },
  { "@type": "Country", name: "Qatar" },
  { "@type": "Country", name: "Kuwait" },
  { "@type": "Country", name: "Bahrain" },
];

export const BUSINESS_JSON_LD = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": ["LocalBusiness", "Organization"],
      "@id": `${SITE_URL}/#business`,
      name: "ADNEX",
      legalName: COMPANY.legalName,
      url: SITE_URL,
      image: DEFAULT_OG_IMAGE,
      logo: `${SITE_URL}/icon-512.png`,
      telephone: "+96898675132",
      email: CONTACT.email,
      foundingDate: "2014",
      founder: { "@id": `${SITE_URL}/#founder` },
      priceRange: "$$$",
      currenciesAccepted: "OMR",
      address: {
        "@type": "PostalAddress",
        streetAddress: "Ghala Industrial Area",
        addressLocality: "Muscat",
        addressRegion: "Muscat",
        addressCountry: "OM",
      },
      geo: {
        "@type": "GeoCoordinates",
        latitude: GEO.latitude,
        longitude: GEO.longitude,
      },
      hasMap: MAPS_URL,
      openingHoursSpecification: [
        {
          "@type": "OpeningHoursSpecification",
          dayOfWeek: ["Saturday", "Sunday", "Monday", "Tuesday", "Wednesday", "Thursday"],
          opens: "08:00",
          closes: "19:00",
        },
      ],
      areaServed: AREA_SERVED,
      knowsAbout: [
        "Heavy machinery",
        "Construction equipment",
        "JCB",
        "Used JCB",
        "Backhoe loaders",
        "Excavators",
        "Wheel loaders",
        "Bulldozers",
        "Mobile cranes",
        "Forklifts",
        "Dump trucks",
        "Heavy machinery spare parts",
        "4x4 vehicles",
      ],
      sameAs: SAME_AS,
      description:
        "Heavy machinery, construction equipment, JCB spare parts and 4x4 vehicles for sale in Muscat, Oman and the GCC. Adnan Trading Services LLC (ADNEX), Ghala Industrial Area.",
    },
    {
      "@type": "Organization",
      "@id": `${SITE_URL}/#organization`,
      name: "ADNEX",
      legalName: COMPANY.legalName,
      url: SITE_URL,
      logo: `${SITE_URL}/icon-512.png`,
      founder: { "@id": `${SITE_URL}/#founder` },
      sameAs: SAME_AS,
    },
    {
      "@type": "Person",
      "@id": `${SITE_URL}/#founder`,
      name: FOUNDER.name,
      jobTitle: FOUNDER.jobTitle,
      worksFor: { "@id": `${SITE_URL}/#business` },
      url: SITE_URL,
    },
    {
      "@type": "WebSite",
      "@id": `${SITE_URL}/#website`,
      name: "ADNEX",
      url: SITE_URL,
      publisher: { "@id": `${SITE_URL}/#business` },
      inLanguage: ["en", "ar"],
      potentialAction: {
        "@type": "SearchAction",
        target: {
          "@type": "EntryPoint",
          urlTemplate: `${SITE_URL}/inventory?q={search_term_string}`,
        },
        "query-input": "required name=search_term_string",
      },
    },
  ],
} as const;
