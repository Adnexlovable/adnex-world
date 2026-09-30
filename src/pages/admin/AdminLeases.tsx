import { useEffect, useState } from "react";
import { toast } from "sonner";
import { supabase } from "@/integrations/supabase/client";
import { Textarea } from "@/components/ui/textarea";
import { LEASE_STATUS } from "@/pages/InvestorPortal";

type Row = {
  id: string; company: string; asset_class: string; asset_description: string | null; amount_omr: number;
  term_months: number; notes: string | null; status: string; admin_note: string | null; created_at: string;
};

export default function AdminLeases() {
  const [rows, setRows] = useState<Row[]>([]);
  const [filter, setFilter] = useState("all");

  useEffect(() => {
    (supabase as any).from("lease_applications").select("*").order("created_at", { ascending: false })
      .then(({ data }: any) => setRows(data ?? []));
  }, []);

  const patch = async (id: string, v: Partial<Row>) => {
    setRows((r) => r.map((x) => (x.id === id ? { ...x, ...v } : x)));
    const { error } = await (supabase as any).from("lease_applications").update(v).eq("id", id);
    if (error) toast.error(error.message); else toast.success("Saved");
  };

  const list = filter === "all" ? rows : rows.filter((r) => r.status === filter);

  return (
    <div className="space-y-6">
      <h1 className="text-2xl font-semibold">Lease Applications</h1>
      <div className="flex flex-wrap gap-2">
        {["all", ...Object.keys(LEASE_STATUS)].map((s) => (
          <button key={s} onClick={() => setFilter(s)} className={`px-3 py-1.5 rounded-full text-xs border ${filter === s ? "bg-primary text-primary-foreground" : ""}`}>
            {s === "all" ? "All" : LEASE_STATUS[s].label} ({s === "all" ? rows.length : rows.filter((r) => r.status === s).length})
          </button>
        ))}
      </div>
      {list.length === 0 && <p className="text-sm text-muted-foreground">No applications.</p>}
      {list.map((r) => (
        <div key={r.id} className="rounded-xl border bg-card p-4 space-y-3">
          <div className="flex flex-wrap items-start justify-between gap-3">
            <div>
              <div className="font-medium">{r.company} — {r.asset_class}{r.asset_description ? ` (${r.asset_description})` : ""}</div>
              <div className="text-xs text-muted-foreground">OMR {Number(r.amount_omr).toLocaleString()} · {r.term_months} months · {new Date(r.created_at).toLocaleString()}</div>
              {r.notes && <p className="text-sm mt-1">{r.notes}</p>}
            </div>
            <select value={r.status} onChange={(e) => patch(r.id, { status: e.target.value })} className="h-9 rounded-md border bg-background px-2 text-sm">
              {Object.entries(LEASE_STATUS).map(([k, v]) => <option key={k} value={k}>{v.label}</option>)}
            </select>
          </div>
          <Textarea rows={2} placeholder="Note visible to the investor" defaultValue={r.admin_note ?? ""}
            onBlur={(e) => e.target.value !== (r.admin_note ?? "") && patch(r.id, { admin_note: e.target.value || null })} />
        </div>
      ))}
    </div>
  );
}
