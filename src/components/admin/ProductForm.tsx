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
  const fieldDefs = SPEC_FIELDS[kind];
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
    setExtraSpecs(rows.filter((s) => !SPEC_FIELDS[kind].some((f) => f.label === s.label)));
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
      .filter((s) => s.label && s.value),
  ];

  const submit = async (e: React.FormEvent, nextStatus?: ProductStatus) => {
    e.preventDefault();
    const status: ProductStatus = nextStatus ?? form.status ?? "draft";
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
      };
      if (initial?.id) {
        // Snapshot the stored row first so this change can be undone.
        await snapshotProduct(initial.id, `Before save (${status})`);
      }
      const q = initial?.id
        ? supabase.from("admin_products").update(payload).eq("id", initial.id)
        : supabase.from("admin_products").insert(payload);
      const { error } = await q;
      if (error) throw error;
      update("status", status);
      toast.success(
        status === "published"
          ? "Published — live on the site"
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
    <div className="fixed inset-0 z-50 bg-background/80 backdrop-blur overflow-y-auto overflow-x-hidden">
      <div className="min-h-screen flex items-start justify-center p-3 sm:p-4">
        <form
          onSubmit={(e) => submit(e, "published")}
          className="w-full max-w-2xl bg-card border rounded-lg shadow-lg my-4 sm:my-6"
        >
          <div className="sticky top-0 z-10 flex items-center justify-between px-4 sm:px-6 py-4 border-b bg-card rounded-t-lg">
            <h2 className="text-lg font-semibold">
              {initial?.id ? "Edit" : "New"} {KIND_LABEL[kind]}
            </h2>
            <button type="button" onClick={onClose} aria-label="Close" className="p-2 hover:bg-accent rounded">
              <X className="h-4 w-4" />
            </button>
          </div>

          <div className="p-4 sm:p-6 space-y-5">
            <div className="grid sm:grid-cols-2 gap-4">
              <div className="space-y-2 sm:col-span-2">
                <Label htmlFor="title">Name *</Label>
                <Input id="title" value={form.title} onChange={(e) => update("title", e.target.value)} required />
              </div>

              {kind === "machinery" && (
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
                      className={selectClass}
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
                      className={selectClass}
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
              )}

              {kind === "car" && (
                <>
                  <div className="space-y-2">
                    <Label htmlFor="brand">Brand</Label>
                    <Input id="brand" value={form.brand ?? ""} onChange={(e) => update("brand", e.target.value)} placeholder="e.g. Range Rover" />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="model">Model</Label>
                    <Input id="model" value={form.model ?? ""} onChange={(e) => update("model", e.target.value)} placeholder="e.g. Velar P250" />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="category">Category</Label>
                    <Input id="category" value={form.category ?? ""} onChange={(e) => update("category", e.target.value)} placeholder="e.g. Luxury 4x4" />
                  </div>
                </>
              )}

              {kind === "part" && (
                <>
                  <div className="space-y-2">
                    <Label htmlFor="category">Component type *</Label>
                    <select
                      id="category"
                      value={form.category ?? ""}
                      onChange={(e) => update("category", e.target.value)}
                      className={selectClass}
                    >
                      <option value="">Select component type…</option>
                      {PART_CATEGORY_OPTIONS.map((c) => (
                        <option key={c} value={c}>{c}</option>
                      ))}
                    </select>
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="brand">Brand compatibility</Label>
                    <Input id="brand" value={form.brand ?? ""} onChange={(e) => update("brand", e.target.value)} placeholder="e.g. JCB" />
                  </div>
                  <div className="space-y-2 sm:col-span-2">
                    <Label htmlFor="model">Fits models</Label>
                    <Input id="model" value={form.model ?? ""} onChange={(e) => update("model", e.target.value)} placeholder="e.g. 3DX, 4DX" />
                  </div>
                </>
              )}

              {kind !== "part" && (
                <div className="space-y-2">
                  <Label htmlFor="color">Color</Label>
                  <Input id="color" value={form.color ?? ""} onChange={(e) => update("color", e.target.value)} />
                </div>
              )}
              <div className="space-y-2">
                <Label htmlFor="price">Price (OMR)</Label>
                <Input
                  id="price"
                  type="number"
                  inputMode="decimal"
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

            {/* Live specification editor — mirrors the public spec table */}
            <div className="border rounded-md p-4 space-y-4">
              <div>
                <h3 className="text-sm font-semibold">Specifications</h3>
                <p className="text-xs text-muted-foreground">
                  These rows render exactly like this in the public specification table. Blank rows
                  are hidden.
                </p>
              </div>

              <div className="grid sm:grid-cols-2 gap-3">
                {fieldDefs.map((f) => (
                  <div key={f.label} className="space-y-1.5">
                    <Label htmlFor={`spec-${f.label}`} className="text-xs uppercase tracking-wider">
                      {f.label}
                    </Label>
                    {f.options ? (
                      <select
                        id={`spec-${f.label}`}
                        value={specValues[f.label] ?? ""}
                        onChange={(e) =>
                          setSpecValues((s) => ({ ...s, [f.label]: e.target.value }))
                        }
                        className={selectClass}
                      >
                        <option value="">—</option>
                        {f.options.map((o) => (
                          <option key={o} value={o}>{o}</option>
                        ))}
                      </select>
                    ) : (
                      <Input
                        id={`spec-${f.label}`}
                        value={specValues[f.label] ?? ""}
                        placeholder={f.placeholder}
                        onChange={(e) =>
                          setSpecValues((s) => ({ ...s, [f.label]: e.target.value }))
                        }
                      />
                    )}
                  </div>
                ))}
              </div>

              {extraSpecs.length > 0 && (
                <div className="space-y-2">
                  {extraSpecs.map((row, i) => (
                    <div key={i} className="flex gap-2">
                      <Input
                        value={row.label}
                        placeholder="Label"
                        onChange={(e) =>
                          setExtraSpecs((rows) =>
                            rows.map((r, idx) => (idx === i ? { ...r, label: e.target.value } : r)),
                          )
                        }
                      />
                      <Input
                        value={row.value}
                        placeholder="Value"
                        onChange={(e) =>
                          setExtraSpecs((rows) =>
                            rows.map((r, idx) => (idx === i ? { ...r, value: e.target.value } : r)),
                          )
                        }
                      />
                      <Button
                        type="button"
                        variant="ghost"
                        size="icon"
                        aria-label="Remove specification"
                        onClick={() => setExtraSpecs((rows) => rows.filter((_, idx) => idx !== i))}
                      >
                        <Trash2 className="h-4 w-4 text-destructive" />
                      </Button>
                    </div>
                  ))}
                </div>
              )}

              <Button
                type="button"
                variant="outline"
                size="sm"
                onClick={() => setExtraSpecs((rows) => [...rows, { label: "", value: "" }])}
              >
                <Plus className="h-4 w-4" /> Add custom specification
              </Button>
            </div>

            <div className="space-y-2">
              <Label htmlFor="features">Key features (comma separated)</Label>
              <Input
                id="features"
                value={csv(form.features)}
                onChange={(e) => update("features", parseCsv(e.target.value))}
                placeholder="e.g. AC cabin, Low hours, Service history"
              />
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

            <ImageUploader
              value={form.images ?? []}
              onChange={(v) => update("images", v)}
              label={kind === "part" ? "Part photos" : "Multi-angle gallery"}
            />

            <div className="border rounded-md p-3 space-y-1">
              <div className="font-medium text-sm">
                Workflow status:{" "}
                <span className={form.status === "published" ? "text-primary" : "text-amber-500"}>
                  {form.status === "published"
                    ? "Published"
                    : form.status === "in_review"
                      ? "In review"
                      : "Draft"}
                </span>
              </div>
              <div className="text-xs text-muted-foreground">
                Drafts and items in review are saved but stay hidden from the public site until you
                publish them.
              </div>
            </div>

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
            <Button type="button" variant="outline" onClick={onClose}>Cancel</Button>
            <Button
              type="button"
              variant="secondary"
              disabled={busy}
              onClick={(e) => submit(e as unknown as React.FormEvent, "draft")}
            >
              <FileEdit className="h-4 w-4" /> Save draft
            </Button>
            <Button
              type="button"
              variant="outline"
              disabled={busy}
              onClick={(e) => submit(e as unknown as React.FormEvent, "in_review")}
            >
              <Save className="h-4 w-4" /> Send for review
            </Button>
            <Button type="submit" disabled={busy}>
              {busy ? <Loader2 className="h-4 w-4 animate-spin" /> : <Send className="h-4 w-4" />}
              Publish
            </Button>
          </div>

        </form>
      </div>
    </div>
  );
}
