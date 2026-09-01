import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { ExternalLink } from "lucide-react";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Skeleton } from "@/components/ui/skeleton";
import type { MachineryBrand, MachineryCategory } from "@/data/machinery";

interface MachineryBrandModalProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  category: MachineryCategory | null;
  brand: MachineryBrand | null;
}

interface ModelImageProps {
  src: string;
  alt: string;
}

const ModelImage = ({ src, alt }: ModelImageProps) => {
  const [loaded, setLoaded] = useState(false);

  // Reset when src changes (e.g. switching brands).
  useEffect(() => {
    setLoaded(false);
  }, [src]);

  return (
    <div className="relative h-32 overflow-hidden bg-muted/40">
      {!loaded && (
        <Skeleton
          className="absolute inset-0 h-full w-full rounded-none"
          aria-hidden="true"
        />
      )}
      <img
        src={src}
        alt={alt}
        loading="lazy"
        width={1280}
        height={832}
        onLoad={() => setLoaded(true)}
        onError={() => setLoaded(true)}
        className={`machinery-thumb h-full w-full object-cover transition-all duration-500 group-hover:scale-105 ${
          loaded ? "opacity-100" : "opacity-0"
        }`}
      />
      {loaded && (
        <div className="absolute inset-0 bg-gradient-to-t from-card/90 via-card/10 to-transparent" />
      )}
    </div>
  );
};

export const MachineryBrandModal = ({
  open,
  onOpenChange,
  category,
  brand,
}: MachineryBrandModalProps) => {
  if (!brand || !category) return null;

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-3xl bg-card border-primary/40 p-0 overflow-hidden">
        <div className="max-h-[85vh] overflow-y-auto">
          <DialogHeader className="px-6 pt-6 pb-4 border-b border-border/60 text-left">
            <p className="font-display text-[10px] uppercase tracking-[0.35em] text-primary mb-2">
              {category.name}
            </p>
            <DialogTitle className="font-display text-3xl md:text-4xl uppercase tracking-wider text-gradient-fire">
              {brand.name}
            </DialogTitle>
            <DialogDescription className="text-sm text-muted-foreground">
              {brand.models.length} model{brand.models.length === 1 ? "" : "s"} available
              · Tap a model for full specs and inquiry.
            </DialogDescription>
          </DialogHeader>

          <div className="px-6 py-5 grid sm:grid-cols-2 gap-4">
            {brand.models.map((model) => (
              <article
                key={model.name}
                className="group flex flex-col overflow-hidden border border-border bg-background/60 transition-all hover:border-primary"
              >
                <ModelImage src={model.img} alt={model.name} />
                <div className="flex flex-1 flex-col p-4">
                  <h3 className="font-display text-base uppercase tracking-wider text-foreground mb-1">
                    {model.name}
                  </h3>
                  <div className="flex flex-wrap gap-2 mb-2">
                    <span className="text-[10px] font-display uppercase tracking-wider px-2 py-0.5 border border-primary/50 text-primary">
                      {model.power}
                    </span>
                    <span className="text-[10px] font-display uppercase tracking-wider px-2 py-0.5 border border-border text-muted-foreground">
                      {model.highlight}
                    </span>
                  </div>
                  <p className="text-xs text-muted-foreground leading-relaxed">
                    {model.desc}
                  </p>
                </div>
              </article>
            ))}
          </div>

          <div className="px-6 py-4 border-t border-border/60 flex flex-col sm:flex-row gap-3 sm:items-center sm:justify-between bg-background/40">
            <p className="text-xs text-muted-foreground">
              Need pricing, lead times, or to add to your inquiry list?
            </p>
            <Link
              to={`/machinery/${category.id}/${brand.id}`}
              onClick={() => onOpenChange(false)}
              className="inline-flex items-center justify-center gap-2 bg-gradient-fire px-5 py-2.5 text-[11px] font-display uppercase tracking-[0.25em] text-primary-foreground shadow-fire hover:scale-[1.02] transition-transform"
            >
              View Full {brand.name} Page
              <ExternalLink className="h-3.5 w-3.5" />
            </Link>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
};