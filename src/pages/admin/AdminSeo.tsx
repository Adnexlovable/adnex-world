import { useEffect, useMemo, useState } from "react";
import { supabase } from "@/integrations/supabase/client";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import {
  Select,
  SelectContent,
  SelectGroup,
  SelectItem,
  SelectLabel,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { toast } from "sonner";
import { Loader2, Save, Sparkles, Check } from "lucide-react";
import { logAdminActivity } from "@/lib/adminActivity";
import { SHOWCASE_LISTINGS } from "@/data/showcase";

const SITE_URL = "https://www.adnex.world";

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

interface Suggestion extends Omit<Form, "image_url"> {
  tips: string[];
}

const EMPTY: Form = { title: "", description: "", og_title: "", og_description: "", image_url: "" };

const absolute = (v: string) =>
  !v ? "" : v.startsWith("http") ? v : `${SITE_URL}${v.startsWith("/") ? "" : "/"}${v}`;

interface PageOption {
  id: string;
  label: string;
  group: "Pages" | "Products";
  content: string;
}

export default function AdminSeo() {
  const [products, setProducts] = useState<PageOption[]>([]);
  const [pageId, setPageId] = useState("home");
  const [form, setForm] = useState<Form>(EMPTY);
  const [content, setContent] = useState("");
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [thinking, setThinking] = useState(false);
  const [suggestion, setSuggestion] = useState<Suggestion | null>(null);

  useEffect(() => {
    supabase
      .from("admin_products")
      .select("slug, title, description, brand, category")
      .order("title")
      .then(({ data }) => {
        const db = (data ?? []).map((p) => ({
          id: `product:${p.slug}`,
          label: p.title,
          group: "Products" as const,
          content: [p.title, p.brand, p.category, p.description].filter(Boolean).join(" — "),
        }));
        const seen = new Set(db.map((d) => d.id));
        const showcase = SHOWCASE_LISTINGS.filter((l) => !seen.has(`product:${l.slug}`)).map((l) => ({
          id: `product:${l.slug}`,
          label: l.title,
          group: "Products" as const,
          content: [l.title, l.brandName, l.categoryName, l.description].filter(Boolean).join(" — "),
        }));
        setProducts([...db, ...showcase]);
      });
  }, []);

  const pages: PageOption[] = useMemo(
    () => [
      { id: "home", label: "Homepage", group: "Pages", content: "" },
      {
        id: "inventory",
        label: "Inventory page",
        group: "Pages",
        content:
          "Live inventory of heavy machinery (excavators, backhoe loaders, mobile cranes, piling rigs, telehandlers), GCC-spec luxury 4x4 vehicles and genuine spare parts in Oman and the GCC, with photos, specs and WhatsApp enquiry.",
      },
      {
        id: "vision-2040",
        label: "Vision 2040 investment page",
        group: "Pages",
        content:
          "Oman Vision 2040 heavy machinery investment. ROI calculator, 12/24/36-month lease comparisons, asset-backed returns for investors.",
      },
      ...products,
    ],
    [products],
  );
  const current = pages.find((p) => p.id === pageId);

  useEffect(() => {
    setLoading(true);
    setSuggestion(null);
    supabase
      .from("seo_settings")
      .select("title, description, og_title, og_description, image_url")
      .eq("id", pageId)
      .maybeSingle()
      .then(({ data, error }) => {
        if (error) toast.error("Could not load settings");
        setForm(data ? { ...EMPTY, ...data } : EMPTY);
        setLoading(false);
      });
  }, [pageId]);

  useEffect(() => {
    setContent(current?.content ?? "");
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [pageId, products.length]);

  const set = (k: keyof Form, v: string) => setForm((f) => ({ ...f, [k]: v }));

  const save = async () => {
    setSaving(true);
    const { error } = await supabase.from("seo_settings").upsert({ id: pageId, ...form }, { onConflict: "id" });
    setSaving(false);
    if (error) return toast.error(error.message);
    await logAdminActivity({ action: "seo_update", entity: "seo_settings", entityId: pageId, summary: `Updated SEO settings for ${pageId}` });
    toast.success("Saved — publish the site to update Google and social previews");
  };

  const suggest = async () => {
    setThinking(true);
    setSuggestion(null);
    const { data, error } = await supabase.functions.invoke("seo-suggest", {
      body: { page: current?.label ?? pageId, content, current: form },
    });
    setThinking(false);
    if (error || data?.error) {
      let msg = data?.error as string | undefined;
      try {
        msg = msg || (await (error as any)?.context?.json())?.error;
      } catch { /* ignore */ }
      return toast.error(msg || "Could not get suggestions");
    }
    setSuggestion(data as Suggestion);
  };

  const applyAll = () => {
    if (!suggestion) return;
    setForm((f) => ({
      ...f,
      title: suggestion.title,
      description: suggestion.description,
      og_title: suggestion.og_title,
      og_description: suggestion.og_description,
    }));
    toast.success("Applied — review and save");
  };

  const shareTitle = form.og_title || form.title;
  const shareDescription = form.og_description || form.description;

  return (
    <div className="w-full max-w-4xl mx-auto px-4 sm:px-6 py-8 space-y-6 overflow-x-hidden">
      <div className="rounded-2xl border border-[#f99532]/20 bg-[#13161b] p-5">
        <h2 className="text-lg font-semibold">How to connect Google Search Console</h2>
        <ol className="mt-3 list-decimal space-y-2 pl-5 text-sm text-[#f4efe6]/80">
          <li>Open Google Search Console and add a URL-prefix property.</li>
          <li>Enter https://www.adnex.world/ as the property.</li>
          <li>Choose the HTML tag verification method.</li>
          <li>Keep the existing site verification file in public/ if Google already issued one.</li>
          <li>Submit https://www.adnex.world/sitemap.xml after the property is verified.</li>
        </ol>
        <div className="mt-4 rounded-xl border border-[#f99532]/20 p-4 text-sm">
          <p className="font-semibold text-[#f99532]">Your property details</p>
          <p className="mt-2">Property: https://www.adnex.world/</p>
          <p>Sitemap: https://www.adnex.world/sitemap.xml</p>
        </div>
      </div>

      <div>
        <h1 className="text-2xl font-semibold">Search & SEO</h1>
        <p className="text-sm text-muted-foreground">
          Control how each page appears in Google results and when the link is shared.
        </p>
      </div>

      <div className="space-y-2">
        <Label>Page</Label>
        <Select value={pageId} onValueChange={setPageId}>
          <SelectTrigger><SelectValue /></SelectTrigger>
          <SelectContent>
            {(["Pages", "Products"] as const).map((g) => (
              <SelectGroup key={g}>
                <SelectLabel>{g}</SelectLabel>
                {pages.filter((p) => p.group === g).map((p) => (
                  <SelectItem key={p.id} value={p.id}>{p.label}</SelectItem>
                ))}
              </SelectGroup>
            ))}
          </SelectContent>
        </Select>
        {pageId.startsWith("product:") && (
          <p className="text-xs text-muted-foreground">Leave fields empty to use the product's own title, description and first photo.</p>
        )}
      </div>

      <Card className="border-primary/40">
        <CardHeader>
          <CardTitle className="text-base flex items-center gap-2">
            <Sparkles className="h-4 w-4 text-primary" /> AI suggestions
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-3">
          <Label htmlFor="content">Page content</Label>
          <Textarea
            id="content"
            rows={4}
            value={content}
            onChange={(e) => setContent(e.target.value)}
            placeholder="Paste or describe what's on this page: services, key machines, locations, offers…"
          />
          <Button onClick={suggest} disabled={thinking}>
            {thinking ? <Loader2 className="h-4 w-4 animate-spin" /> : <Sparkles className="h-4 w-4" />}
            {thinking ? "Thinking…" : "Suggest optimized copy"}
          </Button>

          {suggestion && (
            <div className="rounded-md border p-4 space-y-3 bg-card/50">
              {([
                ["title", "Search title"],
                ["description", "Search description"],
                ["og_title", "Share headline"],
                ["og_description", "Share text"],
              ] as const).map(([k, l]) => (
                <div key={k} className="flex gap-3 items-start">
                  <div className="flex-1 min-w-0">
                    <div className="text-xs text-muted-foreground">{l} · {suggestion[k].length} chars</div>
                    <div className="text-sm break-words">{suggestion[k]}</div>
                  </div>
                  <Button size="sm" variant="outline" onClick={() => set(k, suggestion[k])}>
                    <Check className="h-3 w-3" /> Use
                  </Button>
                </div>
              ))}
              {suggestion.tips.length > 0 && (
                <ul className="text-xs text-muted-foreground list-disc pl-4 space-y-1">
                  {suggestion.tips.map((t, i) => <li key={i}>{t}</li>)}
                </ul>
              )}
              <Button size="sm" onClick={applyAll}>Use all</Button>
            </div>
          )}
        </CardContent>
      </Card>

      {loading ? (
        <div className="flex items-center justify-center py-20">
          <Loader2 className="h-6 w-6 animate-spin text-muted-foreground" />
        </div>
      ) : (
        <>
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
                <div className="text-xs text-muted-foreground">www.adnex.world</div>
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
                  <div className="text-xs uppercase text-muted-foreground">www.adnex.world</div>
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
        </>
      )}
    </div>
  );
}
