import { useEffect, useState } from "react";
import { Sparkles, Zap } from "lucide-react";
import { Switch } from "@/components/ui/switch";
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover";
import {
  getParallaxEnabled,
  setParallaxEnabled,
} from "@/hooks/useMobileParallax";

/**
 * Floating mobile-only control to disable parallax effects for smoother
 * scrolling and better battery life. Persists to localStorage.
 */
export const ParallaxToggle = () => {
  const [enabled, setEnabled] = useState(true);
  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    const mq = window.matchMedia("(max-width: 768px)");
    const sync = () => setIsMobile(mq.matches);
    sync();
    mq.addEventListener("change", sync);
    setEnabled(getParallaxEnabled());
    return () => mq.removeEventListener("change", sync);
  }, []);

  if (!isMobile) return null;

  const toggle = (next: boolean) => {
    setEnabled(next);
    setParallaxEnabled(next);
  };

  return (
    <div className="fixed bottom-24 right-5 z-40">
      <Popover>
        <PopoverTrigger asChild>
          <button
            aria-label="Motion settings"
            className="h-11 w-11 rounded-full bg-card/90 backdrop-blur border border-primary/60 text-primary shadow-card-elevated flex items-center justify-center hover:bg-primary hover:text-primary-foreground transition-colors"
          >
            {enabled ? (
              <Sparkles className="h-5 w-5" />
            ) : (
              <Zap className="h-5 w-5" />
            )}
          </button>
        </PopoverTrigger>
        <PopoverContent
          side="top"
          align="end"
          className="w-64 bg-card border-primary/40"
        >
          <div className="flex items-start justify-between gap-3">
            <div>
              <p className="font-display text-xs uppercase tracking-[0.2em] text-primary mb-1">
                Motion
              </p>
              <p className="text-sm font-medium leading-tight">
                Parallax effects
              </p>
              <p className="text-xs text-muted-foreground mt-1 leading-snug">
                Turn off for smoother scrolling and better battery life on
                mobile.
              </p>
            </div>
            <Switch
              checked={enabled}
              onCheckedChange={toggle}
              aria-label="Toggle parallax effects"
            />
          </div>
        </PopoverContent>
      </Popover>
    </div>
  );
};