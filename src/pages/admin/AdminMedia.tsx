import { useEffect, useState } from "react";
import { supabase } from "@/integrations/supabase/client";
import { PRODUCT_BUCKET, resolveImageUrl } from "@/lib/productImages";
import { ImageUploader } from "@/components/admin/ImageUploader";
import { StoredImage } from "@/components/admin/StoredImage";
import { Button } from "@/components/ui/button";
import { toast } from "sonner";
import { logAdminActivity } from "@/lib/adminActivity";
import { Loader2, Trash2 } from "lucide-react";

interface MediaItem {
  path: string;
  url: string;
  title: string;
}

export default function AdminMedia() {
  const [items, setItems] = useState<MediaItem[]>([]);
  const [uploads, setUploads] = useState<string[]>([]);
  const [loading, setLoading] = useState(true);

  const load = async () => {
    setLoading(true);
    const { data: products } = await supabase.from("admin_products").select("title, images, cover_image");
    const fromProducts: MediaItem[] = [];
    for (const product of products ?? []) {
      const paths = [
        ...(Array.isArray(product.images) ? product.images.filter((x): x is string => typeof x === "string") : []),
        product.cover_image,
      ].filter((value): value is string => !!value);
      for (const path of paths) {
        fromProducts.push({
          path,
          url: await resolveImageUrl(path),
          title: product.title,
        });
      }
    }

    const { data: listed } = await supabase.storage.from(PRODUCT_BUCKET).list("", { limit: 100 });
    for (const file of listed ?? []) {
      if (!file.name || file.name.endsWith("/")) continue;
      if (fromProducts.some((item) => item.path.includes(file.name))) continue;
      fromProducts.push({
        path: file.name,
        url: await resolveImageUrl(file.name),
        title: file.name,
      });
    }
    setItems(fromProducts);
    setLoading(false);
  };

  useEffect(() => {
    void load();
  }, []);

  const onUploaded = async (paths: string[]) => {
    setUploads(paths);
    if (paths.length) {
      await logAdminActivity({
        action: "photo_upload",
        entity: "storage",
        summary: `Uploaded ${paths.length} photo${paths.length === 1 ? "" : "s"}`,
      });
      toast.success("Photos uploaded to Supabase Storage");
      void load();
    }
  };

  const remove = async (path: string) => {
    if (!confirm("Remove this file from storage? Product records that still reference it will lose the image.")) return;
    const storagePath = path.replace(/^\/+/, "");
    const { error } = await supabase.storage.from(PRODUCT_BUCKET).remove([storagePath]);
    if (error) return toast.error(error.message);
    await logAdminActivity({ action: "photo_delete", entity: "storage", entityId: storagePath, summary: `Deleted photo ${storagePath}` });
    toast.success("Photo removed");
    void load();
  };

  return (
    <div className="space-y-6">
      <header>
        <h1 className="text-3xl font-semibold">Photos / Media</h1>
        <p className="mt-1 text-sm text-[#f4efe6]/65">Upload homepage hero images and review catalogue photos. The public hero stays on the original artwork until a replacement is saved.</p>
      </header>

      <div className="grid gap-4 md:grid-cols-2">
        {(
          [
            { key: "hero_mobile_image" as const, label: "Mobile Home Screen hero" },
            { key: "hero_desktop_image" as const, label: "Desktop / Laptop Home Screen hero" },
          ]
        ).map((slot) => (
          <div key={slot.key} className="rounded-2xl border border-[#f99532]/25 bg-[#13161b] p-5">
            <p className="mb-3 font-semibold">{slot.label}</p>
            <ImageUploader
              value={[]}
              onChange={async (paths) => {
                if (!paths[0]) return;
                await supabase
                  .from("homepage_content")
                  .upsert(
                    slot.key === "hero_mobile_image"
                      ? { id: "home", hero_mobile_image: paths[0] }
                      : { id: "home", hero_desktop_image: paths[0] },
                    { onConflict: "id" },
                  );
                await logAdminActivity({ action: "photo_upload", entity: "homepage_content", summary: `Updated ${slot.label}` });
                toast.success(`${slot.label} saved`);
              }}
              label={`Upload ${slot.label}`}
            />
            <Button
              className="mt-3 bg-[#f99532] text-[#0e0d0c] hover:bg-[#C88A2E]"
              onClick={async () => {
                await supabase
                  .from("homepage_content")
                  .upsert(
                    slot.key === "hero_mobile_image"
                      ? { id: "home", hero_mobile_image: null }
                      : { id: "home", hero_desktop_image: null },
                    { onConflict: "id" },
                  );
                toast.success("Restored original hero");
              }}
            >
              Use original
            </Button>
          </div>
        ))}
      </div>

      <div className="rounded-2xl border border-[#f99532]/20 bg-[#13161b] p-5">
        <ImageUploader value={uploads} onChange={onUploaded} label="Upload photos" />
      </div>

      {loading ? (
        <div className="flex justify-center py-12">
          <Loader2 className="h-6 w-6 animate-spin text-[#D99B38]" />
        </div>
      ) : (
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {items.map((item) => (
            <article key={`${item.title}-${item.path}`} className="overflow-hidden rounded-xl border border-[#C88A2E]/20 bg-[#131820]">
              {item.url ? (
                <StoredImage value={item.path} alt={item.title} className="h-40 w-full object-cover" />
              ) : (
                <div className="flex h-40 items-center justify-center text-sm text-[#F4EFE4]/50">Preview unavailable</div>
              )}
              <div className="flex items-center justify-between gap-2 p-3">
                <div className="min-w-0">
                  <p className="truncate text-sm">{item.title}</p>
                  <p className="truncate font-mono text-[10px] text-[#D99B38]">{item.path}</p>
                </div>
                <Button size="icon" variant="ghost" onClick={() => remove(item.path)} aria-label="Delete photo">
                  <Trash2 className="h-4 w-4 text-red-300" />
                </Button>
              </div>
            </article>
          ))}
        </div>
      )}
    </div>
  );
}
