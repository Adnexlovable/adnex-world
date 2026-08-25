import { useEffect, useState } from "react";
import { resolveImageUrl } from "@/lib/productImages";

interface Props {
  value: string;
  alt?: string;
  className?: string;
}

/** Renders a stored image path by minting a short-lived signed URL on demand. */
export function StoredImage({ value, alt = "", className }: Props) {
  const [url, setUrl] = useState<string>("");

  useEffect(() => {
    let active = true;
    resolveImageUrl(value).then((u) => {
      if (active) setUrl(u);
    });
    return () => {
      active = false;
    };
  }, [value]);

  if (!url) return <div className={className} aria-hidden />;
  return <img src={url} alt={alt} className={className} loading="lazy" />;
}
