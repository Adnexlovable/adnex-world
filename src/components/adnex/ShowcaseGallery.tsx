import { useState } from "react";

interface GalleryImage {
  src: string;
  caption: string;
}

interface ShowcaseGalleryProps {
  images: GalleryImage[];
  title: string;
}

/**
 * Multi-angle product gallery — a horizontal swipe strip of diverse photos of
 * the same machine (exterior, working, cabin, alternate location).
 */
export const ShowcaseGallery = ({ images, title }: ShowcaseGalleryProps) => {
  const [active, setActive] = useState(0);
  const main = images[active] ?? images[0];

  return (
    <div className="space-y-4">
      <figure className="relative overflow-hidden rounded-xl border border-border/70 bg-card">
        <img
          src={main.src}
          alt={`${title} — ${main.caption}`}
          width={1280}
          height={864}
          className="w-full aspect-[4/3] object-cover"
        />
        <figcaption className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-background/95 to-transparent px-5 py-4 text-xs font-display uppercase tracking-[0.2em] text-foreground/90">
          {main.caption}
        </figcaption>
      </figure>

      <div
        className="flex gap-3 overflow-x-auto snap-x snap-mandatory pb-2 scroll-smooth"
        role="group"
        aria-label={`${title} photo gallery`}
      >
        {images.map((img, i) => (
          <button
            key={img.src + i}
            type="button"
            onClick={() => setActive(i)}
            aria-label={img.caption}
            aria-current={i === active}
            className={
              "relative shrink-0 w-32 sm:w-40 snap-start overflow-hidden rounded-md border transition-all " +
              (i === active
                ? "border-primary shadow-fire"
                : "border-border/70 opacity-70 hover:opacity-100 hover:border-primary/60")
            }
          >
            <img
              src={img.src}
              alt={`${title} — ${img.caption}`}
              loading="lazy"
              width={1280}
              height={864}
              className="h-20 sm:h-24 w-full object-cover"
            />
          </button>
        ))}
      </div>
    </div>
  );
};

export default ShowcaseGallery;
