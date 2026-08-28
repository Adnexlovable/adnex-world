import { useRef, useState } from "react";
import { supabase } from "@/integrations/supabase/client";
import { Button } from "@/components/ui/button";
import { StoredImage } from "./StoredImage";
import { PRODUCT_BUCKET, removeStoredImages } from "@/lib/productImages";
import { toast } from "sonner";
import { Loader2, Upload, X, ImagePlus, ChevronLeft, ChevronRight, Star } from "lucide-react";

interface Props {
  value: string[];
  onChange: (urls: string[]) => void;
  max?: number;
  label?: string;
}

/**
 * Mobile-native uploader: a plain `accept="image/*" multiple` input so iOS and
 * Android show the full system sheet (Photo Library / Take Photo / Files).
 * Thumbnails support reordering, deleting and choosing the primary cover.
 */
export function ImageUploader({ value, onChange, max = 8, label = "Photos" }: Props) {
  const inputRef = useRef<HTMLInputElement>(null);
  const [busy, setBusy] = useState(false);
  const [previews, setPreviews] = useState<string[]>([]);

  const upload = async (files: FileList | null) => {
    if (!files || !files.length) return;
    const list = Array.from(files);
    // Instant client-side previews while the uploads run.
    const localUrls = list.map((f) => URL.createObjectURL(f));
    setPreviews(localUrls);
    setBusy(true);
    try {
      const newPaths: string[] = [];
      for (const file of list) {
        if (value.length + newPaths.length >= max) break;
        if (!file.type.startsWith("image/")) {
          toast.error(`${file.name} is not an image`);
          continue;
        }
        if (file.size > 10 * 1024 * 1024) {
          toast.error(`${file.name} exceeds 10 MB`);
          continue;
        }
        const ext = (file.name.split(".").pop() || "jpg").toLowerCase().replace(/[^a-z0-9]/g, "");
        const path = `${crypto.randomUUID()}.${ext || "jpg"}`;
        const { error: upErr } = await supabase.storage
          .from(PRODUCT_BUCKET)
          .upload(path, file, { cacheControl: "3600", upsert: false, contentType: file.type });
        if (upErr) {
          toast.error(upErr.message);
          continue;
        }
        // Store only the storage path — signed URLs are minted on demand, short-lived.
        newPaths.push(path);
      }
      if (newPaths.length) {
        onChange([...value, ...newPaths]);
        toast.success(`${newPaths.length} photo(s) uploaded`);
      }
    } finally {
      localUrls.forEach((u) => URL.revokeObjectURL(u));
      setPreviews([]);
      setBusy(false);
      if (inputRef.current) inputRef.current.value = "";
    }
  };

  const remove = async (idx: number) => {
    const target = value[idx];
    onChange(value.filter((_, i) => i !== idx));
    if (target) await removeStoredImages([target]);
  };

  const move = (idx: number, dir: -1 | 1) => {
    const next = [...value];
    const to = idx + dir;
    if (to < 0 || to >= next.length) return;
    [next[idx], next[to]] = [next[to], next[idx]];
    onChange(next);
  };

  const makeCover = (idx: number) => {
    if (idx === 0) return;
    const next = [...value];
    const [pick] = next.splice(idx, 1);
    onChange([pick, ...next]);
    toast.success("Cover photo updated");
  };

  return (
    <div className="space-y-3">
      <div className="flex items-center justify-between">
        <span className="text-sm font-medium">{label}</span>
        <span className="text-xs text-muted-foreground">
          {value.length}/{max}
        </span>
      </div>

      <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
        {value.map((url, i) => (
          <div key={`${url}-${i}`} className="space-y-1">
            <div className="relative aspect-square rounded-md overflow-hidden border bg-muted">
              <StoredImage value={url} className="w-full h-full object-cover" />
              <button
                type="button"
                onClick={() => remove(i)}
                className="absolute top-1 right-1 p-1 rounded-full bg-background/90 hover:bg-destructive hover:text-destructive-foreground transition"
                aria-label="Remove photo"
              >
                <X className="h-3.5 w-3.5" />
              </button>
              {i === 0 && (
                <span className="absolute bottom-1 left-1 text-[10px] bg-primary text-primary-foreground px-1.5 py-0.5 rounded">
                  Cover
                </span>
              )}
            </div>
            <div className="flex items-center justify-between gap-1">
              <button
                type="button"
                onClick={() => move(i, -1)}
                disabled={i === 0}
                aria-label="Move photo earlier"
                className="p-1.5 rounded border text-muted-foreground disabled:opacity-30 hover:text-foreground"
              >
                <ChevronLeft className="h-3.5 w-3.5" />
              </button>
              <button
                type="button"
                onClick={() => makeCover(i)}
                aria-label="Set as primary cover"
                className={`p-1.5 rounded border transition ${
                  i === 0 ? "text-primary border-primary" : "text-muted-foreground hover:text-foreground"
                }`}
              >
                <Star className="h-3.5 w-3.5" />
              </button>
              <button
                type="button"
                onClick={() => move(i, 1)}
                disabled={i === value.length - 1}
                aria-label="Move photo later"
                className="p-1.5 rounded border text-muted-foreground disabled:opacity-30 hover:text-foreground"
              >
                <ChevronRight className="h-3.5 w-3.5" />
              </button>
            </div>
          </div>
        ))}

        {previews.map((src, i) => (
          <div
            key={`preview-${i}`}
            className="relative aspect-square rounded-md overflow-hidden border bg-muted"
          >
            <img src={src} alt="" className="w-full h-full object-cover opacity-60" />
            <div className="absolute inset-0 flex items-center justify-center">
              <Loader2 className="h-5 w-5 animate-spin text-primary" />
            </div>
          </div>
        ))}

        {value.length + previews.length < max && (
          <button
            type="button"
            onClick={() => inputRef.current?.click()}
            disabled={busy}
            className="aspect-square rounded-md border-2 border-dashed flex flex-col items-center justify-center gap-1 text-muted-foreground hover:text-foreground hover:border-primary transition disabled:opacity-50"
          >
            {busy ? (
              <Loader2 className="h-5 w-5 animate-spin" />
            ) : (
              <>
                <ImagePlus className="h-5 w-5" />
                <span className="text-[10px]">Add photo</span>
              </>
            )}
          </button>
        )}
      </div>

      <input
        ref={inputRef}
        type="file"
        accept="image/*"
        multiple
        className="hidden"
        onChange={(e) => upload(e.target.files)}
      />

      <Button
        type="button"
        variant="outline"
        size="sm"
        onClick={() => inputRef.current?.click()}
        disabled={busy || value.length >= max}
        className="w-full"
      >
        <Upload className="h-4 w-4" />
        Upload photos (camera or gallery)
      </Button>
      <p className="text-[11px] text-muted-foreground">
        Tap upload to pick from your gallery, take a live photo, or browse files. Use ★ to set the
        cover and the arrows to reorder the gallery.
      </p>
    </div>
  );
}
