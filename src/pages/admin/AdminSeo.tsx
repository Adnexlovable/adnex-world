import { useEffect, useState } from "react";
import { supabase } from "@/integrations/supabase/client";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { toast } from "sonner";
import { Loader2, Save } from "lucide-react";

const SITE_URL = "https://adnex.world";

const IMAGE_PRESETS = [
  { label: "Investment banner", value: "/og-investment.jpg" },
  { label: "Default share image", value: "/og-image.jpg" },
];

interface Form {
  title: string;
  description: string;
  og_title: string;
  og_description: string;
  image_url: string;
}

const EMPTY: Form = {
  title: "",
  description: "",
  og_title: "",
  og_description: "",
  image_url: "",
};

const absolute = (v: string) =>
  !v ? "" : v.startsWith("http") ? v : `${SITE_URL}${v.startsWith("/") ? "" : "/"}${v}`;

export default function AdminSeo() {
  const [form, setForm] = useState<Form>(EMPTY);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    supabase
      .from("seo_settings")
      .select("title, description, og_title, og_description, image_url")
      .eq("id", "home")
      .maybeSingle()
      .then(({ data, error }) => {
        if (error) toast.error("Could not load settings");
        if (data) setForm({ ...EMPTY, ...data });
        setLoading(false);
      });
  }, []);

  const set = (k: keyof Form, v: string) => setForm((f) => ({ ...f, [k]: v }));

  const save = async () => {
    setSaving(true);
    const { error } = await supabase
      .from("seo_settings")
      .upsert({ id: "home", ...form }, { onConflict: "id" });
    setSaving(false);
    if (error) {
      toast.error(error.message);
      return;
    }
    toast.success("Saved — publish the site to update Google and social previews");
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center py-20">
        <Loader2 className="h-6 w-6 animate-spin text-muted-foreground" />
      </div>
    );
  }

  const shareTitle = form.og_title || form.title;
  const shareDescription = form.og_description || form.description;

  return (
    <div className="w-full max-w-4xl mx-auto px-4 sm:px-6 py-8 space-y-6 overflow-x-hidden">
      <div>
        <h1 className="text-2xl font-semibold">Homepage Search & Social</h1>
        <p className="text-sm text-muted-foreground">
          Control how adnex.world appears in Google results and when the link is shared.
        </p>
      </div>

      <Card>
        <CardHeader><CardTitle className="text-base">Google search result</CardTitle></CardHeader>
        <CardContent className="space-y-4">
          <div className="space-y-2">
            <Label htmlFor="title">Page title</Label>
            <Input id="title" value={form.title} onChange={(e) => set("title", e.target.value)} />
            <p className="text-xs text-muted-foreground">{form.title.length} characters — keep under 60.</p>
          </div>
          <div className="space-y-2">
            <Label htmlFor="description">Description</Label>
            <Textarea id="description" rows={3} value={form.description} onChange={(e) => set("description", e.target.value)} />
            <p className="text-xs text-muted-foreground">{form.description.length} characters — aim for 50–160.</p>
          </div>
          <div className="rounded-md border p-4 bg-card/50">
            <div className="text-xs text-muted-foreground">adnex.world</div>
            <div className="text-primary text-lg leading-snug line-clamp-2">{form.title || "Page title"}</div>
            <div className="text-sm text-muted-foreground line-clamp-2">{form.description || "Description"}</div>
          </div>
        </CardContent>
      </Card>

      <Card>
        <CardHeader><CardTitle className="text-base">Social share (WhatsApp, LinkedIn, X, Facebook)</CardTitle></CardHeader>
        <CardContent className="space-y-4">
          <div className="space-y-2">
            <Label htmlFor="og_title">Share headline</Label>
            <Input id="og_title" placeholder="Leave empty to use the page title" value={form.og_title} onChange={(e) => set("og_title", e.target.value)} />
          </div>
          <div className="space-y-2">
            <Label htmlFor="og_description">Share text</Label>
            <Textarea id="og_description" rows={3} placeholder="Leave empty to use the description" value={form.og_description} onChange={(e) => set("og_description", e.target.value)} />
          </div>
          <div className="space-y-2">
            <Label htmlFor="image_url">Share image</Label>
            <Input id="image_url" value={form.image_url} onChange={(e) => set("image_url", e.target.value)} placeholder="/og-investment.jpg or https://…" />
            <div className="flex flex-wrap gap-2">
              {IMAGE_PRESETS.map((p) => (
                <Button key={p.value} type="button" size="sm" variant="outline" onClick={() => set("image_url", p.value)}>
                  {p.label}
                </Button>
              ))}
            </div>
            <p className="text-xs text-muted-foreground">Best at 1200x630 pixels and under a few hundred KB.</p>
          </div>

          <div className="rounded-md border overflow-hidden bg-card/50">
            {form.image_url && (
              <img src={absolute(form.image_url)} alt="Share preview" className="w-full aspect-[1200/630] object-cover" />
            )}
            <div className="p-4">
              <div className="text-xs uppercase text-muted-foreground">adnex.world</div>
              <div className="font-semibold line-clamp-2">{shareTitle || "Share headline"}</div>
              <div className="text-sm text-muted-foreground line-clamp-2">{shareDescription || "Share text"}</div>
            </div>
          </div>
        </CardContent>
      </Card>

      <div className="flex justify-end">
        <Button onClick={save} disabled={saving}>
          {saving ? <Loader2 className="h-4 w-4 animate-spin" /> : <Save className="h-4 w-4" />}
          Save changes
        </Button>
      </div>
    </div>
  );
}
