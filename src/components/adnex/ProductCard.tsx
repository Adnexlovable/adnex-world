import { ShoppingCart, Check, MessageCircle } from "lucide-react";
import { useState } from "react";
import { cn } from "@/lib/utils";
import { waLink } from "@/lib/contact";

interface ProductCardProps {
  title: string;
  image: string;
  description?: string;
  glass?: boolean;
  specs?: { label: string; value: string }[];
  onAdd: () => void;
  enquiry?: boolean;
  price?: string;
}

export const ProductCard = ({ title, image, description, glass, specs, onAdd, enquiry, price }: ProductCardProps) => {
  const [added, setAdded] = useState(false);

  const handleAdd = () => {
    onAdd();
    setAdded(true);
    setTimeout(() => setAdded(false), 1200);
  };

  return (
    <article
      className={cn(
        "group relative overflow-hidden border border-border transition-all duration-500 hover:border-primary hover:shadow-fire hover:-translate-y-2",
        glass ? "bg-card/60 backdrop-blur-md" : "bg-card"
      )}
    >
      <div className="relative h-56 overflow-hidden">
        <img
          src={image}
          alt={title}
          loading="lazy"
          width={800}
          height={640}
          className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-110 glow-fire"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-card via-transparent to-transparent" />
      </div>
      <div className="p-6">
        <h3 className="font-display text-xl uppercase tracking-wider text-foreground mb-2">
          {title}
        </h3>
        {description && (
          <p className="text-sm text-muted-foreground mb-4">{description}</p>
        )}
        {price && (
          <p className="text-sm text-muted-foreground mb-4">
            Price: <span className="text-accent font-display tracking-wider">{price}</span>
          </p>
        )}
        {specs && specs.length > 0 && (
          <ul className="grid grid-cols-1 gap-1.5 mb-4 border-t border-border pt-3">
            {specs.map((s) => (
              <li key={s.label} className="flex justify-between text-xs">
                <span className="text-muted-foreground uppercase tracking-wider">{s.label}</span>
                <span className="text-primary font-display tracking-wider">{s.value}</span>
              </li>
            ))}
          </ul>
        )}
        {enquiry ? (
          <div className="flex gap-2">
            <a
              href={waLink(
                `Hello ADNEX, I am interested in the Machinery: *${title}*. Please provide more details and pricing.`
              )}
              target="_blank"
              rel="noopener noreferrer"
              className="flex-1 flex items-center justify-center gap-2 px-3 py-3 font-display text-xs uppercase tracking-widest border border-primary text-primary hover:bg-primary hover:text-primary-foreground transition-all rounded-sm"
            >
              <MessageCircle className="h-4 w-4" /> Enquiry
            </a>
            <button
              onClick={handleAdd}
              className={cn(
                "flex-1 flex items-center justify-center gap-2 px-3 py-3 font-display text-xs uppercase tracking-widest transition-all duration-300 rounded-sm",
                added
                  ? "bg-accent text-accent-foreground"
                  : "bg-primary text-primary-foreground hover:bg-primary/85"
              )}
            >
              {added ? (
                <>
                  <Check className="h-4 w-4" /> Added
                </>
              ) : (
                <>
                  <ShoppingCart className="h-4 w-4" /> Add to Cart
                </>
              )}
            </button>
          </div>
        ) : (
          <button
            onClick={handleAdd}
            className={cn(
              "w-full flex items-center justify-center gap-2 px-4 py-3 font-display text-sm uppercase tracking-widest transition-all duration-300",
              added
                ? "bg-accent text-accent-foreground"
                : "bg-gradient-fire text-primary-foreground hover:shadow-fire"
            )}
          >
            {added ? (
              <>
                <Check className="h-4 w-4" /> Added
              </>
            ) : (
              <>
                <ShoppingCart className="h-4 w-4" /> Add to Cart
              </>
            )}
          </button>
        )}
      </div>
    </article>
  );
};
