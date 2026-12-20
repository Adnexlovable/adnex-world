import { Helmet } from "react-helmet-async";
import AdminDashboard from "./AdminDashboard";
import AdminAnalytics from "./AdminAnalytics";

/** Local screenshot route. Noindex. Does not grant real admin access. */
export default function AdminPreview() {
  return (
    <div className="min-h-screen bg-[#0B0E11] text-[#F4EFE4]">
      <Helmet>
        <title>Super Admin preview | ADNEX</title>
        <meta name="robots" content="noindex, nofollow" />
      </Helmet>
      <div className="border-b border-[#C88A2E]/20 bg-[#131820] px-6 py-4">
        <p className="font-mono text-[10px] uppercase tracking-[0.22em] text-[#D99B38]">Preview state</p>
        <h1 className="text-xl font-semibold">ADNEX Super Admin</h1>
      </div>
      <div className="mx-auto max-w-6xl space-y-12 p-4 md:p-8">
        <AdminDashboard preview />
        <AdminAnalytics preview />
      </div>
    </div>
  );
}
