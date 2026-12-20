import { useEffect, useMemo, useState } from "react";
import { Link } from "react-router-dom";
import { Area, AreaChart, ResponsiveContainer, Tooltip, XAxis, YAxis } from "recharts";
import { supabase } from "@/integrations/supabase/client";
import { fetchSiteVisits, lastNDays, seriesForDays, topPaths, type SiteVisitRow } from "@/lib/siteVisits";
import { isMissingRelation } from "@/lib/missingTable";
import type { CustomerOrder } from "@/lib/customerOrders";

const card = "rounded-2xl border border-[#f99532]/20 bg-[#13161b] p-5";

interface LeadRow {
  id: string;
  name: string;
  subject: string | null;
  created_at: string;
}

export default function AdminDashboard({ preview = false }: { preview?: boolean }) {
  const [ordersToday, setOrdersToday] = useState(0);
  const [inquiries, setInquiries] = useState(0);
  const [visitors7, setVisitors7] = useState(0);
  const [customers, setCustomers] = useState(0);
  const [orders, setOrders] = useState<(CustomerOrder & { customer_name?: string })[]>([]);
  const [leads, setLeads] = useState<LeadRow[]>([]);
  const [visits, setVisits] = useState<SiteVisitRow[]>([]);
  const [topMachine, setTopMachine] = useState("—");
  const [activity, setActivity] = useState<{ id: string; summary: string; created_at: string }[]>([]);
  const [missing, setMissing] = useState<string | null>(null);

  useEffect(() => {
    if (preview) {
      setOrdersToday(3);
      setInquiries(5);
      setVisitors7(146);
      setCustomers(12);
      setTopMachine("/used-jcb");
      setOrders([
        {
          id: "o1",
          order_code: "ADX-7F3A91C",
          user_id: "u1",
          product_id: null,
          product_name: "Used JCB 3CX",
          category: "Backhoe Loader",
          customer_name: "Sample Buyer",
          quantity: 1,
          unit_price: null,
          currency: "OMR",
          status: "pending",
          delivery_address: "Ghala, Muscat, Oman",
          phone_whatsapp: "+96890000000",
          customer_notes: null,
          admin_notes: null,
          created_at: new Date().toISOString(),
          updated_at: new Date().toISOString(),
        },
      ]);
      setLeads([{ id: "l1", name: "Sample Buyer", subject: "Used JCB 3CX", created_at: new Date().toISOString() }]);
      setActivity([{ id: "a1", summary: "Customer placed order ADX-7F3A91C", created_at: new Date().toISOString() }]);
      const days = lastNDays(7);
      setVisits(
        days.flatMap((day, i) =>
          Array.from({ length: 6 + i }, (_, n) => ({
            id: `${day}-${n}`,
            path: "/used-jcb",
            page_title: "Used JCB",
            referrer: "",
            device_type: "mobile",
            session_id: `s-${day}-${n % 4}`,
            visitor_name: null,
            user_id: null,
            created_at: `${day}T10:00:00.000Z`,
          })),
        ),
      );
      return;
    }

    (async () => {
      const start = new Date();
      start.setHours(0, 0, 0, 0);
      const since = new Date();
      since.setUTCDate(since.getUTCDate() - 7);
      const [orderRes, leadCount, leadRows, customerRes, profileRes, visitRes, activityRes] = await Promise.all([
        supabase.from("customer_orders").select("*").order("created_at", { ascending: false }).limit(20),
        supabase.from("leads").select("id", { count: "exact", head: true }),
        supabase.from("leads").select("id, name, subject, created_at").order("created_at", { ascending: false }).limit(5),
        supabase.from("customer_profiles").select("user_id", { count: "exact", head: true }),
        supabase.from("customer_profiles").select("user_id, full_name"),
        fetchSiteVisits(since.toISOString()),
        supabase.from("admin_activity").select("id, summary, created_at").order("created_at", { ascending: false }).limit(5),
      ]);
      if (orderRes.error && isMissingRelation(orderRes.error)) setMissing("customer_orders");
      const names = new Map((profileRes.data ?? []).map((row) => [row.user_id, row.full_name]));
      const orderRows = ((orderRes.data ?? []) as CustomerOrder[]).map((row) => ({
        ...row,
        customer_name: names.get(row.user_id),
      }));
      setOrders(orderRows);
      setOrdersToday(orderRows.filter((row) => new Date(row.created_at) >= start).length);
      setInquiries(leadCount.count ?? 0);
      setLeads((leadRows.data ?? []) as LeadRow[]);
      if (customerRes.error && isMissingRelation(customerRes.error)) setMissing("customer_profiles");
      setCustomers(customerRes.count ?? 0);
      setVisits(visitRes.rows);
      setVisitors7(new Set(visitRes.rows.map((row) => row.session_id)).size);
      setTopMachine(topPaths(visitRes.rows.filter((row) => /machinery|jcb/i.test(row.path)), 1)[0]?.path ?? "—");
      if (activityRes.error && isMissingRelation(activityRes.error)) setMissing("admin_activity");
      else setActivity(activityRes.data ?? []);
    })();
  }, [preview]);

  const chart = useMemo(() => {
    const days = lastNDays(7);
    const visitSeries = seriesForDays(visits, days);
    return visitSeries.map((row) => ({
      ...row,
      orders: orders.filter((order) => order.created_at.slice(0, 10) === row.day).length,
    }));
  }, [visits, orders]);

  const kpis = [
    { label: "TODAY'S ORDERS", value: ordersToday, sub: "Placed today" },
    { label: "NEW INQUIRIES", value: inquiries, sub: "All inbox leads" },
    { label: "7-DAY VISITORS", value: visitors7, sub: "Unique sessions" },
    { label: "LOGGED-IN CUSTOMERS", value: customers, sub: "Saved profiles" },
  ];

  return (
    <div className="space-y-6">
      <h1 className="text-3xl font-semibold">Dashboard</h1>
      {missing && (
        <div className="rounded-xl border border-[#f99532]/40 bg-[#13161b] p-4 text-sm">
          Apply the latest Supabase migrations, including `20261220150000_customer_profiles_and_orders.sql`, after merge. Missing: {missing}.
        </div>
      )}
      <section className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        {kpis.map((kpi) => (
          <div key={kpi.label} className={card}>
            <p className="text-[11px] uppercase tracking-[0.16em] text-[#f99532]">{kpi.label}</p>
            <p className="mt-3 text-3xl font-semibold">{kpi.value}</p>
            <p className="mt-1 text-xs text-[#f4efe6]/60">{kpi.sub}</p>
          </div>
        ))}
      </section>

      <section className={card}>
        <h2 className="mb-4 text-lg font-semibold">Visitors & Orders — Last 7 Days</h2>
        <div className="h-64">
          <ResponsiveContainer width="100%" height="100%">
            <AreaChart data={chart}>
              <XAxis dataKey="label" interval={0} tick={{ fill: "#f99532", fontSize: 11 }} axisLine={false} tickLine={false} />
              <YAxis tick={{ fill: "#f4efe6", fontSize: 11 }} axisLine={false} tickLine={false} width={28} />
              <Tooltip contentStyle={{ background: "#0e0d0c", border: "1px solid rgba(249,149,50,0.35)", borderRadius: 12 }} />
              <Area type="monotone" dataKey="views" stroke="#f99532" fill="#f9953255" name="Visitors / views" isAnimationActive={false} />
              <Area type="monotone" dataKey="orders" stroke="#f4efe6" fill="#f4efe622" name="Orders" isAnimationActive={false} />
            </AreaChart>
          </ResponsiveContainer>
        </div>
      </section>

      <section className="grid gap-3 sm:grid-cols-2 xl:grid-cols-4">
        {[
          { to: "/admin/machinery?new=1", label: "ADD PRODUCT" },
          { to: "/admin/inbox", label: "REPLY TO INQUIRY" },
          { to: "/admin/orders", label: "VIEW ORDERS" },
          { to: "/admin/homepage", label: "EDIT HOMEPAGE SECTIONS" },
        ].map((action) => (
          <Link key={action.label} to={preview ? "/admin-preview" : action.to} className="rounded-xl bg-[#f99532] px-4 py-3 text-center text-sm font-semibold text-[#0e0d0c]">
            {action.label}
          </Link>
        ))}
      </section>

      <div className="grid gap-6 xl:grid-cols-2">
        <section className={card}>
          <h2 className="mb-4 text-lg font-semibold">Recent orders</h2>
          {orders.length === 0 && <p className="text-sm text-[#f4efe6]/60">No orders yet.</p>}
          {orders.slice(0, 5).map((order) => (
            <article key={order.id} className="mb-3 rounded-xl border border-[#f99532]/15 p-3">
              <p className="font-semibold">{order.order_code}</p>
              <p className="text-sm text-[#f4efe6]/70">
                {order.customer_name || "Customer"} · {order.product_name} · {order.status}
              </p>
            </article>
          ))}
        </section>
        <section className={card}>
          <h2 className="mb-4 text-lg font-semibold">Recent inquiries</h2>
          <p className="mb-3 text-xs text-[#f99532]">Top viewed machinery: {topMachine}</p>
          {leads.map((lead) => (
            <article key={lead.id} className="mb-3 rounded-xl border border-[#f99532]/15 p-3">
              <p className="font-semibold">{lead.name}</p>
              <p className="text-sm text-[#f4efe6]/70">{lead.subject || "General enquiry"}</p>
            </article>
          ))}
        </section>
      </div>

      <div className="grid gap-6 xl:grid-cols-2">
        <section className={card}>
          <h2 className="text-lg font-semibold">Security</h2>
          <p className="mt-3 text-sm">Owner-only access: Enabled</p>
          <Link to={preview ? "/admin-preview" : "/admin/security"} className="mt-4 inline-block text-sm text-[#f99532]">
            Open Security Settings
          </Link>
        </section>
        <section className={card}>
          <h2 className="mb-3 text-lg font-semibold">Activity</h2>
          {activity.map((row) => (
            <p key={row.id} className="mb-2 text-sm text-[#f4efe6]/80">{row.summary}</p>
          ))}
        </section>
      </div>
    </div>
  );
}
