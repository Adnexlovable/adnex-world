import { useEffect, useMemo, useState } from "react";
import { Area, AreaChart, Bar, BarChart, ResponsiveContainer, Tooltip, XAxis, YAxis } from "recharts";
import { supabase } from "@/integrations/supabase/client";
import {
  deviceBreakdown,
  fetchSiteVisits,
  lastNDays,
  seriesForDays,
  sourceBreakdown,
  topPaths,
  type SiteVisitRow,
} from "@/lib/siteVisits";

interface NamedLead {
  id: string;
  name: string;
  email: string;
  subject: string | null;
  source_path: string | null;
  created_at: string;
}

const card = "rounded-2xl border border-[#C88A2E]/20 bg-[#131820] p-5";

export default function AdminAnalytics({ preview = false }: { preview?: boolean }) {
  const [range, setRange] = useState<7 | 30>(7);
  const [rows, setRows] = useState<SiteVisitRow[]>([]);
  const [missing, setMissing] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [leads, setLeads] = useState<NamedLead[]>([]);

  useEffect(() => {
    if (preview) {
      const days = lastNDays(30);
      setRows(
        days.flatMap((day, i) =>
          Array.from({ length: 6 + (i % 5) }, (_, n) => ({
            id: `${day}-${n}`,
            path: n % 4 === 0 ? "/used-jcb" : n % 4 === 1 ? "/machinery" : n % 4 === 2 ? "/jcb-oman" : "/spare-parts",
            page_title: n % 4 === 0 ? "Used JCB for sale in Oman" : "Heavy machinery",
            referrer: n % 3 === 0 ? "https://www.google.com" : n % 3 === 1 ? "https://wa.me/96898675132" : "",
            device_type: n % 2 ? "mobile" : "desktop",
            session_id: `sess-${day}-${n % 4}`,
            visitor_name: n % 5 === 0 ? "Named Lead" : null,
            user_id: null,
            created_at: `${day}T09:00:00.000Z`,
          })),
        ),
      );
      setLeads([
        {
          id: "l1",
          name: "Named Lead",
          email: "buyer@example.com",
          subject: "Used JCB 3CX Oman",
          source_path: "/used-jcb",
          created_at: new Date().toISOString(),
        },
      ]);
      return;
    }

    (async () => {
      const since = new Date();
      since.setUTCDate(since.getUTCDate() - 30);
      const [visitRes, leadRes] = await Promise.all([
        fetchSiteVisits(since.toISOString()),
        supabase.from("leads").select("id, name, email, subject, source_path, created_at").order("created_at", { ascending: false }).limit(20),
      ]);
      setRows(visitRes.rows);
      setMissing(visitRes.missing);
      setError(visitRes.error);
      setLeads((leadRes.data ?? []) as NamedLead[]);
    })();
  }, [preview]);

  const windowRows = useMemo(() => {
    const since = new Date();
    since.setUTCDate(since.getUTCDate() - range);
    return rows.filter((row) => new Date(row.created_at) >= since);
  }, [rows, range]);

  const chart = useMemo(() => seriesForDays(windowRows, lastNDays(range)), [windowRows, range]);
  const pages = useMemo(() => topPaths(windowRows, 12), [windowRows]);
  const sources = useMemo(() => sourceBreakdown(windowRows), [windowRows]);
  const devices = useMemo(() => deviceBreakdown(windowRows), [windowRows]);
  const unique = new Set(windowRows.map((row) => row.session_id)).size;
  const namedSessions = windowRows.filter((row) => row.visitor_name);

  return (
    <div className="space-y-6">
      <header className="flex flex-wrap items-end justify-between gap-3">
        <div>
          <p className="font-mono text-[10px] uppercase tracking-[0.22em] text-[#D99B38]">First-party analytics</p>
          <h1 className="mt-2 text-3xl font-semibold">Analytics</h1>
          <p className="mt-1 text-sm text-[#F4EFE4]/65">
            Free on-site page views. No paid analytics service. Admin and auth routes are not tracked.
          </p>
        </div>
        <div className="flex rounded-full border border-[#C88A2E]/30 p-1">
          {([7, 30] as const).map((value) => (
            <button
              key={value}
              type="button"
              onClick={() => setRange(value)}
              className={`rounded-full px-3 py-1 text-xs ${range === value ? "bg-[#C88A2E] text-[#0B0E11]" : "text-[#F4EFE4]/70"}`}
            >
              {value} days
            </button>
          ))}
        </div>
      </header>

      {missing && (
        <div className="rounded-xl border border-[#C88A2E]/40 bg-[#131820] p-4 text-sm">
          The <span className="font-mono text-[#D99B38]">site_visits</span> table is not on this Supabase project yet.
          Apply <span className="font-mono text-[#D99B38]">supabase/migrations/20261220120000_site_visits_admin_activity_homepage.sql</span>{" "}
          after merge. This tab will populate automatically once the migration is live.
        </div>
      )}
      {error && !missing && <p className="text-sm text-red-300">{error}</p>}

      <section className="grid gap-4 sm:grid-cols-3">
        <div className={card}>
          <p className="text-sm text-[#F4EFE4]/65">Page views</p>
          <p className="mt-2 font-mono text-3xl">{windowRows.length}</p>
        </div>
        <div className={card}>
          <p className="text-sm text-[#F4EFE4]/65">Unique visitors</p>
          <p className="mt-2 font-mono text-3xl">{unique}</p>
        </div>
        <div className={card}>
          <p className="text-sm text-[#F4EFE4]/65">Named sessions</p>
          <p className="mt-2 font-mono text-3xl">{namedSessions.length}</p>
        </div>
      </section>

      <section className={card}>
        <h2 className="mb-4 text-lg font-semibold">Visitors graph</h2>
        <div className="h-72">
          <ResponsiveContainer width="100%" height="100%">
            <AreaChart data={chart}>
              <XAxis dataKey="label" tick={{ fill: "#D99B38", fontSize: 11 }} axisLine={false} tickLine={false} />
              <YAxis tick={{ fill: "#F4EFE4", fontSize: 11 }} axisLine={false} tickLine={false} />
              <Tooltip contentStyle={{ background: "#0B0E11", border: "1px solid rgba(200,138,46,0.35)", borderRadius: 12 }} />
              <Area type="monotone" dataKey="views" stroke="#D99B38" fill="#C88A2E55" name="Daily page views" />
              <Area type="monotone" dataKey="visitors" stroke="#F4EFE4" fill="#F4EFE422" name="Unique visitors" />
            </AreaChart>
          </ResponsiveContainer>
        </div>
      </section>

      <div className="grid gap-6 xl:grid-cols-2">
        <section className={card}>
          <h2 className="mb-4 text-lg font-semibold">Top visited pages and machinery</h2>
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead className="text-left text-[#F4EFE4]/60">
                <tr>
                  <th className="pb-2">Page</th>
                  <th className="pb-2">Path</th>
                  <th className="pb-2 text-right">Views</th>
                </tr>
              </thead>
              <tbody>
                {pages.map((page) => (
                  <tr key={page.path} className="border-t border-[#C88A2E]/10">
                    <td className="py-2 pr-3">{page.title}</td>
                    <td className="py-2 pr-3 font-mono text-xs text-[#D99B38]">{page.path}</td>
                    <td className="py-2 text-right font-mono">{page.views}</td>
                  </tr>
                ))}
                {pages.length === 0 && (
                  <tr>
                    <td colSpan={3} className="py-4 text-[#F4EFE4]/60">
                      No visits recorded in this window.
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        </section>

        <section className={card}>
          <h2 className="mb-4 text-lg font-semibold">Traffic sources and devices</h2>
          <div className="h-48">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart
                data={Object.entries(sources).map(([name, value]) => ({ name, value }))}
              >
                <XAxis dataKey="name" tick={{ fill: "#D99B38", fontSize: 11 }} axisLine={false} tickLine={false} />
                <YAxis hide />
                <Tooltip contentStyle={{ background: "#0B0E11", border: "1px solid rgba(200,138,46,0.35)", borderRadius: 12 }} />
                <Bar dataKey="value" fill="#C88A2E" radius={[8, 8, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
          <dl className="mt-4 grid grid-cols-3 gap-3 text-center">
            {Object.entries(devices).map(([name, value]) => (
              <div key={name} className="rounded-xl border border-[#C88A2E]/15 p-3">
                <dt className="text-xs uppercase tracking-wider text-[#F4EFE4]/60">{name}</dt>
                <dd className="mt-1 font-mono text-xl">{value}</dd>
              </div>
            ))}
          </dl>
        </section>
      </div>

      <section className={card}>
        <h2 className="mb-4 text-lg font-semibold">Recent visitors and named leads</h2>
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead className="text-left text-[#F4EFE4]/60">
              <tr>
                <th className="pb-2">Name</th>
                <th className="pb-2">Page / source</th>
                <th className="pb-2">Device</th>
                <th className="pb-2">Time</th>
              </tr>
            </thead>
            <tbody>
              {leads.map((lead) => (
                <tr key={`lead-${lead.id}`} className="border-t border-[#C88A2E]/10">
                  <td className="py-2 pr-3">
                    {lead.name}
                    <div className="text-xs text-[#F4EFE4]/55">{lead.email}</div>
                  </td>
                  <td className="py-2 pr-3">
                    {lead.subject || "Enquiry"}
                    <div className="font-mono text-xs text-[#D99B38]">{lead.source_path || "lead form"}</div>
                  </td>
                  <td className="py-2 pr-3">Lead</td>
                  <td className="py-2 font-mono text-xs">{new Date(lead.created_at).toLocaleString()}</td>
                </tr>
              ))}
              {windowRows.slice(0, 25).map((row) => (
                <tr key={row.id} className="border-t border-[#C88A2E]/10">
                  <td className="py-2 pr-3">{row.visitor_name || "Anonymous visitor"}</td>
                  <td className="py-2 pr-3">
                    <div className="font-mono text-xs text-[#D99B38]">{row.path}</div>
                    <div className="text-xs text-[#F4EFE4]/55">{row.referrer || "Direct"}</div>
                  </td>
                  <td className="py-2 pr-3">{row.device_type}</td>
                  <td className="py-2 font-mono text-xs">{new Date(row.created_at).toLocaleString()}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>
    </div>
  );
}
