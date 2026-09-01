import { useEffect, useMemo, useState } from "react";
import { supabase } from "@/integrations/supabase/client";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Switch } from "@/components/ui/switch";
import { Textarea } from "@/components/ui/textarea";
import { ImageUploader } from "./ImageUploader";
import { RevisionHistory } from "./RevisionHistory";
import { snapshotProduct } from "@/lib/revisions";
import { toast } from "sonner";
import { Loader2, Save, X, FileEdit } from "lucide-react";
import {
  CATEGORY_OPTIONS,
  PART_CATEGORY_OPTIONS,
  formatSpecText,
  parseSpecText,
  slugifyValue,
  toSpecs,
} from "@/lib/catalog";
import { BRANDS, CAR_CATEGORIES } from "@/data/brands";
import { KIND_LABEL, type InventoryKind } from "@/lib/specFields";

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
  description: "",
  images: [],
  published: false,
  status: "draft",
});

const SPEC_PLACEHOLDER = `Paste the full specification here, one per line:

Engine Model: Perkins 1104D-44T
Engine Power: 92 HP @ 2200 rpm
Operating Weight: 8,070 kg
Year: 2018
Condition: Certified Pre-Owned
Low hours, full service history`;

export function ProductForm({ kind, initial, onClose, onSaved }: Props) {
  const [busy, setBusy] = useState(false);
  const [form, setForm] = useState<ProductRow>({ ...emptyForm(kind), ...initial, kind });
  const [specText, setSpecText] = useState(() =>
    formatSpecText(toSpecs(initial?.specs), initial?.features ?? []),
  );
  const [priceOnRequest, setPriceOnRequest] = useState(
    initial ? initial.price == null : true,
  );

  useEffect(() => {
    setForm({ ...emptyForm(kind), ...initial, kind });
    setSpecText(formatSpecText(toSpecs(initial?.specs), initial?.features ?? []));
    setPriceOnRequest(initial ? initial.price == null : true);
  }, [initial, kind]);

  const update = <K extends keyof ProductRow>(k: K, v: ProductRow[K]) =>
    setForm((f) => ({ ...f, [k]: v }));

  /* ---- Category / brand sources per inventory kind ---- */
  const categories = useMemo(() => {
    if (kind === "machinery") return CATEGORY_OPTIONS.map((c) => c.name);
    if (kind === "car") return CAR_CATEGORIES.map((c) => c.title);
    return PART_CATEGORY_OPTIONS;
  }, [kind]);

  const brands = useMemo(() => {
    if (kind === "machinery") {
      const cat = CATEGORY_OPTIONS.find(
        (c) => slugifyValue(c.name) === slugifyValue(form.category),
      );
      return (cat?.brands ?? []).map((b) => b.name);
    }
    if (kind === "car") {
      const cat = CAR_CATEGORIES.find((c) => c.title === form.category);
      const ids = cat ? cat.brands : Object.keys(BRANDS);
      return ids.map((id) => BRANDS[id]?.name).filter(Boolean) as string[];
    }
    return ["JCB", "CAT", "Komatsu", "Hitachi", "XCMG", "SANY", "Liebherr", "Manitou"];
  }, [kind, form.category]);

  const preview = parseSpecText(specText);

  const selectClass =
    "h-11 w-full rounded-md border border-input bg-background px-3 text-sm disabled:opacity-50";

  const submit = async (status: ProductStatus) => {
    if (!form.title.trim()) return toast.error("Model / title is required");
    if (!form.category) return toast.error("Choose a category");
    const slug = form.slug?.trim() || slugify(form.title);
    setBusy(true);
    try {
      const { specs, highlights } = parseSpecText(specText);
      const payload = {
        kind,
        slug,
        title: form.title.trim(),
        category: form.category || null,
        brand: form.brand || null,
        model: form.model || form.title.trim(),
        price: priceOnRequest || form.price == null ? null : Number(form.price),
        description: form.description || null,
        long_description: form.description || null,
        features: highlights,
        specs: specs as unknown as Record<string, string>[],
        images: form.images ?? [],
        cover_image: (form.images ?? [])[0] ?? null,
        status,
      };
      if (initial?.id) await snapshotProduct(initial.id, `Before save (${status})`);
      const q = initial?.id
        ? supabase.from("admin_products").update(payload).eq("id", initial.id)
        : supabase.from("admin_products").insert(payload);
      const { error } = await q;
      if (error) throw error;
      update("status", status);
      toast.success(
        status === "published"
          ? "Published — live on the site now"
          : "Draft saved — hidden from the public site",
      );
      onSaved();
    } catch (err: any) {
      toast.error(err.message ?? "Save failed");
    } finally {
      setBusy(false);
    }
  };

  return (
    <div className="fixed inset-0 z-50 bg-background/80 backdrop-blur overflow-y-auto overflow-x-hidden">
      <div className="min-h-screen flex items-start justify-center p-3 sm:p-4">
        <form
          onSubmit={(e) => {
            e.preventDefault();
            submit("published");
          }}
          className="w-full max-w-2xl bg-card border rounded-lg shadow-lg my-4 sm:my-6"
        >
          <div className="sticky top-0 z-10 flex items-center justify-between px-4 sm:px-6 py-4 border-b bg-card rounded-t-lg">
            <h2 className="text-lg font-semibold">
              {initial?.id ? "Edit" : "New"} {KIND_LABEL[kind]}
            </h2>
            <button
              type="button"
              onClick={onClose}
              aria-label="Close"
              className="p-2 hover:bg-accent rounded"
            >
              <X className="h-4 w-4" />
            </button>
          </div>

          <div className="p-4 sm:p-6 space-y-6">
            {/* 1. Category & brand */}
            <section className="space-y-3">
              <h3 className="text-xs font-semibold uppercase tracking-widest text-muted-foreground">
                1 · Category &amp; Brand
              </h3>
              <div className="grid sm:grid-cols-2 gap-3">
                <div className="space-y-1.5">
                  <Label htmlFor="category">Category *</Label>
                  <select
                    id="category"
                    className={selectClass}
                    value={form.category ?? ""}
                    onChange={(e) => {
                      update("category", e.target.value);
                      update("brand", "");
                    }}
                  >
                    <option value="">Select category…</option>
                    {categories.map((c) => (
                      <option key={c} value={c}>
                        {c}
                      </option>
                    ))}
                  </select>
                </div>
                <div className="space-y-1.5">
                  <Label htmlFor="brand">Brand</Label>
                  <select
                    id="brand"
                    className={selectClass}
                    value={form.brand ?? ""}
                    onChange={(e) => update("brand", e.target.value)}
                  >
                    <option value="">Select brand…</option>
                    {brands.map((b) => (
                      <option key={b} value={b}>
                        {b}
                      </option>
                    ))}
                  </select>
                </div>
              </div>
            </section>

            {/* 2. Model / title */}
            <section className="space-y-3">
              <h3 className="text-xs font-semibold uppercase tracking-widest text-muted-foreground">
                2 · Model / Title
              </h3>
              <Input
                id="title"
                value={form.title}
                onChange={(e) => update("title", e.target.value)}
                placeholder='e.g. "2018 JCB 3DX Super"'
                className="h-11"
                required
              />
              <Textarea
                rows={2}
                value={form.description ?? ""}
                onChange={(e) => update("description", e.target.value)}
                placeholder="One-line summary shown on listing cards (optional)"
              />
            </section>

            {/* 3. Specifications */}
            <section className="space-y-3">
              <h3 className="text-xs font-semibold uppercase tracking-widest text-muted-foreground">
                3 · Specifications &amp; Key Details
              </h3>
              <Textarea
                rows={10}
                value={specText}
                onChange={(e) => setSpecText(e.target.value)}
                placeholder={SPEC_PLACEHOLDER}
                className="font-mono text-xs leading-relaxed"
              />
              <p className="text-[11px] text-muted-foreground">
                Paste directly from WhatsApp or a supplier sheet. Each{" "}
                <code>Label: Value</code> line becomes a row in the public specification table;
                other lines become key highlights.
              </p>
              {(preview.specs.length > 0 || preview.highlights.length > 0) && (
                <div className="border rounded-md overflow-hidden text-sm">
                  <div className="px-3 py-2 bg-muted text-xs font-medium">
                    Live preview — {preview.specs.length} spec rows
                  </div>
                  {preview.specs.map((s, i) => (
                    <div key={i} className="grid grid-cols-2 gap-2 px-3 py-1.5 border-t text-xs">
                      <span className="text-muted-foreground">{s.label}</span>
                      <span className="font-medium">{s.value}</span>
                    </div>
                  ))}
                  {preview.highlights.length > 0 && (
                    <div className="px-3 py-2 border-t text-xs text-muted-foreground">
                      Highlights: {preview.highlights.join(" · ")}
                    </div>
                  )}
                </div>
              )}
            </section>

            {/* 4. Price */}
            <section className="space-y-3">
              <h3 className="text-xs font-semibold uppercase tracking-widest text-muted-foreground">
                4 · Price &amp; WhatsApp CTA
              </h3>
              <div className="flex items-center justify-between border rounded-md px-3 py-2.5">
                <Label htmlFor="por" className="text-sm">
                  Price on Request (WhatsApp enquiry only)
                </Label>
                <Switch id="por" checked={priceOnRequest} onCheckedChange={setPriceOnRequest} />
              </div>
              {!priceOnRequest && (
                <div className="space-y-1.5">
                  <Label htmlFor="price">Price (OMR)</Label>
                  <Input
                    id="price"
                    type="number"
                    inputMode="decimal"
                    step="0.01"
                    className="h-11"
                    value={form.price ?? ""}
                    onChange={(e) =>
                      update("price", e.target.value === "" ? null : Number(e.target.value))
                    }
                  />
                </div>
              )}
            </section>

            {/* 5. Photos */}
            <section className="space-y-3">
              <h3 className="text-xs font-semibold uppercase tracking-widest text-muted-foreground">
                5 · Multi-Angle Photos
              </h3>
              <ImageUploader
                value={form.images ?? []}
                onChange={(v) => update("images", v)}
                label={kind === "part" ? "Part photos" : "Gallery (first photo is the cover)"}
              />
            </section>

            {initial?.id && (
              <RevisionHistory
                productId={initial.id}
                onRestored={() => {
                  onSaved();
                  onClose();
                }}
              />
            )}
          </div>

          <div className="sticky bottom-0 flex flex-wrap items-center justify-end gap-2 px-4 sm:px-6 py-4 border-t bg-card rounded-b-lg">
            <Button type="button" variant="outline" onClick={onClose}>
              Cancel
            </Button>
            <Button type="button" variant="secondary" disabled={busy} onClick={() => submit("draft")}>
              <FileEdit className="h-4 w-4" /> Save draft
            </Button>
            <Button type="submit" disabled={busy}>
              {busy ? <Loader2 className="h-4 w-4 animate-spin" /> : <Save className="h-4 w-4" />}
              Publish live
            </Button>
          </div>
        </form>
      </div>
    </div>
  );
}
