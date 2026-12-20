import { useEffect, useState } from "react";
import { supabase } from "@/integrations/supabase/client";
import { isMissingRelation } from "@/lib/missingTable";
import type { AdminActivityRow } from "@/lib/adminActivity";

export default function AdminActivity({ preview = false }: { preview?: boolean }) {
  const [rows, setRows] = useState<AdminActivityRow[]>([]);
  const [missing, setMissing] = useState(false);

  useEffect(() => {
    if (preview) {
      setRows([
        { id: "a1", created_at: new Date().toISOString(), action: "order_create", entity: "customer_orders", entity_id: "ADX-7F3A91C", summary: "Customer placed order ADX-7F3A91C" },
        { id: "a2", created_at: new Date().toISOString(), action: "customer_update", entity: "customer_profiles", entity_id: "u1", summary: "Customer saved identity and address" },
      ]);
      return;
    }
    supabase
      .from("admin_activity")
      .select("id, created_at, action, entity, entity_id, summary")
      .order("created_at", { ascending: false })
      .limit(100)
      .then(({ data, error }) => {
        if (error && isMissingRelation(error)) setMissing(true);
        setRows((data ?? []) as AdminActivityRow[]);
      });
  }, [preview]);

  return (
    <div className="space-y-6">
      <header>
        <p className="font-mono text-[10px] uppercase tracking-[0.22em] text-[#D99B38]">Owner</p>
        <h1 className="mt-2 text-3xl font-semibold">Activity Log</h1>
        <p className="mt-1 text-sm text-[#F4EFE4]/65">Creates, updates and deletes performed in Super Admin.</p>
      </header>
      {missing && (
        <div className="rounded-xl border border-[#C88A2E]/40 bg-[#131820] p-4 text-sm">
          The <span className="font-mono text-[#D99B38]">admin_activity</span> table is not applied yet. Apply{" "}
          <span className="font-mono text-[#D99B38]">supabase/migrations/20261220120000_site_visits_admin_activity_homepage.sql</span>{" "}
          after merge. Inventory tools continue to work.
        </div>
      )}
      <div className="space-y-3">
        {!missing && rows.length === 0 && <p className="text-sm text-[#F4EFE4]/60">No activity recorded yet.</p>}
        {rows.map((row) => (
          <article key={row.id} className="rounded-xl border border-[#C88A2E]/20 bg-[#131820] p-4">
            <p className="font-medium">{row.summary}</p>
            <p className="mt-1 font-mono text-[11px] text-[#D99B38]">
              {row.action} · {row.entity}
              {row.entity_id ? ` · ${row.entity_id}` : ""}
            </p>
            <p className="mt-1 text-xs text-[#F4EFE4]/55">{new Date(row.created_at).toLocaleString()}</p>
          </article>
        ))}
      </div>
    </div>
  );
}
