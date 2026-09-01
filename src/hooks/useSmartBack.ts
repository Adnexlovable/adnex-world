import { useCallback } from "react";
import { useNavigate, useLocation } from "react-router-dom";

/**
 * useSmartBack — context-aware back navigation.
 *
 * When the user reached the current page from inside the app (react-router
 * pushed an entry, so `location.key !== "default"` and there is history to
 * pop), we call `navigate(-1)` so the browser restores the previous scroll
 * position and any in-page state (selected brand tab, expanded accordion).
 *
 * On a direct link, refresh or external entry there is nothing meaningful to
 * pop, so we navigate to the provided fallback route instead.
 */
export const useSmartBack = (fallback = "/") => {
  const navigate = useNavigate();
  const location = useLocation();

  return useCallback((override?: string) => {
    const cameFromApp =
      location.key !== "default" && window.history.length > 1;

    if (cameFromApp) {
      navigate(-1);
    } else {
      navigate(override ?? fallback);
    }
  }, [navigate, location.key, fallback]);
};
