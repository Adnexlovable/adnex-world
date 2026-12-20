import { useEffect, useMemo, useState } from "react";
import { Link } from "react-router-dom";
import { Area, AreaChart, ResponsiveContainer, Tooltip, XAxis, YAxis } from "recharts";
import { Button } from "@/components/ui/button";
import { supabase } from "@/integrations/supabase/client";
import {
  Truck,
  Car,
  Wrench,
  Users,
  Eye,
  Plus,
  Image as ImageIcon,
  Layers,
  BarChart3,
} from "lucide-react";
import { fetchSiteVisits, lastNDays, seriesForDays, topPaths, type SiteVisitRow } from "@/lib/siteVisits";
import { isMissingRelation } from "@/lib/missingTable";

interface LeadRow {
  id: string;
  name: string;
  subject: string | null;
  created_at: string;
}

const card = "rounded-2xl border border-[#C88A2E]/20 bg-[#131820] p-5";

export default function AdminDashboard({ preview = false }: { preview?: boolean }) {
  const [counts, setCounts] = useState({ machinery: 0, cars: 0, parts: 0, leads: 0, visitors7: 0 });
  const [topMachine, setTopMachine] = useState("—");
  const [leads, setLeads] = useState<LeadRow[]>([]);
  const [visits, setVisits] = useState<SiteVisitRow[]>([]);
  const [visitsMissing, setVisitsMissing] = useState(false);
  const [activity, setActivity] = useState<{ id: string; summary: string; created_at: string }[]>([]);
  const [activityMissing, setActivityMissing] = useState(false);

  useEffect(() => {
    if (preview) {
      setCounts({ machinery: 18, cars: 9, parts: 24, leads: 11, visitors7: 146 });
      setTopMachine("/used-jcb");
      setLeads([
        { id: "1", name: "Sample Buyer", subject: "Used JCB 3CX", created_at: new Date().toISOString() },
        { id: "2", name: "Ghala Contractor", subject: "Wheel loader", created_at: new Date().toISOString() },
      ]);
      const days = lastNDays(7);
      setVisits(
        days.flatMap((day, i) =>
          Array.from({ length: 8 + i * 2 }, (_, n) => ({
            id: `${day}-${n}`,
            path: n % 3 === 0 ? "/used-jcb" : "/machinery",
            page_title: "Preview",
            referrer: n % 2 ? "https://www.google.com" : "",
            device_type: n % 2 ? "mobile" : "desktop",
            session_id: `sess-${day}-${n % 5}`,
            visitor_name: n % 4 === 0 ? "Sample Buyer" : null,
            user_id: null,
            created_at: `${day}T10:00:00.000Z`,
          })),
        ),
      );
      setActivity([{ id: "a1", summary: "Updated homepage hero copy", created_at: new Date().toISOString() }]);
      return;
    }

    (async () => {
      const since = new Date();
      since.setUTCDate(since.getUTCDate() - 7);
      const [m, c, s, l, leadRows, visitRes, activityRes] = await Promise.all([
        supabase.from("admin_products").select("id", { count: "exact", head: true }).eq("kind", "machinery"),
        supabase.from("admin_products").select("id", { count: "exact", head: true }).eq("kind", "car"),
        supabase.from("admin_products").select("id", { count: "exact", head: true }).eq("kind", "part"),
        supabase.from("leads").select("id", { count: "exact", head: true }),
        supabase.from("leads").select("id, name, subject, created_at").order("created_at", { ascending: false }).limit(6),
        fetchSiteVisits(since.toISOString()),
        supabase.from("admin_activity").select("id, summary, created_at").order("created_at", { ascending: false }).limit(6),
      ]);
      const machineViews = topPaths(
        visitRes.rows.filter((row) => /machinery|jcb|spare-parts/i.test(row.path)),
        1,
      );
      setCounts({
        machinery: m.count ?? 0,
        cars: c.count ?? 0,
        parts: s.count ?? 0,
        leads: l.count ?? 0,
        visitors7: new Set(visitRes.rows.map((row) => row.session_id)).size,
      });
      setTopMachine(machineViews[0]?.path ?? "—");
      setLeads((leadRows.data ?? []) as LeadRow[]);
      setVisits(visitRes.rows);
      setVisitsMissing(visitRes.missing);
      if (activityRes.error) setActivityMissing(isMissingRelation(activityRes.error));
      else setActivity(activityRes.data ?? []);
    })();
  }, [preview]);

  const chart = useMemo(() => seriesForDays(visits, lastNDays(7)), [visits]);

  const kpis = [
    { label: "Machinery", value: counts.machinery, icon: Truck, to: "/admin/machinery" },
    { label: "Cars", value: counts.cars, icon: Car, to: "/admin/cars" },
    { label: "Spare parts", value: counts.parts, icon: Wrench, to: "/admin/spare-parts" },
    { label: "Active leads", value: counts.leads, icon: Users, to: "/admin/leads" },
    { label: "7-day visitors", value: counts.visitors7, icon: Eye, to: "/admin/analytics" },
    { label: "Top viewed machine", value: topMachine, icon: Truck, to: "/admin/analytics" },
  ];

  return (
    <div className="space-y-6">
      <header className="flex flex-wrap items-start justify-between gap-3">
        <div>
          <p className="font-mono text-[10px] uppercase tracking-[0.22em] text-[#D99B38]">Owner overview</p>
          <h1 className="mt-2 text-3xl font-semibold tracking-tight">Super Admin Dashboard</h1>
          <p className="mt-1 text-sm text-[#F4EFE4]/65">Inventory, leads and first-party visits for ADNEX Muscat.</p>
        </div>
      </header>

      {visitsMissing && (
        <div className="rounded-xl border border-[#C88A2E]/40 bg-[#131820] p-4 text-sm text-[#F4EFE4]/80">
          Visitor analytics tables are not on this Supabase project yet. Apply{" "}
          <span className="font-mono text-[#D99B38]">supabase/migrations/20261220120000_site_visits_admin_activity_homepage.sql</span>{" "}
          after merge. The rest of Super Admin still works.
        </div>
      )}

      <section className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
        {kpis.map((kpi) => (
          <Link key={kpi.label} to={preview ? "/admin-preview" : kpi.to} className={card}>
            <div className="flex items-center justify-between">
              <p className="text-sm text-[#F4EFE4]/70">{kpi.label}</p>
              <kpi.icon className="h-4 w-4 text-[#D99B38]" />
            </div>
            <p className="mt-3 font-mono text-2xl text-[#F4EFE4]">{kpi.value}</p>
          </Link>
        ))}
      </section>

      <section className={card}>
        <div className="mb-4 flex items-center justify-between">
          <h2 className="text-lg font-semibold">Visitors last 7 days</h2>
          <Link to={preview ? "/admin-preview" : "/admin/analytics"} className="font-mono text-[10px] uppercase tracking-wider text-[#D99B38]">
            Open analytics
          </Link>
        </div>
        <div className="h-56">
          <ResponsiveContainer width="100%" height="100%">
            <AreaChart data={chart}>
              <XAxis dataKey="label" tick={{ fill: "#D99B38", fontSize: 11 }} axisLine={false} tickLine={false} />
              <YAxis hide />
              <Tooltip
                contentStyle={{ background: "#0B0E11", border: "1px solid rgba(200,138,46,0.35)", borderRadius: 12 }}
              />
              <Area type="monotone" dataKey="views" stroke="#D99B38" fill="#C88A2E55" name="Page views" />
              <Area type="monotone" dataKey="visitors" stroke="#F4EFE4" fill="#F4EFE422" name="Unique visitors" />
            </AreaChart>
          </ResponsiveContainer>
        </div>
      </section>

      <section className="grid gap-3 sm:grid-cols-2 xl:grid-cols-4">
        {[
          { to: "/admin/machinery?new=1", label: "Add Machinery", icon: Plus },
          { to: "/admin/photos", label: "Upload Photos", icon: ImageIcon },
          { to: "/admin/homepage", label: "Edit Homepage", icon: Layers },
          { to: "/admin/analytics", label: "View Analytics", icon: BarChart3 },
        ].map((action) => (
          <Button key={action.label} asChild className="h-12 justify-start bg-[#C88A2E] text-[#0B0E11] hover:bg-[#D99B38]">
            <Link to={preview ? "/admin-preview" : action.to}>
              <action.icon className="h-4 w-4" /> {action.label}
            </Link>
          </Button>
        ))}
      </section>

      <div className="grid gap-6 xl:grid-cols-2">
        <section className={card}>
          <div className="mb-4 flex items-center justify-between">
            <h2 className="text-lg font-semibold">Recent leads</h2>
            <Link to={preview ? "/admin-preview" : "/admin/leads"} className="font-mono text-[10px] uppercase tracking-wider text-[#D99B38]">
              View all
            </Link>
          </div>
          <div className="space-y-3">
            {leads.length === 0 && <p className="text-sm text-[#F4EFE4]/60">No leads yet.</p>}
            {leads.map((lead) => (
              <article key={lead.id} className="rounded-xl border border-[#C88A2E]/15 bg-[#0B0E11] p-4">
                <p className="font-medium">{lead.name}</p>
                <p className="text-sm text-[#F4EFE4]/65">{lead.subject || "General enquiry"}</p>
                <p className="mt-2 font-mono text-[10px] text-[#D99B38]">{new Date(lead.created_at).toLocaleString()}</p>
              </article>
            ))}
          </div>
        </section>
        <section className={card}>
          <div className="mb-4 flex items-center justify-between">
            <h2 className="text-lg font-semibold">Recent activity</h2>
            <Link to={preview ? "/admin-preview" : "/admin/activity"} className="font-mono text-[10px] uppercase tracking-wider text-[#D99B38]">
              Activity log
            </Link>
          </div>
          {activityMissing && (
            <p className="text-sm text-[#F4EFE4]/70">Activity log table is not applied yet. Admin edits still save.</p>
          )}
          <div className="space-y-3">
            {!activityMissing && activity.length === 0 && <p className="text-sm text-[#F4EFE4]/60">No recorded admin actions yet.</p>}
            {activity.map((row) => (
              <article key={row.id} className="rounded-xl border border-[#C88A2E]/15 px-4 py-3">
                <p className="text-sm">{row.summary}</p>
                <p className="mt-1 font-mono text-[10px] text-[#D99B38]">{new Date(row.created_at).toLocaleString()}</p>
              </article>
            ))}
          </div>
        </section>
      </div>
    </div>
  );
}
