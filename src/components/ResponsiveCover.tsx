import { Helmet } from "react-helmet-async";
import { getCategoryCover } from "@/lib/categoryCovers";
import { cn } from "@/lib/utils";

interface ResponsiveCoverProps {
  /** Machinery category id, used to look up the pre-encoded variants. */
  categoryId: string;
  /** Original imported asset, used when no variants exist for this category. */
  fallbackSrc: string;
  alt: string;
  /** Layout hint for the browser so it can pick the smallest usable file. */
  sizes?: string;
  className?: string;
  /** Set for above-the-fold covers; everything else lazy-loads. */
  priority?: boolean;
}

/**
 * Homepage / landing page category cover in AVIF + WebP + JPEG, with a
 * srcset so mobile devices never download the 1280 px file.
 */
export const ResponsiveCover = ({
  categoryId,
  fallbackSrc,
  alt,
  sizes = "(max-width: 1024px) 100vw, 50vw",
  className,
  priority = false,
}: ResponsiveCoverProps) => {
  const cover = getCategoryCover(categoryId);
  const imgProps = {
    alt,
    width: 1280,
    height: 864,
    sizes,
    decoding: "async" as const,
    loading: priority ? ("eager" as const) : ("lazy" as const),
    fetchPriority: priority ? ("high" as const) : ("low" as const),
    className: cn("h-full w-full object-cover", className),
  };

  if (!cover) return <img src={fallbackSrc} {...imgProps} />;

  return (
    <picture>
      {priority && cover.preload && (
        <Helmet>
          <link rel="preload" as="image" href={cover.preload} imageSrcSet={cover.avif} imageSizes={sizes} type="image/avif" fetchPriority="high" />
        </Helmet>
      )}
      <source type="image/avif" srcSet={cover.avif} sizes={sizes} />
      <source type="image/webp" srcSet={cover.webp} sizes={sizes} />
      <img src={cover.src} srcSet={cover.jpeg} {...imgProps} />
    </picture>
  );
};

export default ResponsiveCover;
