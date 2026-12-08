import { ArrowUpRight } from "lucide-react";
import { ECOSYSTEM } from "@/lib/corporate";
import { cn } from "@/lib/utils";

interface EcosystemLinksProps {
  className?: string;
  onNavigate?: () => void;
}

export const EcosystemLinks = ({ className, onNavigate }: EcosystemLinksProps) => (
  <div className={cn("grid gap-2 sm:grid-cols-2", className)}>
    {ECOSYSTEM.map((division) => (
      <div
        key={division.name}
        className="min-w-0 border border-border/60 bg-card/40 px-3 py-2.5 transition-colors hover:border-primary/60"
      >
        <a
          href={division.url}
          target="_blank"
          rel="noopener noreferrer"
          onClick={onNavigate}
          className="group flex items-start justify-between gap-2 text-sm font-semibold text-foreground transition-colors hover:text-primary"
        >
          <span className="min-w-0 break-words">{division.name}</span>
          <ArrowUpRight className="mt-0.5 h-3.5 w-3.5 shrink-0 text-primary" aria-hidden="true" />
        </a>
        <div className="mt-1 flex flex-wrap items-center gap-x-2 gap-y-1 text-[11px] text-muted-foreground">
          <span>{division.description}</span>
          {"secondaryUrl" in division && (
            <a
              href={division.secondaryUrl}
              target="_blank"
              rel="noopener noreferrer"
              onClick={onNavigate}
              className="text-primary/80 underline-offset-4 hover:text-primary hover:underline"
            >
              adnexpos.shop
            </a>
          )}
        </div>
      </div>
    ))}
  </div>
);

export default EcosystemLinks;
