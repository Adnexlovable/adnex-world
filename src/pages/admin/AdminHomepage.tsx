import { useEffect, useState } from "react";
import { supabase } from "@/integrations/supabase/client";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { toast } from "sonner";
import { logAdminActivity } from "@/lib/adminActivity";
import { isMissingRelation } from "@/lib/missingTable";
import type { HomepageContent } from "@/hooks/useHomepageContent";

const EMPTY: HomepageContent = {
  hero_tag: "",
  hero_h1: "",
  hero_subtitle: "",
  hero_cta1: "",
  hero_cta2: "",
  machinery_intro: "",
  about_p1: "",
  about_p2: "",
  featured_note: "",
};

export default function AdminHomepage() {
  const [form, setForm] = useState<HomepageContent>(EMPTY);
  const [missing, setMissing] = useState(false);
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    supabase
      .from("homepage_content")
      .select("*")
      .eq("id", "home")
      .maybeSingle()
      .then(({ data, error }) => {
        if (error && isMissingRelation(error)) setMissing(true);
        if (data) setForm({ ...EMPTY, ...data });
      });
  }, []);

  const set = (key: keyof HomepageContent, value: string) => setForm((current) => ({ ...current, [key]: value }));

  const save = async () => {
    setSaving(true);
    const { error } = await supabase.from("homepage_content").upsert({ id: "home", ...form }, { onConflict: "id" });
    setSaving(false);
    if (error) {
      if (isMissingRelation(error)) setMissing(true);
      return toast.error(error.message);
    }
    await logAdminActivity({
      action: "homepage_update",
      entity: "homepage_content",
      entityId: "home",
      summary: "Updated homepage hero and section copy",
    });
    toast.success("Homepage copy saved");
  };

  return (
    <div className="space-y-6">
      <header>
        <p className="font-mono text-[10px] uppercase tracking-[0.22em] text-[#D99B38]">Website control</p>
        <h1 className="mt-2 text-3xl font-semibold">Homepage / Sections</h1>
        <p className="mt-1 text-sm text-[#F4EFE4]/65">
          Saved copy is stored for the owner. The public homepage hero, fonts, colours and parallax stay on the original site design.
        </p>
      </header>
      {missing && (
        <div className="rounded-xl border border-[#C88A2E]/40 bg-[#131820] p-4 text-sm">
          Apply <span className="font-mono text-[#D99B38]">supabase/migrations/20261220120000_site_visits_admin_activity_homepage.sql</span>{" "}
          before homepage edits can be stored.
        </div>
      )}
      <div className="grid gap-4 rounded-2xl border border-[#f99532]/20 bg-[#13161b] p-5">
        <h2 className="text-lg font-semibold">Company / Shop Details</h2>
        {(
          [
            ["owner_name", "Owner name"],
            ["phone", "Phone"],
            ["whatsapp", "WhatsApp"],
            ["contact_email", "Contact email"],
            ["social_links", "Social links"],
          ] as const
        ).map(([key, label]) => (
          <div key={key} className="space-y-2">
            <Label>{label}</Label>
            <Input value={(form[key] as string) ?? ""} onChange={(e) => set(key, e.target.value)} className="border-[#f99532]/20 bg-[#0e0d0c]" />
          </div>
        ))}
      </div>

      <div className="grid gap-4 rounded-2xl border border-[#C88A2E]/20 bg-[#131820] p-5">
        {(
          [
            ["hero_tag", "Hero tag"],
            ["hero_h1", "Hero headline"],
            ["hero_subtitle", "Hero subtitle"],
            ["hero_cta1", "Primary CTA"],
            ["hero_cta2", "Secondary CTA"],
          ] as const
        ).map(([key, label]) => (
          <div key={key} className="space-y-2">
            <Label>{label}</Label>
            <Input value={form[key] ?? ""} onChange={(e) => set(key, e.target.value)} className="border-[#C88A2E]/20 bg-[#0B0E11]" />
          </div>
        ))}
        {(
          [
            ["machinery_intro", "Machinery section intro"],
            ["about_p1", "About paragraph 1"],
            ["about_p2", "About paragraph 2"],
            ["featured_note", "Featured inventory note"],
          ] as const
        ).map(([key, label]) => (
          <div key={key} className="space-y-2">
            <Label>{label}</Label>
            <Textarea value={form[key] ?? ""} onChange={(e) => set(key, e.target.value)} className="border-[#C88A2E]/20 bg-[#0B0E11]" />
          </div>
        ))}
        <Button onClick={save} disabled={saving || missing} className="bg-[#C88A2E] text-[#0B0E11] hover:bg-[#D99B38]">
          Save homepage
        </Button>
      </div>
    </div>
  );
}
