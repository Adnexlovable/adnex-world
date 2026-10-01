import { useEffect, useState } from "react";
import { Loader2, Linkedin, Mail, Phone, RefreshCw, Trash2 } from "lucide-react";
import { toast } from "sonner";
import { supabase } from "@/integrations/supabase/client";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card, CardContent } from "@/components/ui/card";

interface PartnerLead {
  id: string;
  full_name: string;
  corporate_title: string | null;
  company: string;
  country: string;
  email: string;
  whatsapp: string;
  linkedin_url: string | null;
  vertical: string;
  message: string | null;
  created_at: string;
  follow_up_status: string;
  follow_up_note: string | null;
}

/** Sales pipeline stages for each institutional application. */
const STATUSES = [
  { id: "new", label: "New", tone: "border-orange-500/50 text-orange-400" },
  { id: "contacted", label: "Contacted", tone: "border-amber-500/50 text-amber-400" },
  { id: "qualified", label: "Qualified", tone: "border-sky-500/50 text-sky-400" },
  { id: "negotiating", label: "Negotiating", tone: "border-violet-500/50 text-violet-400" },
  { id: "won", label: "Won", tone: "border-emerald-500/50 text-emerald-400" },
  { id: "lost", label: "Lost", tone: "border-neutral-600 text-muted-foreground" },
] as const;

