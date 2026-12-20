import { useEffect, useState } from "react";
import { supabase } from "@/integrations/supabase/client";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { ImageUploader } from "./ImageUploader";
import { RevisionHistory } from "./RevisionHistory";
import { snapshotProduct } from "@/lib/revisions";
import { toast } from "sonner";
import { Loader2, Save, X, Plus, Trash2, Send, FileEdit } from "lucide-react";
import { CATEGORY_OPTIONS, PART_CATEGORY_OPTIONS, slugifyValue, toSpecs, type ProductSpec } from "@/lib/catalog";
import { SPEC_FIELDS, KIND_LABEL, type InventoryKind } from "@/lib/specFields";
import { logAdminActivity } from "@/lib/adminActivity";

export type ProductStatus = "draft" | "in_review" | "published";

export interface ProductRow {
  id?: string;
  kind: InventoryKind;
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
  features?: string[];
  specs?: unknown;
  images?: string[];
  published?: boolean;
  status?: ProductStatus;
}

interface Props {
  kind: InventoryKind;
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

const emptyForm = (kind: InventoryKind): ProductRow => ({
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
  features: [],
  images: [],
  published: false,
  status: "draft",
});

export function ProductForm({ kind, initial, onClose, onSaved }: Props) {
  const [busy, setBusy] = useState(false);
  const [form, setForm] = useState<ProductRow>({ ...emptyForm(kind), ...initial, kind });

  /** Known spec fields keyed by their public label + free-form extra rows. */
  const fieldDefs = [
    ...SPEC_FIELDS[kind],
    ...(!SPEC_FIELDS[kind].some((f) => f.label === "Stock Status") ? [{ label: "Stock Status", options: ["Availability on request", "In Stock", "Low Stock", "Made to Order", "Out of Stock"] }] : []),
  ];
  const initialSpecs = toSpecs(initial?.specs);
  const [specValues, setSpecValues] = useState<Record<string, string>>(() =>
    Object.fromEntries(initialSpecs.map((s) => [s.label, s.value])),
  );
  const [extraSpecs, setExtraSpecs] = useState<ProductSpec[]>(() =>
    initialSpecs.filter((s) => !fieldDefs.some((f) => f.label === s.label)),
  );

  useEffect(() => {
    const rows = toSpecs(initial?.specs);
    setForm({ ...emptyForm(kind), ...initial, kind });
    setSpecValues(Object.fromEntries(rows.map((s) => [s.label, s.value])));
    setExtraSpecs(rows.filter((s) => s.label !== "Stock Status" && !SPEC_FIELDS[kind].some((f) => f.label === s.label)));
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

  const buildSpecs = (): ProductSpec[] => [
    ...fieldDefs
      .map((f) => ({ label: f.label, value: (specValues[f.label] ?? "").trim() }))
      .filter((s) => s.value),
    ...extraSpecs
      .map((s) => ({ label: s.label.trim(), value: s.value.trim() }))
      .filter((s) => s.label && s.value && s.label !== "Stock Status"),
  ];

  const submit = async (e: React.FormEvent, nextStatus?: ProductStatus) => {
    e.preventDefault();
    const status: ProductStatus = nextStatus ?? form.status ?? "draft";
    if (!form.title.trim()) return toast.error("Title is required");
    if (form.price != null && (!Number.isFinite(form.price) || form.price < 0)) return toast.error("Enter a valid positive price, or leave it blank");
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
        price:
          form.price === null || form.price === undefined || (form.price as any) === ""
            ? null
            : Number(form.price),
        color: form.color || null,
        description: form.description || null,
        long_description: form.long_description || null,
        variants: form.variants ?? [],
        options: form.options ?? [],
        features: form.features ?? [],
        specs: buildSpecs() as unknown as Record<string, string>[],
        images: form.images ?? [],
        cover_image: (form.images ?? [])[0] ?? null,
        status,
        published: status === "published",
      };
      if (initial?.id) {
        // Snapshot the stored row first so this change can be undone.
        await snapshotProduct(initial.id, `Before save (${status})`);
      }
      const q = initial?.id
        ? supabase.from("admin_products").update(payload).eq("id", initial.id)
        : supabase.from("admin_products").insert(payload);
      const { data: saved, error } = await q.select("id").single();
      if (error) throw error;
      await logAdminActivity({
        action: initial?.id ? "product_update" : "product_create",
        entity: "admin_products",
        entityId: saved?.id ?? initial?.id,
        summary: `${initial?.id ? "Updated" : "Created"} ${kind} listing ${form.title}`,
      });
      update("status", status);
      toast.success(
        status === "published"
          ? "Published — visible in Home → Latest products and Inventory"
          : status === "in_review"
            ? "Sent for review — hidden from the public site"
            : "Draft saved — hidden from the public site",
      );
      onSaved();
    } catch (err: any) {
      toast.error(err.message ?? "Save failed");
    } finally {
      setBusy(false);
    }
  };

  const csv = (arr?: string[]) => (arr ?? []).join(", ");
  const parseCsv = (s: string) => s.split(",").map((x) => x.trim()).filter(Boolean);

  const selectClass =
    "h-10 w-full rounded-md border border-input bg-background px-3 text-sm disabled:opacity-50";

  return (
    <div className="fixed inset-0 z-50 bg-background/90 backdrop-blur overflow-y-auto p-3 sm:p-6">
      <form onSubmit={(e) => submit(e, form.status ?? "draft")} className="mx-auto my-4 w-full max-w-2xl rounded-xl border bg-card shadow-xl">
        <div className="sticky top-0 z-10 flex justify-between items-center gap-4 border-b bg-card p-5 rounded-t-xl">
          <div><h2 className="text-xl font-semibold">{initial?.id ? "Edit product" : "Add product"}</h2><p className="text-xs text-muted-foreground mt-1">Name → Photos → Price / availability → Publish</p></div>
          <button type="button" disabled={busy} onClick={onClose} aria-label="Close product editor" className="p-2"><X className="h-5 w-5" /></button>
        </div>
        <fieldset disabled={busy} className="p-5 sm:p-6 space-y-6">
          <div className="space-y-2"><Label htmlFor="title">1. Product name *</Label><Input id="title" required value={form.title} onChange={(e) => update("title", e.target.value)} placeholder="e.g. JCB 3DX Backhoe Loader — 2018" /></div>
          <div className="space-y-2"><Label>2. Product photos</Label><p className="text-xs text-muted-foreground">The first photo is the main image shown to customers.</p><ImageUploader value={form.images ?? []} onChange={(images) => update("images", images)} label="Add photos" /></div>
          <div className="rounded-lg border p-4 space-y-4"><h3 className="text-sm font-semibold">3. Price & availability</h3><div className="grid sm:grid-cols-2 gap-4">
            <div className="space-y-2"><Label htmlFor="price">Price (OMR)</Label><Input id="price" type="number" min="0" step="0.001" inputMode="decimal" value={form.price ?? ""} onChange={(e) => update("price", e.target.value === "" ? null : Number(e.target.value))} placeholder="Blank = price on request" /></div>
            <div className="space-y-2"><Label htmlFor="stock">Availability</Label><select id="stock" value={specValues["Stock Status"] ?? "Availability on request"} onChange={(e) => setSpecValues((s) => ({ ...s, "Stock Status": e.target.value }))} className={selectClass}>{["Availability on request", "In Stock", "Low Stock", "Made to Order", "Out of Stock"].map((value) => <option key={value} value={value}>{value}</option>)}</select></div>
          </div><p className="text-xs text-muted-foreground">Publishing does not automatically mean the product is in stock.</p></div>
          <div className="space-y-2"><Label htmlFor="desc">Short description (optional)</Label><Textarea id="desc" rows={3} value={form.description ?? ""} onChange={(e) => update("description", e.target.value)} /></div>
          <details className="rounded-lg border p-4">
            <summary className="cursor-pointer text-sm font-semibold">More details & specifications (optional)</summary>
            <div className="space-y-5 mt-5">
              <div className="grid sm:grid-cols-2 gap-4">
                <div className="space-y-2"><Label htmlFor="category">Category</Label><Input id="category" list="product-categories" value={form.category ?? ""} onChange={(e) => update("category", e.target.value)} placeholder="Choose or type a category" /><datalist id="product-categories">{(kind === "part" ? PART_CATEGORY_OPTIONS : [...CATEGORY_OPTIONS.map((c) => c.name), "Forklifts & Material Handling", "Industrial Equipment"]).map((c) => <option key={c} value={c} />)}</datalist></div>
                <div className="space-y-2"><Label htmlFor="brand">Brand</Label><Input id="brand" value={form.brand ?? ""} onChange={(e) => update("brand", e.target.value)} /></div>
                <div className="space-y-2"><Label htmlFor="model">Model</Label><Input id="model" value={form.model ?? ""} onChange={(e) => update("model", e.target.value)} /></div>
                <div className="space-y-2"><Label htmlFor="color">Colour</Label><Input id="color" value={form.color ?? ""} onChange={(e) => update("color", e.target.value)} /></div>
              </div>
              <div className="space-y-2"><Label htmlFor="long">Full description</Label><Textarea id="long" rows={4} value={form.long_description ?? ""} onChange={(e) => update("long_description", e.target.value)} /></div>
              <div className="grid sm:grid-cols-2 gap-4">{fieldDefs.filter((f) => f.label !== "Stock Status").map((f) => <div key={f.label} className="space-y-2"><Label htmlFor={`spec-${f.label}`}>{f.label}</Label>{f.options ? <select id={`spec-${f.label}`} value={specValues[f.label] ?? ""} onChange={(e) => setSpecValues((s) => ({ ...s, [f.label]: e.target.value }))} className={selectClass}><option value="">Not specified</option>{f.options.map((o) => <option key={o} value={o}>{o}</option>)}</select> : <Input id={`spec-${f.label}`} value={specValues[f.label] ?? ""} onChange={(e) => setSpecValues((s) => ({ ...s, [f.label]: e.target.value }))} />}</div>)}</div>
              {extraSpecs.filter((s) => s.label !== "Stock Status").map((row, i) => <div key={i} className="flex gap-2"><Input aria-label="Specification label" value={row.label} onChange={(e) => setExtraSpecs((rows) => rows.map((r) => r === row ? { ...r, label: e.target.value } : r))} /><Input aria-label="Specification value" value={row.value} onChange={(e) => setExtraSpecs((rows) => rows.map((r) => r === row ? { ...r, value: e.target.value } : r))} /><Button type="button" variant="ghost" size="icon" aria-label="Remove specification" onClick={() => setExtraSpecs((rows) => rows.filter((r) => r !== row))}><Trash2 className="h-4 w-4" /></Button></div>)}
              <Button type="button" variant="outline" size="sm" onClick={() => setExtraSpecs((rows) => [...rows, { label: "", value: "" }])}><Plus className="h-4 w-4" /> Add specification</Button>
              {(["features", "variants", "options"] as const).map((key) => <div key={key} className="space-y-2"><Label htmlFor={key} className="capitalize">{key} (comma separated)</Label><Input id={key} value={csv(form[key])} onChange={(e) => update(key, parseCsv(e.target.value))} /></div>)}
              <div className="space-y-2"><Label htmlFor="slug">URL name (automatic)</Label><Input id="slug" value={form.slug ?? ""} placeholder={slugify(form.title)} onChange={(e) => update("slug", e.target.value)} /></div>
              {initial?.id && <RevisionHistory productId={initial.id} onRestored={() => { onSaved(); onClose(); }} />}
            </div>
          </details>
          <p className="rounded-lg bg-muted p-3 text-xs text-muted-foreground">Publish shows this item in Home → Latest products and Inventory. Drafts remain hidden.</p>
        </fieldset>
        <div className="sticky bottom-0 flex flex-wrap justify-end gap-2 border-t bg-card p-4 rounded-b-xl">
          <Button type="button" variant="ghost" disabled={busy} onClick={onClose}>Cancel</Button>
          <Button type="button" variant="outline" disabled={busy} onClick={(e) => submit(e as unknown as React.FormEvent, "draft")}><FileEdit className="h-4 w-4" /> Save draft</Button>
          <Button type="button" disabled={busy} onClick={(e) => submit(e as unknown as React.FormEvent, "published")}>{busy ? <Loader2 className="h-4 w-4 animate-spin" /> : <Send className="h-4 w-4" />} Publish product</Button>
        </div>
      </form>
    </div>
  );
}
