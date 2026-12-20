import { Helmet } from "react-helmet-async";
import AdminDashboard from "./AdminDashboard";
import AdminOrders from "./AdminOrders";
import AdminCustomers from "./AdminCustomers";
import AdminInbox from "./AdminInbox";
import AdminAnalytics from "./AdminAnalytics";
import AdminActivity from "./AdminActivity";

/** Local screenshot route. Noindex. Does not grant real admin access. */
export default function AdminPreview() {
  return (
    <div className="min-h-screen bg-[#0e0d0c] text-[#f4efe6]">
      <Helmet>
        <title>Super Admin preview | ADNEX</title>
        <meta name="robots" content="noindex, nofollow" />
      </Helmet>
      <div className="border-b border-[#f99532]/20 bg-[#13161b] px-6 py-4">
        <p className="text-lg font-semibold">Welcome back, Adnan</p>
        <p className="text-sm text-[#f4efe6]/65">Sunday, 20 December 2026, Muscat, Oman</p>
        <span className="mt-2 inline-block rounded-full bg-[#f99532] px-3 py-1 text-[11px] font-semibold uppercase tracking-wider text-[#0e0d0c]">
          Super Admin
        </span>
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
  );
}
