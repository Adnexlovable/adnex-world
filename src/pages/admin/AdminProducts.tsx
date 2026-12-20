import { useEffect, useState, useCallback } from "react";
import { useSearchParams } from "react-router-dom";
import { supabase } from "@/integrations/supabase/client";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card, CardContent } from "@/components/ui/card";
import { ProductForm, ProductRow } from "@/components/admin/ProductForm";
import { StoredImage } from "@/components/admin/StoredImage";
import { removeStoredImages } from "@/lib/productImages";
import { toast } from "sonner";

import { Plus, Pencil, Trash2, Loader2, Search, ImageOff, LayoutGrid, List } from "lucide-react";
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
} from "@/components/ui/alert-dialog";

import { KIND_LABEL, type InventoryKind } from "@/lib/specFields";
import { logAdminActivity } from "@/lib/adminActivity";

interface Props {
  kind: InventoryKind;
}

export default function AdminProducts({ kind }: Props) {
  const [rows, setRows] = useState<ProductRow[]>([]);
  const [loading, setLoading] = useState(true);
  const [editing, setEditing] = useState<ProductRow | null>(null);
  const [creating, setCreating] = useState(false);
  const [query, setQuery] = useState("");
  const [statusFilter, setStatusFilter] = useState<"all" | "draft" | "in_review" | "published">(
    "all",
  );

  const [view, setView] = useState<"site" | "list">("site");
  const [delId, setDelId] = useState<string | null>(null);
  const [params, setParams] = useSearchParams();

  // "Add New Inventory" from the dashboard deep-links straight into the form.
  useEffect(() => {
    if (params.get("new") === "1") {
      setCreating(true);
      params.delete("new");
      setParams(params, { replace: true });
    }
  }, [params, setParams]);

  const load = useCallback(async () => {
    setLoading(true);
    const { data, error } = await supabase
      .from("admin_products")
      .select("*")
      .eq("kind", kind)
      .order("created_at", { ascending: false });
    if (error) toast.error(error.message);
    setRows((data as any) ?? []);
    setLoading(false);
  }, [kind]);

  useEffect(() => {
    load();
  }, [load]);

  const del = async () => {
    if (!delId) return;
    const row = rows.find((x) => x.id === delId);
    const { error } = await supabase.from("admin_products").delete().eq("id", delId);
    if (error) toast.error(error.message);
    else {
      // Physically remove the files so no outstanding URL can keep serving them.
      await removeStoredImages(row?.images ?? []);
      await logAdminActivity({
        action: "product_delete",
        entity: "admin_products",
        entityId: delId,
        summary: `Deleted ${kind} listing ${row?.title ?? delId}`,
      });
      toast.success("Deleted");
      setRows((r) => r.filter((x) => x.id !== delId));
    }
    setDelId(null);
  };


  const statusOf = (r: ProductRow): "draft" | "in_review" | "published" =>
    ((r as any).status as "draft" | "in_review" | "published") ??
    (r.published ? "published" : "draft");

  const STATUS_META = {
    published: { label: "Published", cls: "bg-primary/15 text-primary" },
    in_review: { label: "In review", cls: "bg-amber-500/15 text-amber-500" },
    draft: { label: "Draft", cls: "bg-muted text-muted-foreground" },
  } as const;

  const counts = {
    all: rows.length,
    draft: rows.filter((r) => statusOf(r) === "draft").length,
    in_review: rows.filter((r) => statusOf(r) === "in_review").length,
    published: rows.filter((r) => statusOf(r) === "published").length,
  };

  const filtered = rows
    .filter((r) => statusFilter === "all" || statusOf(r) === statusFilter)
    .filter((r) =>
      [r.title, r.brand, r.model, r.category]
        .filter(Boolean)
        .join(" ")
        .toLowerCase()
        .includes(query.toLowerCase()),
    );

  const label = KIND_LABEL[kind];


  return (
    <div className="space-y-5">
      <header className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h1 className="text-2xl font-bold">{label}</h1>
          <p className="text-sm text-muted-foreground">
            {rows.length} item{rows.length === 1 ? "" : "s"}
          </p>
        </div>
        <Button onClick={() => setCreating(true)}>
          <Plus className="h-4 w-4" /> Add {label}
        </Button>
      </header>

      <div className="relative">
        <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
        <Input
          placeholder="Search by name, brand, model..."
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          className="pl-9"
        />
      </div>

      <div className="flex flex-wrap items-center gap-2">
        <div className="flex rounded-full border border-border p-0.5 mr-1">
          <button type="button" onClick={() => setView("site")} aria-label="Website view"
            className={`rounded-full px-3 py-1 text-xs flex items-center gap-1 ${view === "site" ? "bg-primary text-primary-foreground" : "text-muted-foreground"}`}>
            <LayoutGrid className="h-3 w-3" /> Website view
          </button>
          <button type="button" onClick={() => setView("list")} aria-label="List view"
            className={`rounded-full px-3 py-1 text-xs flex items-center gap-1 ${view === "list" ? "bg-primary text-primary-foreground" : "text-muted-foreground"}`}>
            <List className="h-3 w-3" /> List
          </button>
        </div>
        {(["all", "draft", "in_review", "published"] as const).map((s) => (
          <button
            key={s}
            type="button"
            onClick={() => setStatusFilter(s)}
            className={`rounded-full border px-3 py-1 text-xs transition ${
              statusFilter === s
                ? "border-primary text-primary bg-primary/10"
                : "border-border text-muted-foreground hover:text-foreground"
            }`}
          >
            {s === "all" ? "All" : STATUS_META[s].label} ({counts[s]})
          </button>
        ))}
      </div>

      {loading ? (
        <div className="py-12 flex justify-center">
          <Loader2 className="h-6 w-6 animate-spin text-muted-foreground" />
        </div>
      ) : filtered.length === 0 ? (
        <Card>
          <CardContent className="py-12 text-center text-sm text-muted-foreground">
            No items yet. Click <strong>Add</strong> to create one.
          </CardContent>
        </Card>
      ) : view === "site" ? (
        <div className="grid gap-5 sm:grid-cols-2 xl:grid-cols-3">
          {filtered.map((r) => (
            <article key={r.id} className="group relative overflow-hidden rounded-2xl border border-border bg-card shadow-lg">
              <div className="relative aspect-[4/3] bg-muted">
                {r.images?.[0] ? (
                  <StoredImage value={r.images[0]} alt={r.title} className="absolute inset-0 w-full h-full object-cover transition-transform duration-500 group-hover:scale-105" />
                ) : (
                  <div className="absolute inset-0 flex items-center justify-center"><ImageOff className="h-10 w-10 text-muted-foreground" /></div>
                )}
                <div className="absolute inset-0 bg-gradient-to-t from-background via-background/30 to-transparent" />
                <span className={`absolute top-3 left-3 rounded-full px-2.5 py-1 text-[11px] font-semibold backdrop-blur ${STATUS_META[statusOf(r)].cls}`}>
                  {STATUS_META[statusOf(r)].label}
                </span>
                <div className="absolute top-3 right-3 flex gap-1">
                  <Button size="icon" variant="secondary" className="h-8 w-8" onClick={() => setEditing(r)} aria-label="Edit">
                    <Pencil className="h-4 w-4" />
                  </Button>
                  <Button size="icon" variant="secondary" className="h-8 w-8" onClick={() => setDelId(r.id!)} aria-label="Delete">
                    <Trash2 className="h-4 w-4 text-destructive" />
                  </Button>
                </div>
                <div className="absolute bottom-0 inset-x-0 p-4">
                  <p className="text-[11px] uppercase tracking-[0.2em] text-primary">{r.category || label}</p>
                  <h3 className="font-display text-xl uppercase tracking-wide leading-tight line-clamp-2">{r.title}</h3>
                  <p className="text-xs text-muted-foreground truncate">{[r.brand, r.model].filter(Boolean).join(" · ")}</p>
                </div>
              </div>
              <div className="flex items-center justify-between px-4 py-3 border-t border-border">
                <span className="text-sm font-semibold text-primary">{r.price != null ? `OMR ${r.price}` : "Price on request"}</span>
                <span className="text-xs text-muted-foreground">{r.images?.length ?? 0} photos</span>
              </div>
            </article>
          ))}
        </div>
      ) : (
        <div className="grid gap-3">
          {filtered.map((r) => (
            <Card key={r.id}>
              <CardContent className="p-3 flex gap-3 items-center">
                <div className="h-16 w-16 rounded-md overflow-hidden bg-muted flex-shrink-0 flex items-center justify-center">
                  {r.images?.[0] ? (
                    <StoredImage value={r.images[0]} alt={r.title} className="w-full h-full object-cover" />

                  ) : (
                    <ImageOff className="h-6 w-6 text-muted-foreground" />
                  )}
                </div>
                <div className="flex-1 min-w-0">
                  <div className="font-medium truncate">{r.title}</div>
                  <div className="text-xs text-muted-foreground truncate">
                    {[r.brand, r.model, r.category].filter(Boolean).join(" · ")}
                  </div>
                  <div className="text-xs mt-0.5 flex items-center gap-2">
                    {r.price != null && <span className="text-primary font-medium">OMR {r.price}</span>}
                    <span className={`rounded-full px-2 py-0.5 text-[10px] font-medium ${STATUS_META[statusOf(r)].cls}`}>
                      {STATUS_META[statusOf(r)].label}
                    </span>
                  </div>
                </div>
                <div className="flex gap-1">
                  <Button size="icon" variant="ghost" onClick={() => setEditing(r)} aria-label="Edit">
                    <Pencil className="h-4 w-4" />
                  </Button>
                  <Button size="icon" variant="ghost" onClick={() => setDelId(r.id!)} aria-label="Delete">
                    <Trash2 className="h-4 w-4 text-destructive" />
                  </Button>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      )}

      {(creating || editing) && (
        <ProductForm
          kind={kind}
          initial={editing}
          onClose={() => {
            setCreating(false);
            setEditing(null);
          }}
          onSaved={() => {
            setCreating(false);
            setEditing(null);
            load();
          }}
        />
      )}

      <AlertDialog open={!!delId} onOpenChange={(o) => !o && setDelId(null)}>
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle>Delete this item?</AlertDialogTitle>
            <AlertDialogDescription>This cannot be undone.</AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel>Cancel</AlertDialogCancel>
            <AlertDialogAction onClick={del}>Delete</AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    </div>
  );
}