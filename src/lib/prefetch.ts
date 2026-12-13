import { fetchProductBySlug, slugifyValue, type CatalogProduct } from "@/lib/catalog";
import { resolveImageUrls } from "@/lib/productImages";
import type { ShowcaseListing } from "@/data/showcase";
import { stripLocale } from "@/lib/site";
import { createContext, useContext } from "react";

export interface PrefetchPayload {
  slug: string;
  listing: ShowcaseListing;
}

export const PrefetchContext = createContext<PrefetchPayload | null>(null);

export function usePrefetchListing(slug: string | undefined): ShowcaseListing | null {
  const fromServer = useContext(PrefetchContext);
  if (slug && fromServer?.slug === slug) return fromServer.listing;
  if (typeof window === "undefined" || !slug) return null;
  const data = window.__ADNEX_PREFETCH__;
  if (!data || data.slug !== slug) return null;
  return data.listing;
}

export function productSlugFromPath(pathname: string): string | null {
  const parts = stripLocale(pathname).split("/").filter(Boolean);
  if (parts[0] === "machinery" && parts.length === 4) return decodeURIComponent(parts[3]);
  if (parts[0] === "cars" && parts.length === 3) return decodeURIComponent(parts[2]);
  if (parts[0] === "spare-parts" && parts.length === 2) return decodeURIComponent(parts[1]);
  return null;
}

export function listingFromProduct(
  product: CatalogProduct,
  gallery: { src: string; caption: string }[],
): ShowcaseListing {
  return {
    kind: product.kind === "car" ? "car" : product.kind === "part" ? "part" : "machinery",
    slug: product.slug,
    category: slugifyValue(product.category) || (product.kind === "part" ? "spare-parts" : "equipment"),
    categoryName: product.category ?? "Inventory",
    brand: product.brand ? slugifyValue(product.brand) : undefined,
    brandName: product.brand ?? undefined,
    title: product.title,
    tagline: product.model ?? product.brand ?? product.category ?? "",
    description: product.long_description || product.description || "",
    gallery,
    headline: product.specs[0]?.value ?? "",
    specs: product.specs,
    features: product.features ?? [],
  };
}

export async function prefetchListing(pathname: string): Promise<PrefetchPayload | null> {
  const slug = productSlugFromPath(pathname);
  if (!slug) return null;
  try {
    const product = await fetchProductBySlug(slug);
    if (!product) return null;
    const paths = product.images.length ? product.images : product.cover_image ? [product.cover_image] : [];
    const urls = (await resolveImageUrls(paths)).filter(Boolean);
    const gallery = urls.map((src, i) => ({
      src,
      caption: i === 0 ? product.title : `${product.title} — view ${i + 1}`,
    }));
    return { slug: product.slug, listing: listingFromProduct(product, gallery) };
  } catch {
    return null;
  }
}

declare global {
  interface Window {
    __ADNEX_PREFETCH__?: PrefetchPayload | null;
  }
}
