import { PageNavigation } from "@/components/adnex/PageNavigation";
import { useEffect, useState } from "react";
import { z } from "zod";
import { toast } from "sonner";
import { Loader2, LogOut, FileDown } from "lucide-react";
import deck from "@/assets/investor-deck.pdf.asset.json";
import { supabase } from "@/integrations/supabase/client";
import { useAuth } from "@/hooks/useAuth";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Seo } from "@/components/Seo";

const portalSeo = (
  <Seo
    title="Investor Sign In | ADNEX"
    description="Private investor sign-in. This page is not for public search."
    path="/investor"
    noindex
  />
);

export const LEASE_STATUS: Record<string, { label: string; cls: string }> = {
  submitted: { label: "Submitted", cls: "bg-muted text-foreground" },
  under_review: { label: "Under review", cls: "bg-secondary text-secondary-foreground" },
  approved: { label: "Approved", cls: "bg-primary text-primary-foreground" },
  rejected: { label: "Rejected", cls: "bg-destructive text-destructive-foreground" },
};

const ASSETS = ["Excavators", "Mobile Cranes", "Piling Machines", "Wheel Loaders", "Backhoe Loaders", "Telehandlers", "4x4 Fleet"];

const schema = z.object({
  company: z.string().trim().min(1, "Company is required").max(160),
  asset_class: z.string().min(1),
  asset_description: z.string().trim().max(500).optional(),
  amount_omr: z.coerce.number().positive("Enter an amount"),
  term_months: z.coerce.number().int().min(6).max(120),
  notes: z.string().trim().max(1000).optional(),
});

type App = {
  id: string; company: string; asset_class: string; asset_description: string | null;
  amount_omr: number; term_months: number; status: string; admin_note: string | null; created_at: string;
};

function InvestorAuth() {
  const [mode, setMode] = useState<"signin" | "signup">("signin");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [busy, setBusy] = useState(false);

  const submit = async (e: React.FormEvent) => {
    e.preventDefault();
    setBusy(true);
    try {
      if (mode === "signup") {
        const { error } = await supabase.auth.signUp({
          email: email.trim(),
          password,
          options: { emailRedirectTo: `${window.location.origin}/investor` },
        });
        if (error) throw error;
        toast.success("Account created. Check your email if confirmation is required, then sign in.");
      } else {
        const { error } = await supabase.auth.signInWithPassword({ email: email.trim(), password });
        if (error) throw error;
      }
    } catch (err: any) {
      toast.error(err.message ?? "Authentication failed");
    } finally {
      setBusy(false);
    }
  };

  return (
    <div className="mx-auto flex min-h-screen max-w-md flex-col justify-center px-5 py-16">
      {portalSeo}
      <h1 className="font-display text-2xl uppercase tracking-wider">Investor Portal</h1>
      <p className="mt-2 text-sm text-muted-foreground">
        Sign in or create an investor account. This does not grant Super Admin access.
      </p>
      <form onSubmit={submit} className="mt-8 space-y-4 rounded-xl border bg-card p-5">
        <div className="space-y-1.5">
          <Label htmlFor="inv-email">Email</Label>
          <Input id="inv-email" type="email" value={email} onChange={(e) => setEmail(e.target.value)} required />
        </div>
        <div className="space-y-1.5">
          <Label htmlFor="inv-password">Password</Label>
          <Input id="inv-password" type="password" value={password} onChange={(e) => setPassword(e.target.value)} required minLength={6} />
        </div>
        <Button type="submit" disabled={busy} className="w-full">
          {busy && <Loader2 className="h-4 w-4 animate-spin" />}
          {mode === "signin" ? "Sign in" : "Create investor account"}
        </Button>
        <button type="button" className="w-full text-xs text-muted-foreground" onClick={() => setMode(mode === "signin" ? "signup" : "signin")}>
          {mode === "signin" ? "Need an investor account? Sign up" : "Already registered? Sign in"}
        </button>
      </form>
    </div>
  );
}

