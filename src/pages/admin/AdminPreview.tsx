import { Helmet } from "react-helmet-async";
import AdminDashboard from "./AdminDashboard";
import AdminOrders from "./AdminOrders";
import AdminCustomers from "./AdminCustomers";
import AdminInbox from "./AdminInbox";
import AdminAnalytics from "./AdminAnalytics";
import AdminActivity from "./AdminActivity";

const NAV = [
  "Dashboard",
  "Orders",
  "Customers",
  "Inbox",
  "Analytics",
  "Catalogue",
  "Photos / Media",
  "Homepage / Sections",
  "Institutional Leads",
  "Lease Applications",
  "Search & SEO",
];

/** Local screenshot route. Noindex. Does not grant real admin access. */
export default function AdminPreview() {
  return (
    <div className="flex min-h-screen bg-[#0e0d0c] text-[#f4efe6]">
      <Helmet>
        <title>Super Admin preview | ADNEX</title>
        <meta name="robots" content="noindex, nofollow" />
      </Helmet>
      <aside className="hidden w-64 shrink-0 flex-col border-r border-[#f99532]/20 bg-[#13161b] md:flex">
        <div className="border-b border-[#f99532]/20 px-5 py-4 text-sm font-semibold">adnex.world/admin</div>
        <nav className="flex-1 space-y-1 px-3 py-4">
          {NAV.map((label, index) => (
            <div
              key={label}
              className={`rounded-md px-3 py-2.5 text-sm ${index === 0 ? "bg-[#f99532] text-[#0e0d0c]" : "text-[#f4efe6]/75"}`}
            >
              {label}
            </div>
          ))}
          <div className="my-4 border-t border-[#f99532]/20" />
          <p className="px-3 pb-2 text-[10px] uppercase tracking-[0.18em] text-[#f99532]">Owner</p>
          {["Security Settings", "Activity log", "Sign out"].map((label) => (
            <div key={label} className="rounded-md px-3 py-2.5 text-sm text-[#f4efe6]/75">
              {label}
            </div>
          ))}
        </nav>
        <div className="border-t border-[#f99532]/20 p-4 text-xs text-[#f4efe6]/70">Adnan · Super Admin</div>
      </aside>
      <div className="min-w-0 flex-1">
        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#f99532]/20 px-6 py-4">
          <div>
            <p className="text-lg font-semibold">Welcome back, Adnan</p>
            <p className="text-sm text-[#f4efe6]/65">Sunday, 20 December 2026, Muscat, Oman</p>
          </div>
          <div className="flex items-center gap-3">
            <span className="rounded-full bg-[#f99532] px-3 py-1 text-[11px] font-semibold uppercase tracking-wider text-[#0e0d0c]">
              Super Admin
            </span>
            <span className="text-sm text-[#f4efe6]/80">Open site ↗</span>
            <span className="rounded-md bg-[#f99532] px-3 py-2 text-sm font-semibold text-[#0e0d0c]">+ ADD</span>
          </div>
        </div>
        <div className="mx-auto max-w-6xl space-y-12 p-4 md:p-8">
          <AdminDashboard preview />
          <AdminOrders preview />
          <AdminCustomers preview />
          <AdminInbox preview />
          <AdminAnalytics preview />
          <AdminActivity preview />
        </div>
      </div>
    </div>
  );
}
