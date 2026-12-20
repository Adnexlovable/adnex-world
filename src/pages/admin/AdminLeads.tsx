import { useEffect, useState } from "react";
import { Loader2, Mail, Phone, Trash2, RefreshCw } from "lucide-react";
import { logAdminActivity } from "@/lib/adminActivity";
import { supabase } from "@/integrations/supabase/client";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card, CardContent } from "@/components/ui/card";

interface Lead {
  id: string;
  name: string;
  email: string;
  phone: string;
  company: string | null;
  subject: string | null;
  source_path: string | null;
  created_at: string;
}

export default function AdminLeads() {
  const [leads, setLeads] = useState<Lead[]>([]);
  const [loading, setLoading] = useState(true);
  const [q, setQ] = useState("");

  const load = async () => {
    setLoading(true);
    const { data } = await supabase
      .from("leads")
      .select("*")
      .order("created_at", { ascending: false });
    setLeads((data ?? []) as Lead[]);
    setLoading(false);
  };

  useEffect(() => {
    load();
  }, []);

  const remove = async (id: string) => {
    if (!confirm("Delete this lead?")) return;
    await supabase.from("leads").delete().eq("id", id);
    await logAdminActivity({ action: "lead_delete", entity: "leads", entityId: id, summary: "Deleted a lead" });
    setLeads((l) => l.filter((x) => x.id !== id));
  };

  const term = q.trim().toLowerCase();
  const rows = term
    ? leads.filter((l) =>
        [l.name, l.email, l.phone, l.company, l.subject]
          .filter(Boolean)
          .some((v) => String(v).toLowerCase().includes(term)),
      )
    : leads;

  return (
    <div className="space-y-6">
      <header className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold tracking-tight">Verified Leads</h1>
          <p className="text-muted-foreground text-sm">
            Every visitor who registered before opening a WhatsApp enquiry.
          </p>
        </div>
        <div className="flex items-center gap-2">
          <Input
            value={q}
            onChange={(e) => setQ(e.target.value)}
            placeholder="Search leads…"
            className="w-56"
          />
          <Button variant="outline" size="icon" onClick={load} aria-label="Refresh leads">
            <RefreshCw className="h-4 w-4" />
          </Button>
        </div>
      </header>

      {loading ? (
        <div className="flex justify-center py-16">
          <Loader2 className="h-6 w-6 animate-spin text-muted-foreground" />
        </div>
      ) : rows.length === 0 ? (
        <Card>
          <CardContent className="py-16 text-center text-sm text-muted-foreground">
            No leads yet. They appear here as soon as a visitor registers to enquire.
          </CardContent>
        </Card>
      ) : (
        <>
          {/* Desktop table */}
          <div className="hidden md:block overflow-x-auto rounded-lg border border-border">
            <table className="w-full text-sm">
              <thead className="bg-muted/40 text-left text-xs uppercase tracking-wider text-muted-foreground">
                <tr>
                  <th className="px-4 py-3">Name</th>
                  <th className="px-4 py-3">Company</th>
                  <th className="px-4 py-3">Contact</th>
                  <th className="px-4 py-3">Interested in</th>
                  <th className="px-4 py-3">Date</th>
                  <th className="px-4 py-3" />
                </tr>
              </thead>
              <tbody>
                {rows.map((l) => (
                  <tr key={l.id} className="border-t border-border align-top">
                    <td className="px-4 py-3 font-medium">{l.name}</td>
                    <td className="px-4 py-3 text-muted-foreground">{l.company || "—"}</td>
                    <td className="px-4 py-3">
                      <div className="flex flex-col gap-1">
                        <a href={`mailto:${l.email}`} className="inline-flex items-center gap-1.5 hover:text-primary">
                          <Mail className="h-3.5 w-3.5" /> {l.email}
                        </a>
                        <a href={`tel:${l.phone}`} className="inline-flex items-center gap-1.5 hover:text-primary">
                          <Phone className="h-3.5 w-3.5" /> {l.phone}
                        </a>
                      </div>
                    </td>
                    <td className="px-4 py-3 text-muted-foreground max-w-[18rem]">{l.subject || "—"}</td>
                    <td className="px-4 py-3 text-muted-foreground whitespace-nowrap">
                      {new Date(l.created_at).toLocaleDateString()}
                    </td>
                    <td className="px-4 py-3 text-right">
                      <Button variant="ghost" size="icon" onClick={() => remove(l.id)} aria-label="Delete lead">
                        <Trash2 className="h-4 w-4 text-destructive" />
                      </Button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          {/* Mobile cards */}
          <div className="grid gap-3 md:hidden">
            {rows.map((l) => (
              <Card key={l.id}>
                <CardContent className="p-4 space-y-2">
                  <div className="flex items-start justify-between gap-3">
                    <div>
                      <p className="font-medium">{l.name}</p>
                      <p className="text-xs text-muted-foreground">{l.company || "—"}</p>
                    </div>
                    <Button variant="ghost" size="icon" onClick={() => remove(l.id)} aria-label="Delete lead">
                      <Trash2 className="h-4 w-4 text-destructive" />
                    </Button>
                  </div>
                  <div className="flex flex-col gap-1 text-sm">
                    <a href={`mailto:${l.email}`} className="inline-flex items-center gap-1.5">
                      <Mail className="h-3.5 w-3.5" /> {l.email}
                    </a>
                    <a href={`tel:${l.phone}`} className="inline-flex items-center gap-1.5">
                      <Phone className="h-3.5 w-3.5" /> {l.phone}
                    </a>
                  </div>
                  <p className="text-xs text-muted-foreground">{l.subject || "—"}</p>
                  <p className="text-[11px] text-muted-foreground">
                    {new Date(l.created_at).toLocaleString()}
                  </p>
                </CardContent>
              </Card>
            ))}
          </div>
        </>
      )}
    </div>
  );
}
