import { useRef, useState } from "react";
import { Button } from "@/components/ui/button";
import { Progress } from "@/components/ui/progress";
import { StoredImage } from "./StoredImage";
import { removeStoredImages } from "@/lib/productImages";
import { MAX_UPLOAD_BYTES, uploadImage, validateFile } from "@/lib/uploads";
import { toast } from "sonner";
import {
  AlertTriangle,
  ChevronLeft,
  ChevronRight,
  ImagePlus,
  Loader2,
  RotateCcw,
  Star,
  Upload,
  X,
} from "lucide-react";

interface Props {
  value: string[];
  onChange: (urls: string[]) => void;
  max?: number;
  label?: string;
}

interface Job {
  id: string;
  file: File;
  preview: string;
  progress: number;
  status: "uploading" | "error";
  error?: string;
  attempts: number;
}

const MAX_AUTO_RETRIES = 2;

/**
 * Mobile-native uploader: a plain `accept="image/*" multiple` input so iOS and
 * Android show the full system sheet (Photo Library / Take Photo / Files).
 * Every file goes through the hardened server-side upload endpoint, which
 * re-validates type, size and content before it reaches storage.
 */
export function ImageUploader({ value, onChange, max = 8, label = "Photos" }: Props) {
  const inputRef = useRef<HTMLInputElement>(null);
  const [jobs, setJobs] = useState<Job[]>([]);
  const busy = jobs.some((j) => j.status === "uploading");

  const patch = (id: string, next: Partial<Job>) =>
    setJobs((js) => js.map((j) => (j.id === id ? { ...j, ...next } : j)));

  const runJob = async (job: Job) => {
    patch(job.id, { status: "uploading", progress: 0, error: undefined });
    try {
      const { path } = await uploadImage(job.file, (p) => patch(job.id, { progress: p }));
      onChange([...valueRef.current, path]);
      URL.revokeObjectURL(job.preview);
      setJobs((js) => js.filter((j) => j.id !== job.id));
      toast.success(`${job.file.name || "Photo"} uploaded`);
    } catch (err) {
      const message = err instanceof Error ? err.message : "Upload failed";
      const attempts = job.attempts + 1;
      const retryable = /network|timed out|\(5\d\d\)/i.test(message);
      if (retryable && attempts <= MAX_AUTO_RETRIES) {
        patch(job.id, { attempts, progress: 0 });
        setTimeout(() => runJob({ ...job, attempts }), 800 * attempts);
        return;
      }
      patch(job.id, { status: "error", error: message, attempts });
    }
  };

  // Always append to the freshest list, even with several uploads in flight.
  const valueRef = useRef(value);
  valueRef.current = value;

  const pick = (files: FileList | null) => {
    if (!files?.length) return;
    const room = max - value.length - jobs.length;
    if (room <= 0) return toast.error(`Maximum ${max} photos`);

    const accepted: Job[] = [];
    for (const file of Array.from(files).slice(0, room)) {
      const problem = validateFile(file);
      if (problem) {
        toast.error(`${file.name}: ${problem}`);
        continue;
      }
      accepted.push({
        id: crypto.randomUUID(),
        file,
        preview: URL.createObjectURL(file),
        progress: 0,
        status: "uploading",
        attempts: 0,
      });
    }
    if (inputRef.current) inputRef.current.value = "";
    if (!accepted.length) return;
    setJobs((js) => [...js, ...accepted]);
    accepted.forEach(runJob);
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

  const dismiss = (job: Job) => {
    URL.revokeObjectURL(job.preview);
    setJobs((js) => js.filter((j) => j.id !== job.id));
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

        {jobs.map((job) => (
          <div key={job.id} className="space-y-1">
            <div className="relative aspect-square rounded-md overflow-hidden border bg-muted">
              <img src={job.preview} alt="" className="w-full h-full object-cover opacity-50" />
              <div className="absolute inset-0 flex flex-col items-center justify-center gap-2 px-2">
                {job.status === "uploading" ? (
                  <>
                    <Loader2 className="h-5 w-5 animate-spin text-primary" />
                    <span className="text-[10px] text-foreground">{job.progress}%</span>
                  </>
                ) : (
                  <>
                    <AlertTriangle className="h-5 w-5 text-destructive" />
                    <span className="text-[10px] text-center text-destructive leading-tight">
                      {job.error}
                    </span>
                  </>
                )}
              </div>
              {job.status === "error" && (
                <button
                  type="button"
                  onClick={() => dismiss(job)}
                  aria-label="Discard failed upload"
                  className="absolute top-1 right-1 p-1 rounded-full bg-background/90"
                >
                  <X className="h-3.5 w-3.5" />
                </button>
              )}
            </div>
            {job.status === "uploading" ? (
              <Progress value={job.progress} className="h-1.5" />
            ) : (
              <Button
                type="button"
                size="sm"
                variant="outline"
                className="w-full h-7 text-[11px]"
                onClick={() => runJob({ ...job, attempts: 0 })}
              >
                <RotateCcw className="h-3 w-3" /> Retry
              </Button>
            )}
          </div>
        ))}

        {value.length + jobs.length < max && (
          <button
            type="button"
            onClick={() => inputRef.current?.click()}
            className="aspect-square rounded-md border-2 border-dashed flex flex-col items-center justify-center gap-1 text-muted-foreground hover:text-foreground hover:border-primary transition"
          >
            <ImagePlus className="h-5 w-5" />
            <span className="text-[10px]">Add photo</span>
          </button>
        )}
      </div>

      <input
        ref={inputRef}
        type="file"
        accept="image/*"
        multiple
        className="hidden"
        onChange={(e) => pick(e.target.files)}
      />

      <Button
        type="button"
        variant="outline"
        size="sm"
        onClick={() => inputRef.current?.click()}
        disabled={value.length + jobs.length >= max}
        className="w-full"
      >
        {busy ? <Loader2 className="h-4 w-4 animate-spin" /> : <Upload className="h-4 w-4" />}
        Upload photos (camera or gallery)
      </Button>
      <p className="text-[11px] text-muted-foreground">
        JPEG, PNG, WebP, HEIC or AVIF up to {Math.round(MAX_UPLOAD_BYTES / 1024 / 1024)} MB. Every
        file is scanned and verified on our servers before it is stored. Use ★ to set the cover and
        the arrows to reorder the gallery.
      </p>
    </div>
  );
}
