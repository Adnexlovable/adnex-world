import { useEffect, useState, useCallback } from "react";
import { supabase } from "@/integrations/supabase/client";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Switch } from "@/components/ui/switch";
import { Card, CardContent } from "@/components/ui/card";
import { ImageUploader } from "@/components/admin/ImageUploader";
import { toast } from "sonner";
import { Plus, Pencil, Trash2, Loader2, X, Save, ImageOff } from "lucide-react";
import { logAdminActivity } from "@/lib/adminActivity";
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

interface Brand {
  id?: string;
  kind: "machinery" | "car";
  slug: string;
  name: string;
  description?: string | null;
  logo?: string | null;
  hero_image?: string | null;
  published?: boolean;
}

const slugify = (s: string) =>
  s.toLowerCase().trim().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");

export default function AdminBrands() {
  const [rows, setRows] = useState<Brand[]>([]);
  const [loading, setLoading] = useState(true);
  const [editing, setEditing] = useState<Brand | null>(null);
  const [delId, setDelId] = useState<string | null>(null);

  const load = useCallback(async () => {
    setLoading(true);
    const { data, error } = await supabase
      .from("admin_brands")
      .select("*")
      .order("created_at", { ascending: false });
    if (error) toast.error(error.message);
    setRows((data as any) ?? []);
    setLoading(false);
  }, []);

  useEffect(() => {
    load();
  }, [load]);

  const blank = (): Brand => ({
    kind: "machinery",
    slug: "",
    name: "",
    description: "",
    logo: "",
    hero_image: "",
    published: true,
  });

  const del = async () => {
    if (!delId) return;
    const { error } = await supabase.from("admin_brands").delete().eq("id", delId);
    if (error) toast.error(error.message);
    else {
      await logAdminActivity({ action: "brand_delete", entity: "admin_brands", entityId: delId, summary: "Deleted a brand" });
      toast.success("Deleted");
      setRows((r) => r.filter((x) => x.id !== delId));
    }
    setDelId(null);
  };

  const save = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!editing) return;
    if (!editing.name.trim()) return toast.error("Name required");
    const slug = editing.slug?.trim() || slugify(editing.name);
    const payload = {
      kind: editing.kind,
      slug,
      name: editing.name.trim(),
      description: editing.description || null,
      logo: editing.logo || null,
      hero_image: editing.hero_image || null,
      published: !!editing.published,
    };
    const q = editing.id
      ? supabase.from("admin_brands").update(payload).eq("id", editing.id)
      : supabase.from("admin_brands").insert(payload);
    const { error } = await q;
    if (error) return toast.error(error.message);
    await logAdminActivity({
      action: editing.id ? "brand_update" : "brand_create",
      entity: "admin_brands",
      entityId: editing.id,
      summary: `${editing.id ? "Updated" : "Created"} brand ${editing.name}`,
    });
    toast.success("Saved");
    setEditing(null);
    load();
  };

  return (
    <div className="space-y-5">
      <header className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold">Brands & Collections</h1>
          <p className="text-sm text-muted-foreground">{rows.length} brand(s)</p>
        </div>
        <Button onClick={() => setEditing(blank())}>
          <Plus className="h-4 w-4" /> Add Brand
        </Button>
      </header>

      {loading ? (
        <div className="py-12 flex justify-center">
          <Loader2 className="h-6 w-6 animate-spin text-muted-foreground" />
        </div>
      ) : rows.length === 0 ? (
        <Card>
          <CardContent className="py-12 text-center text-sm text-muted-foreground">
            No brands yet.
          </CardContent>
        </Card>
      ) : (
        <div className="grid gap-3">
          {rows.map((b) => (
            <Card key={b.id}>
              <CardContent className="p-3 flex gap-3 items-center">
                <div className="h-14 w-14 rounded-md overflow-hidden bg-muted flex-shrink-0 flex items-center justify-center">
                  {b.logo ? (
                    <img src={b.logo} alt={b.name} className="w-full h-full object-contain" />
                  ) : (
                    <ImageOff className="h-5 w-5 text-muted-foreground" />
                  )}
                </div>
                <div className="flex-1 min-w-0">
                  <div className="font-medium truncate">{b.name}</div>
                  <div className="text-xs text-muted-foreground capitalize">{b.kind}</div>
                </div>
                <Button size="icon" variant="ghost" onClick={() => setEditing(b)}>
                  <Pencil className="h-4 w-4" />
                </Button>
                <Button size="icon" variant="ghost" onClick={() => setDelId(b.id!)}>
                  <Trash2 className="h-4 w-4 text-destructive" />
                </Button>
              </CardContent>
            </Card>
          ))}
        </div>
      )}

      {editing && (
        <div className="fixed inset-0 z-50 bg-background/80 backdrop-blur overflow-y-auto">
          <div className="min-h-screen flex items-start justify-center p-4">
            <form onSubmit={save} className="w-full max-w-xl bg-card border rounded-lg shadow-lg my-6">
              <div className="sticky top-0 flex items-center justify-between px-6 py-4 border-b bg-card rounded-t-lg">
                <h2 className="text-lg font-semibold">{editing.id ? "Edit Brand" : "New Brand"}</h2>
                <button type="button" onClick={() => setEditing(null)} className="p-2 hover:bg-accent rounded">
                  <X className="h-4 w-4" />
                </button>
              </div>
              <div className="p-6 space-y-4">
                <div className="space-y-2">
                  <Label>Name *</Label>
                  <Input value={editing.name} onChange={(e) => setEditing({ ...editing, name: e.target.value })} required />
                </div>
                <div className="space-y-2">
                  <Label>Type</Label>
                  <select
                    value={editing.kind}
                    onChange={(e) => setEditing({ ...editing, kind: e.target.value as "machinery" | "car" })}
                    className="w-full h-10 rounded-md border border-input bg-background px-3 text-sm"
                  >
                    <option value="machinery">Machinery</option>
                    <option value="car">Cars</option>
                  </select>
                </div>
                <div className="space-y-2">
                  <Label>Description</Label>
                  <Textarea rows={3} value={editing.description ?? ""} onChange={(e) => setEditing({ ...editing, description: e.target.value })} />
                </div>
                <ImageUploader
                  label="Logo"
                  max={1}
                  value={editing.logo ? [editing.logo] : []}
                  onChange={(v) => setEditing({ ...editing, logo: v[0] ?? "" })}
                />
                <ImageUploader
                  label="Hero Image"
                  max={1}
                  value={editing.hero_image ? [editing.hero_image] : []}
                  onChange={(v) => setEditing({ ...editing, hero_image: v[0] ?? "" })}
                />
                <div className="flex items-center justify-between border rounded-md p-3">
                  <div>
                    <div className="font-medium text-sm">Published</div>
                    <div className="text-xs text-muted-foreground">Visible on the public storefront</div>
                  </div>
                  <Switch checked={!!editing.published} onCheckedChange={(v) => setEditing({ ...editing, published: v })} />
                </div>
              </div>
              <div className="sticky bottom-0 flex items-center justify-end gap-2 px-6 py-4 border-t bg-card rounded-b-lg">
                <Button type="button" variant="outline" onClick={() => setEditing(null)}>Cancel</Button>
                <Button type="submit">
                  <Save className="h-4 w-4" /> Save
                </Button>
              </div>
            </form>
          </div>
        </div>
      )}

      <AlertDialog open={!!delId} onOpenChange={(o) => !o && setDelId(null)}>
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle>Delete this brand?</AlertDialogTitle>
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