import { supabase } from "@/integrations/supabase/client";
import { isPrivatePath, stripLocale } from "@/lib/site";
import { getStoredLead } from "@/lib/leads";
import { isMissingRelation } from "@/lib/missingTable";

export type DeviceType = "mobile" | "tablet" | "desktop";
export type TrafficSource = "Direct" | "Google" | "WhatsApp" | "Social" | "Other";

export interface SiteVisitRow {
  id: string;
  path: string;
  page_title: string | null;
  referrer: string | null;
  device_type: string;
  session_id: string;
  visitor_name: string | null;
  user_id: string | null;
  created_at: string;
}

const SESSION_KEY = "adnex.visit.session";

export function deviceTypeFromUa(ua: string, width = 1280): DeviceType {
  if (/ipad|tablet|playbook|silk/i.test(ua) || (width >= 768 && width < 1024 && /mobile/i.test(ua))) {
    return "tablet";
  }
  if (/mobi|iphone|android/i.test(ua) || width < 768) return "mobile";
  return "desktop";
}

export function classifyReferrer(referrer: string | null | undefined): TrafficSource {
  const value = (referrer ?? "").trim().toLowerCase();
  if (!value) return "Direct";
  if (value.includes("google.")) return "Google";
  if (value.includes("whatsapp") || value.includes("wa.me")) return "WhatsApp";
  if (
    value.includes("facebook") ||
    value.includes("instagram") ||
    value.includes("linkedin") ||
    value.includes("twitter") ||
    value.includes("x.com") ||
    value.includes("tiktok") ||
    value.includes("youtube")
  ) {
    return "Social";
  }
  return "Other";
}

export function shouldTrackPath(pathname: string): boolean {
  const bare = stripLocale(pathname);
  if (isPrivatePath(bare) || isPrivatePath(pathname)) return false;
  if (bare === "/admin-preview" || pathname.startsWith("/admin-preview")) return false;
  return true;
}

function sessionId(): string {
  try {
    const existing = sessionStorage.getItem(SESSION_KEY);
    if (existing && existing.length >= 8) return existing;
    const next =
      typeof crypto !== "undefined" && "randomUUID" in crypto
        ? crypto.randomUUID()
        : `s-${Date.now()}-${Math.random().toString(36).slice(2, 10)}`;
    sessionStorage.setItem(SESSION_KEY, next);
    return next;
  } catch {
    return `s-${Date.now()}`;
  }
}

function visitorName(): string | null {
  const lead = getStoredLead();
  if (lead?.name?.trim()) return lead.name.trim().slice(0, 120);
  return null;
}

/** Fire-and-forget public page view. Never throws into the UI. */
export async function trackSiteVisit(pathname: string, pageTitle: string): Promise<void> {
  if (typeof window === "undefined") return;
  if (!shouldTrackPath(pathname)) return;
  try {
    const { data } = await supabase.auth.getSession();
    const user = data.session?.user;
    const name =
      visitorName() ||
      (typeof user?.user_metadata?.display_name === "string" ? user.user_metadata.display_name : null) ||
      (user?.email ? user.email.split("@")[0] : null);
    await supabase.from("site_visits").insert({
      path: pathname.slice(0, 300),
      page_title: pageTitle.slice(0, 200) || null,
      referrer: (document.referrer || "").slice(0, 500) || null,
      device_type: deviceTypeFromUa(navigator.userAgent, window.innerWidth),
      session_id: sessionId(),
      visitor_name: name,
      user_id: user?.id ?? null,
    });
  } catch {
    /* analytics must never break the public site */
  }
}

export async function fetchSiteVisits(sinceIso: string): Promise<{
  rows: SiteVisitRow[];
  missing: boolean;
  error: string | null;
}> {
  const { data, error } = await supabase
    .from("site_visits")
    .select("id, path, page_title, referrer, device_type, session_id, visitor_name, user_id, created_at")
    .gte("created_at", sinceIso)
    .order("created_at", { ascending: false })
    .limit(5000);
  if (error) {
    return { rows: [], missing: isMissingRelation(error), error: error.message };
  }
  return { rows: (data ?? []) as SiteVisitRow[], missing: false, error: null };
}

export function dayKey(iso: string): string {
  return iso.slice(0, 10);
}

export function lastNDays(n: number, now = new Date()): string[] {
  const days: string[] = [];
  for (let i = n - 1; i >= 0; i -= 1) {
    const d = new Date(now);
    d.setUTCDate(d.getUTCDate() - i);
    days.push(d.toISOString().slice(0, 10));
  }
  return days;
}

export function seriesForDays(rows: SiteVisitRow[], days: string[]) {
  return days.map((day) => {
    const dayRows = rows.filter((row) => dayKey(row.created_at) === day);
    return {
      day,
      label: day.slice(5),
      views: dayRows.length,
      visitors: new Set(dayRows.map((row) => row.session_id)).size,
    };
  });
}

export function topPaths(rows: SiteVisitRow[], limit = 12) {
  const counts = new Map<string, { path: string; title: string; views: number }>();
  for (const row of rows) {
    const current = counts.get(row.path) ?? { path: row.path, title: row.page_title || row.path, views: 0 };
    current.views += 1;
    if (row.page_title) current.title = row.page_title;
    counts.set(row.path, current);
  }
  return [...counts.values()].sort((a, b) => b.views - a.views).slice(0, limit);
}

export function sourceBreakdown(rows: SiteVisitRow[]) {
  const counts: Record<TrafficSource, number> = {
    Direct: 0,
    Google: 0,
    WhatsApp: 0,
    Social: 0,
    Other: 0,
  };
  for (const row of rows) counts[classifyReferrer(row.referrer)] += 1;
  return counts;
}

export function deviceBreakdown(rows: SiteVisitRow[]) {
  const counts = { mobile: 0, tablet: 0, desktop: 0 };
  for (const row of rows) {
    if (row.device_type === "mobile" || row.device_type === "tablet") counts[row.device_type] += 1;
    else counts.desktop += 1;
  }
  return counts;
}