export default function AdminPartners() {
  const [rows, setRows] = useState<PartnerLead[]>([]);
  const [loading, setLoading] = useState(true);
  const [q, setQ] = useState("");
  const [filter, setFilter] = useState<string>("all");

  const load = async () => {
    setLoading(true);
    const { data } = await supabase
      .from("partner_leads")
      .select("*")
      .order("created_at", { ascending: false });
    setRows((data ?? []) as PartnerLead[]);
    setLoading(false);
  };

  useEffect(() => {
    load();
    const channel = supabase
      .channel("partner-leads-live")
      .on(
        "postgres_changes",
        { event: "*", schema: "public", table: "partner_leads" },
        (payload) => {
          if (payload.eventType === "INSERT") {
            const row = payload.new as PartnerLead;
            setRows((r) => (r.some((x) => x.id === row.id) ? r : [row, ...r]));
            toast.success(`New lead: ${row.full_name} (${row.company})`);
          } else if (payload.eventType === "UPDATE") {
            const row = payload.new as PartnerLead;
            setRows((r) => r.map((x) => (x.id === row.id ? { ...x, ...row } : x)));
          } else if (payload.eventType === "DELETE") {
            const id = (payload.old as { id: string }).id;
            setRows((r) => r.filter((x) => x.id !== id));
          }
        },
      )
      .subscribe();
    return () => {
      supabase.removeChannel(channel);
    };
  }, []);

  const remove = async (id: string) => {
    if (!confirm("Delete this application?")) return;
    await supabase.from("partner_leads").delete().eq("id", id);
    setRows((r) => r.filter((x) => x.id !== id));
  };

  /** Persist a pipeline change immediately, with optimistic UI. */
  const patch = async (id: string, values: Partial<PartnerLead>) => {
    setRows((r) => r.map((x) => (x.id === id ? { ...x, ...values } : x)));
    const { error } = await supabase.from("partner_leads").update(values).eq("id", id);
    if (error) toast.error("Could not save — please try again");
  };

  const term = q.trim().toLowerCase();
  const searched = term
    ? rows.filter((r) =>
        [r.full_name, r.company, r.country, r.email, r.vertical]
          .filter(Boolean)
          .some((v) => String(v).toLowerCase().includes(term)),
      )
    : rows;
  const list = filter === "all" ? searched : searched.filter((r) => r.follow_up_status === filter);

  return (
    <div className="space-y-6">
      <header className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold tracking-tight">Verified Institutional Leads</h1>
          <p className="text-muted-foreground text-sm">
            Partnership and investment applications submitted from the investment section.
          </p>
        </div>
        <div className="flex items-center gap-2">
          <Input
            value={q}
            onChange={(e) => setQ(e.target.value)}
            placeholder="Search applications…"
            className="w-56"
          />
          <Button variant="outline" size="icon" onClick={load} aria-label="Refresh applications">
            <RefreshCw className="h-4 w-4" />
          </Button>
        </div>
      </header>

      <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3">
        {STATUSES.map((s) => {
          const n = rows.filter((r) => r.follow_up_status === s.id).length;
          const pct = rows.length ? Math.round((n / rows.length) * 100) : 0;
          return (
            <button
              key={s.id}
              type="button"
              onClick={() => setFilter(s.id)}
              className={`rounded-lg border p-3 text-left transition hover:bg-muted/40 ${s.tone}`}
            >
              <div className="text-xs uppercase tracking-wider">{s.label}</div>
              <div className="text-2xl font-bold text-foreground">{n}</div>
              <div className="mt-2 h-1 rounded bg-muted">
                <div className="h-1 rounded bg-primary" style={{ width: `${pct}%` }} />
              </div>
            </button>
          );
        })}
      </div>

      <div className="flex flex-wrap gap-2">
        {[{ id: "all", label: "All" }, ...STATUSES].map((s) => {
          const count =
            s.id === "all" ? searched.length : searched.filter((r) => r.follow_up_status === s.id).length;
          return (
            <button
              key={s.id}
              type="button"
              onClick={() => setFilter(s.id)}
              className={`rounded-full border px-3 py-1 text-xs transition ${
                filter === s.id
                  ? "border-primary text-primary bg-primary/10"
                  : "border-border text-muted-foreground hover:text-foreground"
              }`}
            >
              {s.label} ({count})
            </button>
          );
        })}
      </div>

      {loading ? (
        <div className="flex justify-center py-16">
          <Loader2 className="h-6 w-6 animate-spin text-muted-foreground" />
        </div>
      ) : list.length === 0 ? (
        <Card>
          <CardContent className="py-16 text-center text-sm text-muted-foreground">
            No applications yet.
          </CardContent>
        </Card>
      ) : (
        <div className="grid gap-3">
          {list.map((r) => (
            <Card key={r.id}>
              <CardContent className="p-4 space-y-2">
                <div className="flex flex-wrap items-start justify-between gap-3">
                  <div>
                    <div className="font-semibold">
                      {r.full_name}
                      {r.corporate_title && (
                        <span className="text-muted-foreground font-normal"> · {r.corporate_title}</span>
                      )}
                    </div>
                    <div className="text-sm text-muted-foreground">
                      {r.company} · {r.country}
                    </div>
                  </div>
                  <div className="flex items-center gap-2">
                    <span className="text-xs rounded-full border border-primary/40 text-primary px-3 py-1">
                      {r.vertical}
                    </span>
                    <Button size="icon" variant="ghost" aria-label="Delete" onClick={() => remove(r.id)}>
                      <Trash2 className="h-4 w-4 text-destructive" />
                    </Button>
                  </div>
                </div>

                <div className="flex flex-wrap gap-x-5 gap-y-1 text-sm">
                  <a href={`mailto:${r.email}`} className="flex items-center gap-1.5 hover:text-primary">
                    <Mail className="h-3.5 w-3.5" /> {r.email}
                  </a>
                  <a
                    href={`https://wa.me/${r.whatsapp.replace(/[^0-9]/g, "")}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-1.5 hover:text-primary"
                  >
                    <Phone className="h-3.5 w-3.5" /> {r.whatsapp}
                  </a>
                  {r.linkedin_url && (
                    <a
                      href={r.linkedin_url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center gap-1.5 hover:text-primary"
                    >
                      <Linkedin className="h-3.5 w-3.5" /> LinkedIn
                    </a>
                  )}
                </div>

                {r.message && (
                  <p className="text-sm text-muted-foreground border-t pt-2">{r.message}</p>
                )}
                <div className="grid gap-2 border-t pt-3 sm:grid-cols-[180px_1fr_auto] sm:items-start">
                  <select
                    aria-label="Follow-up stage"
                    value={r.follow_up_status}
                    onChange={(e) => patch(r.id, { follow_up_status: e.target.value })}
                    className="h-9 rounded-md border border-input bg-background px-2 text-sm"
                  >
                    {STATUSES.map((s) => (
                      <option key={s.id} value={s.id}>{s.label}</option>
                    ))}
                  </select>
                  <textarea
                    aria-label="Follow-up note"
                    defaultValue={r.follow_up_note ?? ""}
                    placeholder="Add a follow-up note…"
                    maxLength={1000}
                    rows={2}
                    onBlur={(e) => {
                      const v = e.target.value.trim() || null;
                      if (v !== r.follow_up_note) patch(r.id, { follow_up_note: v }).then(() => toast.success("Note saved"));
                    }}
                    className="rounded-md border border-input bg-background px-3 py-2 text-sm"
                  />
                  <Button asChild size="sm">
                    <a
                      href={`https://wa.me/${r.whatsapp.replace(/[^0-9]/g, "")}?text=${encodeURIComponent(
                        `Hello ${r.full_name}, thank you for your ${r.vertical} application with ADNEX.`,
                      )}`}
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      Reply on WhatsApp
                    </a>
                  </Button>
                </div>
                <p className="text-xs text-muted-foreground">
                  {new Date(r.created_at).toLocaleString()}
                </p>
              </CardContent>
            </Card>
          ))}
        </div>
      )}
    </div>
  );
}
