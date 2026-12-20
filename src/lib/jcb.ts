import { slugifyValue, type CatalogProduct } from "@/lib/catalog";
import { SHOWCASE_LISTINGS, type ShowcaseListing } from "@/data/showcase";

const JCB_HINT = /\b(jcb|3cx|4cx|3dx|backhoe)\b/i;

export function isJcbProduct(product: {
  brand?: string | null;
  title?: string | null;
  model?: string | null;
  category?: string | null;
  slug?: string | null;
}): boolean {
  const blob = [product.brand, product.title, product.model, product.category, product.slug]
    .filter(Boolean)
    .join(" ");
  return JCB_HINT.test(blob) || slugifyValue(product.brand) === "jcb";
}

export function isUsedListing(product: CatalogProduct): boolean {
  const blob = [product.title, product.model, product.description, ...(product.specs ?? []).map((s) => `${s.label} ${s.value}`)]
    .filter(Boolean)
    .join(" ");
  return /\b(used|hours|hrs|20\d{2})\b/i.test(blob);
}

export function productDetailPath(product: CatalogProduct): string {
  const slug = encodeURIComponent(slugifyValue(product.slug) || product.slug);
  if (product.kind === "car") return `/cars/${slugifyValue(product.brand) || "vehicle"}/${slug}`;
  if (product.kind === "part") return `/spare-parts/${slug}`;
  const category =
    slugifyValue(product.category) ||
    (/forklift/i.test(product.slug) || /forklift/i.test(product.title) ? "forklift" : "machinery");
  const brand =
    slugifyValue(product.brand) ||
    (/forklift/i.test(product.slug) || /forklift/i.test(product.title) ? "industrial" : "brand");
  return `/machinery/${category}/${brand}/${slug}`;
}

export function showcaseDetailPath(listing: ShowcaseListing): string {
  if (listing.kind === "car") return `/cars/${listing.brand}/${listing.slug}`;
  if (listing.kind === "part") return `/spare-parts/${listing.slug}`;
  return `/machinery/${listing.category}/${listing.brand}/${listing.slug}`;
}

export const JCB_SHOWCASE = SHOWCASE_LISTINGS.filter(
  (listing) => listing.brand === "jcb" || /jcb/i.test(listing.title),
);

export const JCB_FILTERS = [
  { id: "jcb", href: "/used-jcb", en: "JCB", ar: "JCB" },
  { id: "backhoe-loader", href: "/machinery/backhoe-loader", en: "Backhoe Loaders", ar: "حفارات لودر" },
  { id: "excavator", href: "/machinery/excavator", en: "Excavators", ar: "حفارات" },
  { id: "wheel-loader", href: "/machinery/wheel-loader", en: "Wheel Loaders", ar: "لودرات بعجلات" },
  { id: "bulldozer", href: "/machinery/bulldozer", en: "Bulldozers", ar: "جرافات" },
  { id: "mobile-crane", href: "/machinery/mobile-crane", en: "Cranes", ar: "رافعات" },
  { id: "forklift", href: "/machinery/forklift", en: "Forklifts", ar: "رافعات شوكية" },
] as const;