export default function InvestorPortal() {
  const { user, loading, signOut } = useAuth();
  const [apps, setApps] = useState<App[]>([]);
  const [busy, setBusy] = useState(false);
  const [form, setForm] = useState({ company: "", asset_class: ASSETS[0], asset_description: "", amount_omr: "", term_months: "36", notes: "" });

  const load = async () => {
    const { data } = await (supabase as any).from("lease_applications").select("*").eq("user_id", user!.id).order("created_at", { ascending: false });
    setApps(data ?? []);
  };
  useEffect(() => { if (user) load(); }, [user]);

  if (loading) return <div className="min-h-screen flex items-center justify-center"><h1 className="sr-only">Investor sign in</h1>{portalSeo}<Loader2 className="h-6 w-6 animate-spin" /></div>;
  if (!user) return <InvestorAuth />;

  const submit = async (e: React.FormEvent) => {
    e.preventDefault();
    const p = schema.safeParse(form);
    if (!p.success) return toast.error(p.error.errors[0].message);
    setBusy(true);
    const { error } = await (supabase as any).from("lease_applications").insert({ ...p.data, user_id: user.id });
    setBusy(false);
    if (error) return toast.error(error.message);
    toast.success("Application submitted");
    setForm({ ...form, asset_description: "", amount_omr: "", notes: "" });
    load();
  };

  const count = (s: string) => apps.filter((a) => a.status === s).length;
  const set = (k: keyof typeof form, v: string) => setForm((f) => ({ ...f, [k]: v }));

  return (
    <div className="w-full max-w-6xl mx-auto px-4 sm:px-6 py-24 min-h-screen">
      {portalSeo}
      <PageNavigation fallbackTo="/#investment" items={[
        { label: "Home", to: "/#home" },
        { label: "Investment", to: "/#investment" },
        { label: "Investor Portal" },
      ]} />
      <div className="flex items-center justify-between gap-4 mb-8">
        <div>
          <h1 className="font-display text-2xl sm:text-3xl uppercase tracking-wider">Investor Portal</h1>
          <p className="text-sm text-muted-foreground">{user.email}</p>
        </div>
        <div className="flex flex-wrap gap-2">
          <Button asChild size="sm"><a href={deck.url} target="_blank" rel="noopener noreferrer" download="Adnex_World_Industrial_Pipeline_Deck.pdf"><FileDown className="h-4 w-4" /> Investor deck</a></Button>
          <Button variant="outline" size="sm" onClick={signOut}><LogOut className="h-4 w-4" /> Sign out</Button>
        </div>
      </div>

      <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 mb-10">
        {[["Total", apps.length], ["Active", count("submitted") + count("under_review")], ["Approved", count("approved")], ["Rejected", count("rejected")]].map(([l, n]) => (
          <div key={l} className="rounded-xl border bg-card p-4">
            <div className="text-xs uppercase tracking-wider text-muted-foreground">{l}</div>
            <div className="text-2xl font-semibold mt-1">{n}</div>
          </div>
        ))}
      </div>

      <div className="grid lg:grid-cols-5 gap-8">
        <form onSubmit={submit} className="lg:col-span-2 rounded-xl border bg-card p-5 space-y-4 h-fit">
          <h2 className="font-display uppercase tracking-wider">New lease application</h2>
          <div className="space-y-1.5"><Label htmlFor="la-co">Company *</Label><Input id="la-co" value={form.company} onChange={(e) => set("company", e.target.value)} /></div>
          <div className="space-y-1.5"><Label htmlFor="la-as">Asset class *</Label>
            <select id="la-as" value={form.asset_class} onChange={(e) => set("asset_class", e.target.value)} className="h-10 w-full rounded-md border bg-background px-3 text-sm">
              {ASSETS.map((a) => <option key={a}>{a}</option>)}
            </select></div>
          <div className="space-y-1.5"><Label htmlFor="la-d">Equipment / model</Label><Input id="la-d" value={form.asset_description} onChange={(e) => set("asset_description", e.target.value)} placeholder="e.g. 2x JCB 3DX Super" /></div>
          <div className="grid grid-cols-2 gap-3">
            <div className="space-y-1.5"><Label htmlFor="la-a">Amount (OMR) *</Label><Input id="la-a" type="number" inputMode="decimal" value={form.amount_omr} onChange={(e) => set("amount_omr", e.target.value)} /></div>
            <div className="space-y-1.5"><Label htmlFor="la-t">Term (months) *</Label>
              <select id="la-t" value={form.term_months} onChange={(e) => set("term_months", e.target.value)} className="h-10 w-full rounded-md border bg-background px-3 text-sm">
                {[12, 24, 36, 48, 60].map((t) => <option key={t} value={t}>{t}</option>)}
              </select></div>
          </div>
          <div className="space-y-1.5"><Label htmlFor="la-n">Notes</Label><Textarea id="la-n" rows={3} value={form.notes} onChange={(e) => set("notes", e.target.value)} /></div>
          <Button type="submit" disabled={busy} className="w-full">{busy && <Loader2 className="h-4 w-4 animate-spin" />} Submit application</Button>
        </form>

        <div className="lg:col-span-3 space-y-3">
          <h2 className="font-display uppercase tracking-wider">My applications</h2>
          {apps.length === 0 && <p className="text-sm text-muted-foreground">No applications yet.</p>}
          {apps.map((a) => (
            <div key={a.id} className="rounded-xl border bg-card p-4">
              <div className="flex items-start justify-between gap-3">
                <div>
                  <div className="font-medium">{a.asset_class}{a.asset_description ? ` — ${a.asset_description}` : ""}</div>
                  <div className="text-xs text-muted-foreground">{a.company} · OMR {Number(a.amount_omr).toLocaleString()} · {a.term_months} months · {new Date(a.created_at).toLocaleDateString()}</div>
                </div>
                <span className={`text-xs px-2 py-1 rounded-full whitespace-nowrap ${LEASE_STATUS[a.status]?.cls}`}>{LEASE_STATUS[a.status]?.label ?? a.status}</span>
              </div>
              {a.admin_note && <p className="mt-2 text-sm text-muted-foreground border-t pt-2">ADNEX: {a.admin_note}</p>}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
