import { useEffect, useState } from "react";
import { supabase } from "@/integrations/supabase/client";

export interface HomepageContent {
  hero_tag: string | null;
  hero_h1: string | null;
  hero_subtitle: string | null;
  hero_cta1: string | null;
  hero_cta2: string | null;
  machinery_intro: string | null;
  about_p1: string | null;
  about_p2: string | null;
  featured_note: string | null;
  owner_name?: string | null;
  phone?: string | null;
  whatsapp?: string | null;
  contact_email?: string | null;
  social_links?: string | null;
  hero_mobile_image?: string | null;
  hero_desktop_image?: string | null;
}

const EMPTY: HomepageContent = {
  hero_tag: null,
  hero_h1: null,
  hero_subtitle: null,
  hero_cta1: null,
  hero_cta2: null,
  machinery_intro: null,
  about_p1: null,
  about_p2: null,
  featured_note: null,
};

/** Public homepage copy overrides. Missing table or empty fields fall back to defaults. */
export function useHomepageContent() {
  const [content, setContent] = useState<HomepageContent>(EMPTY);

  useEffect(() => {
    let active = true;
    supabase
      .from("homepage_content")
      .select(
        "hero_tag, hero_h1, hero_subtitle, hero_cta1, hero_cta2, machinery_intro, about_p1, about_p2, featured_note",
      )
      .eq("id", "home")
      .maybeSingle()
      .then(({ data }) => {
        if (!active || !data) return;
        setContent({ ...EMPTY, ...data });
      });
    return () => {
      active = false;
    };
  }, []);

  return content;
}

export function overrideCopy(value: string | null | undefined, fallback: string): string {
  const trimmed = value?.trim();
  return trimmed ? trimmed : fallback;
}
