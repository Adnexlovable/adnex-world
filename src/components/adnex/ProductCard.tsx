import { cn } from "@/lib/utils";
import { EnquireButton } from "./EnquireButton";

interface ProductCardProps {
  title: string;
  image: string;
  description?: string;
  glass?: boolean;
  specs?: { label: string; value: string }[];
  price?: string;
}

export const ProductCard = ({ title, image, description, glass, specs, price }: ProductCardProps) => (
  <article
    className={cn(
      "group relative overflow-hidden border border-border/70 rounded-lg transition-all duration-500 hover:border-primary hover:shadow-fire hover:-translate-y-2",
      glass ? "bg-card/60 backdrop-blur-md" : "bg-card/80",
    )}
  >
    <div className="relative h-56 overflow-hidden">
      <img
        src={image}
        alt={title}
        loading="lazy"
        width={800}
        height={640}
        className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-110"
      />
      <div className="absolute inset-0 bg-gradient-to-t from-card via-transparent to-transparent" />
    </div>
    <div className="p-6">
      <h3 className="font-display text-xl uppercase tracking-wider text-foreground mb-2">{title}</h3>
      {description && <p className="text-sm text-muted-foreground mb-4">{description}</p>}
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
      <EnquireButton subject={title} />
    </div>
  </article>
);
