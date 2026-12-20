import { useEffect } from "react";
import { useLocation } from "react-router-dom";
import { trackSiteVisit } from "@/lib/siteVisits";

/** Records public page views. Skips /admin and /auth. */
export function SiteVisitTracker() {
  const location = useLocation();

  useEffect(() => {
    const title = document.title || "ADNEX";
    void trackSiteVisit(location.pathname, title);
  }, [location.pathname]);

  return null;
}
