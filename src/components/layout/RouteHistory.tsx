import { createContext, useCallback, useContext, useLayoutEffect, useRef, useState, type ReactNode } from "react";
import { useLocation, useNavigate, useNavigationType } from "react-router-dom";
import { languageFromPath, localizeHref } from "@/lib/site";

type Visit = { key: string; url: string; y: number };
type HistoryData = { entries: Visit[]; cursor: number };
const STORAGE_KEY = "adnex-navigation-v1";
const RouteHistoryContext = createContext<{ previousUrl: string | null; back: (fallback: string) => void }>({
  previousUrl: null,
  back: () => undefined,
});

function readHistory(): HistoryData {
  try {
    const data = JSON.parse(sessionStorage.getItem(STORAGE_KEY) || "null") as HistoryData | null;
    if (data && Array.isArray(data.entries) && Number.isInteger(data.cursor) &&
        data.entries.every((entry) => typeof entry.key === "string" && typeof entry.url === "string" &&
          entry.url.startsWith("/") && !entry.url.startsWith("//") && Number.isFinite(entry.y))) {
      return data;
    }
  } catch { /* Storage can be unavailable in private browsers. */ }
  return { entries: [], cursor: -1 };
}

function persist(data: HistoryData) {
  try { sessionStorage.setItem(STORAGE_KEY, JSON.stringify(data)); } catch { /* Navigation still works without storage. */ }
}

/** Keep in-app Back and browser Back on the same route and scroll position. */
export function RouteHistoryProvider({ children }: { children: ReactNode }) {
  const location = useLocation();
  const action = useNavigationType();
  const navigate = useNavigate();
  const historyRef = useRef<HistoryData | null>(null);
  if (!historyRef.current) historyRef.current = readHistory();
  const [previousUrl, setPreviousUrl] = useState<string | null>(null);
  const url = location.pathname + location.search + location.hash;

  useLayoutEffect(() => {
    const original = window.history.scrollRestoration;
    window.history.scrollRestoration = "manual";
    return () => { window.history.scrollRestoration = original; };
  }, []);

  useLayoutEffect(() => {
    const history = historyRef.current!;
    const old = history.entries[history.cursor];
    const knownIndex = history.entries.findIndex((entry) => entry.key === location.key && entry.url === url);
    let target: Visit;
    let restorePosition = action === "POP" && knownIndex >= 0;

    if (knownIndex >= 0) {
      history.cursor = knownIndex;
      target = history.entries[knownIndex];
    } else {
      const samePageReplacement = action === "REPLACE" && old?.url.split(/[?#]/)[0] === location.pathname;
      target = { key: location.key, url, y: samePageReplacement ? old.y : 0 };
      // Re-tapping the same #section link should jump to that section again.
      const sameHashTap = samePageReplacement && !!location.hash && old?.url === url;
      restorePosition = samePageReplacement && !sameHashTap;
      if (action === "REPLACE" && history.cursor >= 0) {
        history.entries[history.cursor] = target;
      } else if (action === "PUSH" && history.cursor >= 0) {
        history.entries = [...history.entries.slice(0, history.cursor + 1), target].slice(-80);
        history.cursor = history.entries.length - 1;
      } else {
        history.entries = [target];
        history.cursor = 0;
      }
    }
    setPreviousUrl(history.entries[history.cursor - 1]?.url ?? null);
    persist(history);

    const targetY = target.y;
    let restoring = true;
    let observer: ResizeObserver | undefined;
    let timeout: ReturnType<typeof setTimeout> | undefined;
    const stopRestoring = () => {
      restoring = false;
      observer?.disconnect();
      if (timeout) clearTimeout(timeout);
    };
    const restore = () => {
      if (!restoring) return;
      if (!restorePosition && location.hash) {
        let id = location.hash.slice(1);
        try { id = decodeURIComponent(id); } catch { /* Keep the original fragment. */ }
        const element = document.getElementById(id);
        if (!element) return;
        element.scrollIntoView({ behavior: "instant" as ScrollBehavior, block: "start" });
        stopRestoring();
      } else {
        window.scrollTo({ top: targetY, behavior: "instant" as ScrollBehavior });
        const maxScroll = Math.max(0, document.documentElement.scrollHeight - window.innerHeight);
        if (targetY <= maxScroll + 1) stopRestoring();
      }
    };
    const capture = () => { if (!restoring) target.y = window.scrollY; };
    const save = () => { capture(); persist(history); };
    const onUserInput = () => { stopRestoring(); capture(); };

    observer = new ResizeObserver(restore);
    observer.observe(document.body);
    timeout = setTimeout(stopRestoring, 5000);
    restore();
    window.addEventListener("scroll", capture, { passive: true });
    window.addEventListener("pagehide", save);
    window.addEventListener("wheel", onUserInput, { passive: true });
    window.addEventListener("touchstart", onUserInput, { passive: true });
    window.addEventListener("pointerdown", onUserInput);
    window.addEventListener("keydown", onUserInput);
    return () => {
      persist(history);
      stopRestoring();
      window.removeEventListener("scroll", capture);
      window.removeEventListener("pagehide", save);
      window.removeEventListener("wheel", onUserInput);
      window.removeEventListener("touchstart", onUserInput);
      window.removeEventListener("pointerdown", onUserInput);
      window.removeEventListener("keydown", onUserInput);
    };
  }, [location.key, location.pathname, location.hash, url, action]);

  const back = useCallback((fallback: string) => {
    if (historyRef.current!.cursor > 0) navigate(-1);
    else navigate(localizeHref(fallback, languageFromPath(location.pathname)));
  }, [navigate, location.pathname]);

  return <RouteHistoryContext.Provider value={{ previousUrl, back }}>{children}</RouteHistoryContext.Provider>;
}

export const useRouteHistory = () => useContext(RouteHistoryContext);
