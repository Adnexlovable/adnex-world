// Hardened server-side image upload for the admin inventory editor.
// - Requires a signed-in admin / super_admin.
// - Validates real file type by magic bytes (not the client-supplied MIME).
// - Enforces a hard size limit and rejects SVG / HTML / script-bearing payloads.
// - Runs a lightweight signature scan (EICAR + embedded executable markers).
// - Uploads with the service role so the storage bucket stays closed to clients.
import { createClient } from "https://esm.sh/@supabase/supabase-js@2";

const corsHeaders = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Headers": "authorization, x-client-info, apikey, content-type",
  "Access-Control-Allow-Methods": "POST, OPTIONS",
};

const MAX_BYTES = 10 * 1024 * 1024; // 10 MB
const BUCKET = "product-images";

type Sniffed = { ext: string; mime: string };

/** Detect the true image type from the leading bytes. */
function sniff(bytes: Uint8Array): Sniffed | null {
  const b = bytes;
  const startsWith = (sig: number[], offset = 0) =>
    sig.every((v, i) => b[offset + i] === v);

  if (startsWith([0xff, 0xd8, 0xff])) return { ext: "jpg", mime: "image/jpeg" };
  if (startsWith([0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a]))
    return { ext: "png", mime: "image/png" };
  if (startsWith([0x47, 0x49, 0x46, 0x38])) return { ext: "gif", mime: "image/gif" };
  if (startsWith([0x52, 0x49, 0x46, 0x46]) && startsWith([0x57, 0x45, 0x42, 0x50], 8))
    return { ext: "webp", mime: "image/webp" };
  // ISO-BMFF: HEIC / AVIF
  if (startsWith([0x66, 0x74, 0x79, 0x70], 4)) {
    const brand = new TextDecoder().decode(b.slice(8, 12));
    if (brand.startsWith("avif") || brand.startsWith("avis"))
      return { ext: "avif", mime: "image/avif" };
    if (brand.startsWith("heic") || brand.startsWith("heix") || brand.startsWith("mif1"))
      return { ext: "heic", mime: "image/heic" };
  }
  return null;
}

const EICAR = "X5O!P%@AP[4\\PZX54(P^)7CC)7}$EICAR";

/** Cheap signature scan over the first slice of the payload. */
function scan(bytes: Uint8Array): string | null {
  const head = new TextDecoder("utf-8", { fatal: false }).decode(bytes.slice(0, 8192));
  if (head.includes(EICAR)) return "Malware signature detected (EICAR test file)";
  if (/<\s*svg/i.test(head)) return "SVG uploads are not allowed";
  if (/<\s*(script|iframe|object|embed)\b/i.test(head)) return "Embedded script content detected";
  if (/^(MZ|\x7fELF)/.test(head)) return "Executable payload detected";
  if (/^%PDF-/.test(head)) return "PDF uploads are not allowed";
  return null;
}

const json = (body: unknown, status = 200) =>
  new Response(JSON.stringify(body), {
    status,
    headers: { ...corsHeaders, "Content-Type": "application/json" },
  });

Deno.serve(async (req) => {
  if (req.method === "OPTIONS") return new Response(null, { headers: corsHeaders });
  if (req.method !== "POST") return json({ error: "Method not allowed" }, 405);

  const url = Deno.env.get("SUPABASE_URL")!;
  const anonKey = Deno.env.get("SUPABASE_ANON_KEY")!;
  const serviceKey = Deno.env.get("SUPABASE_SERVICE_ROLE_KEY")!;

  const authHeader = req.headers.get("Authorization") ?? "";
  if (!authHeader.startsWith("Bearer ")) return json({ error: "Not authenticated" }, 401);

  // Identify the caller with their own token, then authorise via has_role.
  const asUser = createClient(url, anonKey, {
    global: { headers: { Authorization: authHeader } },
  });
  const { data: userData, error: userErr } = await asUser.auth.getUser();
  if (userErr || !userData.user) return json({ error: "Not authenticated" }, 401);

  const admin = createClient(url, serviceKey);
  const { data: roles } = await admin
    .from("user_roles")
    .select("role")
    .eq("user_id", userData.user.id);
  const allowed = (roles ?? []).some((r: { role: string }) =>
    ["admin", "super_admin"].includes(r.role),
  );
  if (!allowed) return json({ error: "Not authorised to upload" }, 403);

  const contentLength = Number(req.headers.get("content-length") ?? 0);
  if (contentLength > MAX_BYTES + 1024) return json({ error: "File exceeds the 10 MB limit" }, 413);

  let file: File | null = null;
  try {
    const form = await req.formData();
    const entry = form.get("file");
    if (entry instanceof File) file = entry;
  } catch {
    return json({ error: "Malformed upload" }, 400);
  }
  if (!file) return json({ error: "No file received" }, 400);
  if (file.size === 0) return json({ error: "Empty file" }, 400);
  if (file.size > MAX_BYTES) return json({ error: "File exceeds the 10 MB limit" }, 413);

  const bytes = new Uint8Array(await file.arrayBuffer());

  const threat = scan(bytes);
  if (threat) return json({ error: threat }, 422);

  const kind = sniff(bytes);
  if (!kind) return json({ error: "File is not a supported image (JPEG, PNG, WebP, GIF, HEIC, AVIF)" }, 415);

  const path = `${crypto.randomUUID()}.${kind.ext}`;
  const { error: upErr } = await admin.storage.from(BUCKET).upload(path, bytes, {
    contentType: kind.mime,
    cacheControl: "3600",
    upsert: false,
  });
  if (upErr) return json({ error: upErr.message }, 500);

  return json({ path, contentType: kind.mime, size: file.size });
});
