import { useEffect, useState } from "react";
import { supabase } from "@/integrations/supabase/client";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Switch } from "@/components/ui/switch";
import { ImageUploader } from "./ImageUploader";
import { toast } from "sonner";
import { Loader2, Save, X } from "lucide-react";
import { CATEGORY_OPTIONS, slugifyValue } from "@/lib/catalog";

export interface ProductRow {
  id?: string;
  kind: "machinery" | "car";
  slug: string;
  title: string;
  category?: string | null;
  brand?: string | null;
  model?: string | null;
  price?: number | null;
  color?: string | null;
  description?: string | null;
  long_description?: string | null;
  variants?: string[];
  options?: string[];
  images?: string[];
  published?: boolean;
}

interface Props {
  kind: "machinery" | "car";
  initial?: ProductRow | null;
  onClose: () => void;
  onSaved: () => void;
}

const slugify = (s: string) =>
  s
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "");

export function ProductForm({ kind, initial, onClose, onSaved }: Props) {
  const [busy, setBusy] = useState(false);
  const [form, setForm] = useState<ProductRow>({
    kind,
    slug: "",
    title: "",
    category: "",
    brand: "",
    model: "",
    price: null,
    color: "",
    description: "",
    long_description: "",
    variants: [],
    options: [],
    images: [],
    published: true,
    ...initial,
  });

  useEffect(() => {
    if (initial) setForm({ kind, variants: [], options: [], images: [], ...initial });
  }, [initial, kind]);

  const selectedCategory = CATEGORY_OPTIONS.find(
    (c) => slugifyValue(c.name) === slugifyValue(form.category),
  );
  const brandOptions = selectedCategory?.brands ?? [];
  const selectedBrand = brandOptions.find(
    (b) => slugifyValue(b.name) === slugifyValue(form.brand),
  );
  const modelOptions = (selectedBrand?.models ?? []).map((m) => m.name);

  const update = <K extends keyof ProductRow>(k: K, v: ProductRow[K]) =>
    setForm((f) => ({ ...f, [k]: v }));

  const submit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!form.title.trim()) return toast.error("Title is required");
    const slug = form.slug?.trim() || slugify(form.title);
    setBusy(true);
    try {
      const payload = {
        kind,
        slug,
        title: form.title.trim(),
        category: form.category || null,
        brand: form.brand || null,
        model: form.model || null,
        price: form.price === null || form.price === undefined || (form.price as any) === "" ? null : Number(form.price),
        color: form.color || null,
        description: form.description || null,
        long_description: form.long_description || null,
        variants: form.variants ?? [],
        options: form.options ?? [],
        images: form.images ?? [],
        cover_image: (form.images ?? [])[0] ?? null,
        published: !!form.published,
      };
      const q = initial?.id
        ? supabase.from("admin_products").update(payload).eq("id", initial.id)
        : supabase.from("admin_products").insert(payload);
      const { error } = await q;
      if (error) throw error;
      toast.success(initial?.id ? "Product updated" : "Product created");
      onSaved();
    } catch (err: any) {
      toast.error(err.message ?? "Save failed");
    } finally {
      setBusy(false);
    }
  };

  const csv = (arr?: string[]) => (arr ?? []).join(", ");
  const parseCsv = (s: string) => s.split(",").map((x) => x.trim()).filter(Boolean);

  return (
    <div className="fixed inset-0 z-50 bg-background/80 backdrop-blur overflow-y-auto">
      <div className="min-h-screen flex items-start justify-center p-4">
        <form
          onSubmit={submit}
          className="w-full max-w-2xl bg-card border rounded-lg shadow-lg my-6"
        >
          <div className="sticky top-0 z-10 flex items-center justify-between px-6 py-4 border-b bg-card rounded-t-lg">
            <h2 className="text-lg font-semibold">
              {initial?.id ? "Edit" : "New"} {kind === "machinery" ? "Machine" : "Car"}
            </h2>
            <button type="button" onClick={onClose} aria-label="Close" className="p-2 hover:bg-accent rounded">
              <X className="h-4 w-4" />
            </button>
          </div>

          <div className="p-6 space-y-5">
            <div className="grid sm:grid-cols-2 gap-4">
              <div className="space-y-2 sm:col-span-2">
                <Label htmlFor="title">Name *</Label>
                <Input id="title" value={form.title} onChange={(e) => update("title", e.target.value)} required />
              </div>
              {kind === "machinery" ? (
                <>
                  <div className="space-y-2">
                    <Label htmlFor="category">Category *</Label>
                    <select
                      id="category"
                      value={form.category ?? ""}
                      onChange={(e) => {
                        update("category", e.target.value);
                        update("brand", "");
                        update("model", "");
                      }}
                      className="h-10 w-full rounded-md border border-input bg-background px-3 text-sm"
                    >
                      <option value="">Select category…</option>
                      {CATEGORY_OPTIONS.map((c) => (
                        <option key={c.id} value={c.name}>{c.name}</option>
                      ))}
                    </select>
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="brand">Brand</Label>
                    <select
                      id="brand"
                      value={form.brand ?? ""}
                      onChange={(e) => {
                        update("brand", e.target.value);
                        update("model", "");
                      }}
                      disabled={brandOptions.length === 0}
                      className="h-10 w-full rounded-md border border-input bg-background px-3 text-sm disabled:opacity-50"
                    >
                      <option value="">
                        {brandOptions.length ? "Select brand…" : "Select a category first"}
                      </option>
                      {brandOptions.map((b) => (
                        <option key={b.id} value={b.name}>{b.name}</option>
                      ))}
                    </select>
                  </div>
                  <div className="space-y-2 sm:col-span-2">
                    <Label htmlFor="model">Model</Label>
                    <Input
                      id="model"
                      list="model-options"
                      value={form.model ?? ""}
                      onChange={(e) => update("model", e.target.value)}
                      placeholder={modelOptions[0] ? `e.g. ${modelOptions[0]}` : "Model name"}
                    />
                    <datalist id="model-options">
                      {modelOptions.map((m) => (
                        <option key={m} value={m} />
                      ))}
                    </datalist>
                  </div>
                </>
              ) : (
                <>
                  <div className="space-y-2">
                    <Label htmlFor="brand">Brand</Label>
                    <Input id="brand" value={form.brand ?? ""} onChange={(e) => update("brand", e.target.value)} />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="model">Model</Label>
                    <Input id="model" value={form.model ?? ""} onChange={(e) => update("model", e.target.value)} />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="category">Category</Label>
                    <Input id="category" value={form.category ?? ""} onChange={(e) => update("category", e.target.value)} />
                  </div>
                </>
              )}

              <div className="space-y-2">
                <Label htmlFor="color">Color</Label>
                <Input id="color" value={form.color ?? ""} onChange={(e) => update("color", e.target.value)} />
              </div>
              <div className="space-y-2">
                <Label htmlFor="price">Price (OMR)</Label>
                <Input
                  id="price"
                  type="number"
                  step="0.01"
                  value={form.price ?? ""}
                  onChange={(e) => update("price", e.target.value === "" ? null : Number(e.target.value))}
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="slug">URL Slug (auto)</Label>
                <Input id="slug" value={form.slug ?? ""} placeholder={slugify(form.title)} onChange={(e) => update("slug", e.target.value)} />
              </div>
            </div>

            <div className="space-y-2">
              <Label htmlFor="desc">Short description</Label>
              <Textarea id="desc" rows={2} value={form.description ?? ""} onChange={(e) => update("description", e.target.value)} />
            </div>
            <div className="space-y-2">
              <Label htmlFor="long">Full description</Label>
              <Textarea id="long" rows={4} value={form.long_description ?? ""} onChange={(e) => update("long_description", e.target.value)} />
            </div>

            <div className="space-y-2">
              <Label htmlFor="variants">Variants (comma separated)</Label>
              <Input
                id="variants"
                value={csv(form.variants)}
                onChange={(e) => update("variants", parseCsv(e.target.value))}
                placeholder="e.g. Standard, Long Reach, Heavy Duty"
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="options">Options (comma separated)</Label>
              <Input
                id="options"
                value={csv(form.options)}
                onChange={(e) => update("options", parseCsv(e.target.value))}
                placeholder="e.g. AC Cabin, GPS, Auxiliary Hydraulics"
              />
            </div>

            <ImageUploader value={form.images ?? []} onChange={(v) => update("images", v)} />

            <div className="flex items-center justify-between border rounded-md p-3">
              <div>
                <div className="font-medium text-sm">Published</div>
                <div className="text-xs text-muted-foreground">Visible on the public storefront</div>
              </div>
              <Switch checked={!!form.published} onCheckedChange={(v) => update("published", v)} />
            </div>
          </div>

          <div className="sticky bottom-0 flex items-center justify-end gap-2 px-6 py-4 border-t bg-card rounded-b-lg">
            <Button type="button" variant="outline" onClick={onClose}>Cancel</Button>
            <Button type="submit" disabled={busy}>
              {busy ? <Loader2 className="h-4 w-4 animate-spin" /> : <Save className="h-4 w-4" />}
              Save
            </Button>
          </div>
        </form>
      </div>
    </div>
  );
}