// AI-powered SEO copy suggestions for the admin "Search & Social" editor.
// Admin-only. Streams from Lovable AI Gateway (Responses API) and returns JSON.
import { createClient } from "https://esm.sh/@supabase/supabase-js@2";
import {
  createLovableAiGatewayRunIdFetch,
  getLovableAiGatewayRunId,
  getLovableAiGatewayResponseHeaders,
} from "../_shared/run-id.ts";

const corsHeaders = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Headers":
    "authorization, x-client-info, apikey, content-type, x-lovable-aig-run-id",
  "Access-Control-Allow-Methods": "POST, OPTIONS",
};

const GATEWAY = "https://ai.gateway.lovable.dev/v1/responses";
const MODEL = "openai/gpt-6-astra";

const json = (body: unknown, status = 200, extra?: Headers) => {
  const h = getLovableAiGatewayResponseHeaders(extra, corsHeaders);
  h.set("Content-Type", "application/json");
  return new Response(JSON.stringify(body), { status, headers: h });
};

const clip = (v: unknown, n: number) => (typeof v === "string" ? v.slice(0, n) : "");

Deno.serve(async (req) => {
  if (req.method === "OPTIONS") return new Response(null, { headers: corsHeaders });
  if (req.method !== "POST") return json({ error: "Method not allowed" }, 405);

  // Admin check
  const auth = req.headers.get("Authorization") ?? "";
  const supabase = createClient(
    Deno.env.get("SUPABASE_URL")!,
    Deno.env.get("SUPABASE_ANON_KEY")!,
    { global: { headers: { Authorization: auth } } },
  );
  const { data: userData } = await supabase.auth.getUser();
  const uid = userData?.user?.id;
  if (!uid) return json({ error: "Please sign in" }, 401);
  const [{ data: sa }, { data: ad }] = await Promise.all([
    supabase.rpc("has_role", { _user_id: uid, _role: "super_admin" }),
    supabase.rpc("has_role", { _user_id: uid, _role: "admin" }),
  ]);
  if (!sa && !ad) return json({ error: "Admins only" }, 403);

  const apiKey = Deno.env.get("LOVABLE_API_KEY");
  if (!apiKey) return json({ error: "AI is not configured" }, 500);

  let body: Record<string, unknown>;
  try {
    body = await req.json();
  } catch {
    return json({ error: "Invalid request" }, 400);
  }
  const page = clip(body.page, 120) || "Homepage";
  const content = clip(body.content, 6000);
  const current = (body.current ?? {}) as Record<string, unknown>;

  const prompt = `You are an SEO copywriter for ADNEX (adnex.world), a heavy machinery, spare parts and luxury 4x4 sourcing company based in Oman serving the GCC.

Page: ${page}

Page content provided by the owner:
"""${content || "(none provided)"}"""

Current settings:
- Search title: ${clip(current.title, 200) || "(empty)"}
- Search description: ${clip(current.description, 400) || "(empty)"}
- Share headline: ${clip(current.og_title, 200) || "(empty)"}
- Share text: ${clip(current.og_description, 400) || "(empty)"}

Write improved copy. Rules:
- title: under 60 characters, includes the main keyword and "ADNEX".
- description: 120-160 characters, clear benefit and call to action.
- og_title: under 70 characters, punchy for WhatsApp/LinkedIn.
- og_description: under 200 characters, persuasive.
- tips: 2-3 short practical tips (one sentence each).
Respond with ONLY a JSON object: {"title":"","description":"","og_title":"","og_description":"","tips":[""]}`;

  const gateway = createLovableAiGatewayRunIdFetch(getLovableAiGatewayRunId(req));
  let res: Response;
  try {
    res = await gateway.fetch(GATEWAY, {
      method: "POST",
      signal: req.signal,
      headers: {
        "Content-Type": "application/json",
        "Lovable-API-Key": apiKey,
        "X-Lovable-AIG-SDK": "fetch",
      },
      body: JSON.stringify({
        model: MODEL,
        input: prompt,
        stream: true,
        store: false,
        reasoning: { effort: "low", summary: "auto" },
        include: ["reasoning.encrypted_content"],
      }),
    });
  } catch (e) {
    if (req.signal.aborted) return new Response(null, { status: 499 });
    return json({ error: "AI service unreachable" }, 502);
  }

  if (!res.ok || !res.body) {
    let msg = "AI request failed";
    try {
      const t = await res.text();
      const p = JSON.parse(t);
      msg = p?.error?.message || p?.message || msg;
    } catch { /* ignore */ }
    if (res.status === 402) msg = "AI credits are used up. Add credits in Settings → Plans & credits.";
    if (res.status === 429) msg = "Too many requests — please wait a minute and try again.";
    return json({ error: msg }, res.status, res.headers);
  }

  // Read SSE and collect output text
  const reader = res.body.getReader();
  const dec = new TextDecoder();
  let buf = "";
  let text = "";
  let streamErr = "";
  while (true) {
    const { value, done } = await reader.read();
    if (done) break;
    buf += dec.decode(value, { stream: true });
    let i;
    while ((i = buf.indexOf("\n")) >= 0) {
      const line = buf.slice(0, i).trim();
      buf = buf.slice(i + 1);
      if (!line.startsWith("data:")) continue;
      const data = line.slice(5).trim();
      if (!data || data === "[DONE]") continue;
      try {
        const ev = JSON.parse(data);
        if (ev.type === "response.output_text.delta") text += ev.delta ?? "";
        else if (ev.type === "error" || ev.type === "response.failed")
          streamErr = ev.error?.message || ev.response?.error?.message || "AI error";
      } catch { /* partial */ }
    }
  }

  if (streamErr) return json({ error: streamErr }, 502, res.headers);
  const m = text.match(/\{[\s\S]*\}/);
  if (!m) return json({ error: "The AI returned no suggestions. Please try again." }, 502, res.headers);
  try {
    const p = JSON.parse(m[0]);
    return json(
      {
        title: clip(p.title, 120),
        description: clip(p.description, 300),
        og_title: clip(p.og_title, 150),
        og_description: clip(p.og_description, 300),
        tips: Array.isArray(p.tips) ? p.tips.slice(0, 4).map((t: unknown) => clip(t, 240)) : [],
      },
      200,
      res.headers,
    );
  } catch {
    return json({ error: "Could not read the AI suggestions. Please try again." }, 502, res.headers);
  }
});
