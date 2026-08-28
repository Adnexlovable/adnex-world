import { supabase } from "@/integrations/supabase/client";

export const MAX_UPLOAD_BYTES = 10 * 1024 * 1024;
export const ACCEPTED_TYPES = [
  "image/jpeg",
  "image/png",
  "image/webp",
  "image/gif",
  "image/heic",
  "image/heif",
  "image/avif",
];

const FUNCTION_URL = `${import.meta.env.VITE_SUPABASE_URL}/functions/v1/upload-product-image`;

/** Client-side pre-check; the edge function re-validates everything server-side. */
export function validateFile(file: File): string | null {
  if (file.size === 0) return "File is empty";
  if (file.size > MAX_UPLOAD_BYTES) return "Larger than the 10 MB limit";
  // Some mobile browsers send an empty type for camera captures — the server sniffs it.
  if (file.type && !ACCEPTED_TYPES.includes(file.type.toLowerCase()))
    return "Unsupported format (use JPEG, PNG, WebP, HEIC or AVIF)";
  return null;
}

export interface UploadResult {
  path: string;
}

/**
 * Upload one image through the hardened edge function.
 * Uses XHR so we can report real byte-level progress.
 */
export async function uploadImage(
  file: File,
  onProgress: (percent: number) => void,
  signal?: AbortSignal,
): Promise<UploadResult> {
  const { data } = await supabase.auth.getSession();
  const token = data.session?.access_token;
  if (!token) throw new Error("Your session expired — sign in again");

  const body = new FormData();
  body.append("file", file, file.name || "upload.jpg");

  return await new Promise<UploadResult>((resolve, reject) => {
    const xhr = new XMLHttpRequest();
    xhr.open("POST", FUNCTION_URL);
    xhr.setRequestHeader("Authorization", `Bearer ${token}`);
    xhr.upload.onprogress = (e) => {
      if (e.lengthComputable) onProgress(Math.round((e.loaded / e.total) * 100));
    };
    xhr.onerror = () => reject(new Error("Network error — check your connection"));
    xhr.ontimeout = () => reject(new Error("Upload timed out"));
    xhr.timeout = 120_000;
    xhr.onload = () => {
      let payload: any = {};
      try {
        payload = JSON.parse(xhr.responseText || "{}");
      } catch {
        /* non-JSON error body */
      }
      if (xhr.status >= 200 && xhr.status < 300 && payload.path) {
        onProgress(100);
        resolve({ path: payload.path });
      } else {
        reject(new Error(payload.error || `Upload failed (${xhr.status})`));
      }
    };
    signal?.addEventListener("abort", () => xhr.abort());
    xhr.send(body);
  });
}
