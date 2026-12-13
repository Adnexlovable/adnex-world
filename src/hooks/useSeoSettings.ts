import { useEffect, useState } from "react";
import { supabase } from "@/integrations/supabase/client";
import { isStaleSeoCopy } from "@/lib/site";

export interface SeoSettings {
  title: string;
  description: string;
  og_title: string;
  og_description: string;
  image_url: string;
}

/**
 * Reads editable search / social-preview settings for a page key (e.g. "home").
 * Falls back to the passed defaults until the record loads or if it is missing.
 */
export function useSeoSettings(id: string, fallback: SeoSettings) {
  const [settings, setSettings] = useState<SeoSettings>(fallback);

  useEffect(() => {
    let active = true;
    supabase
      .from("seo_settings")
      .select("title, description, og_title, og_description, image_url")
      .eq("id", id)
      .maybeSingle()
      .then(({ data }) => {
        if (!active || !data) return;
        const title = !data.title || isStaleSeoCopy(data.title) ? fallback.title : data.title;
        const description =
          !data.description || isStaleSeoCopy(data.description) ? fallback.description : data.description;
        setSettings({
          title,
          description,
          og_title: !data.og_title || isStaleSeoCopy(data.og_title) ? title : data.og_title,
          og_description:
            !data.og_description || isStaleSeoCopy(data.og_description) ? description : data.og_description,
          image_url: data.image_url || fallback.image_url,
        });
      });
    return () => {
      active = false;
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [id]);

  return settings;
}

/** Raw admin overrides for a page key (empty strings mean "use page default"). */
export function useSeoOverrides(id: string | undefined) {
  const [o, setO] = useState<Partial<SeoSettings>>({});
  useEffect(() => {
    if (!id) return;
    let active = true;
    supabase
      .from("seo_settings")
      .select("title, description, og_title, og_description, image_url")
      .eq("id", id)
      .maybeSingle()
      .then(({ data }) => {
        if (!active) return;
        const clean: Partial<SeoSettings> = {};
        if (data) for (const [k, v] of Object.entries(data)) if (v) (clean as any)[k] = v;
        setO(clean);
      });
    return () => {
      active = false;
    };
  }, [id]);
  return o;
}
