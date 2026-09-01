import { ReactNode } from "react";
import { PerformanceOverlay } from "@/components/PerformanceOverlay";

interface PageLayoutProps {
  children: ReactNode;
  /**
   * Optional extra className appended to the root element. The industrial
   * dark theme is always applied — pages should not need to set their own
   * background.
   */
  className?: string;
}

/**
 * PageLayout — global wrapper that applies the ADNEX industrial dark theme
 * (deep charcoal base, warm amber/orange radial glows, faint grid texture)
 * as a fixed-position layer behind page content. Every route is wrapped in
 * this component so individual pages and sections no longer need to opt in
 * via `section-theme` / `section-theme-alt` classes.
 */
export const PageLayout = ({ children, className }: PageLayoutProps) => {
  return (
    <div
      className={`relative min-h-screen text-foreground ${className ?? ""}`.trim()}
    >
      {/* Fixed background theme layer — sits behind every section, every
          route, and persists during scroll for a continuous industrial feel. */}
      <div
        aria-hidden="true"
        className="page-theme-bg pointer-events-none fixed inset-0 -z-10"
      />
      {children}
      <PerformanceOverlay />
    </div>
  );
};

export default PageLayout;