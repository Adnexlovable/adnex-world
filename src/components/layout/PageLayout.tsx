import { ReactNode } from "react";
import { Helmet } from "react-helmet-async";
import { BUSINESS_JSON_LD } from "@/lib/site";
import { RouteHistoryProvider } from "./RouteHistory";

interface PageLayoutProps {
  children: ReactNode;
  /**
   * Optional extra className appended to the root element.
   */
  className?: string;
}

/**
 * PageLayout — global wrapper for the ADNEX executive industrial theme.
 */
export const PageLayout = ({ children, className }: PageLayoutProps) => {
  return (
    <RouteHistoryProvider>
    <div
      className={`relative min-h-screen text-foreground ${className ?? ""}`.trim()}
    >
      {/* Fixed background theme layer — sits behind every section, every
          route, and persists during scroll for a continuous industrial feel. */}
      <Helmet>
        <script type="application/ld+json">{JSON.stringify(BUSINESS_JSON_LD)}</script>
      </Helmet>
      <div
        aria-hidden="true"
        className="page-theme-bg pointer-events-none fixed inset-0 -z-10"
      />
      {children}
    </div>
    </RouteHistoryProvider>
  );
};

export default PageLayout;
