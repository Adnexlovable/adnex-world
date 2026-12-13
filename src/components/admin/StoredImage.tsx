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
  const [failed, setFailed] = useState(false);

  useEffect(() => {
    let active = true;
    setFailed(false);
    resolveImageUrl(value).then((u) => {
      if (active) setUrl(u);
    });
    return () => {
      active = false;
    };
  }, [value]);

  if (!url || failed) {
    return (
      <div className={className} role="img" aria-label={alt || "Photo coming soon"}>
        <span className="flex h-full w-full items-center justify-center bg-muted text-xs text-muted-foreground">Photo coming soon</span>
      </div>
    );
  }
  return <img src={url} alt={alt} className={className} loading="lazy" decoding="async" onError={() => setFailed(true)} />;
}
