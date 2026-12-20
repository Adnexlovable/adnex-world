import { useState } from "react";
import { NavLink, Outlet, useNavigate } from "react-router-dom";
import { Helmet } from "react-helmet-async";
import { useAuth } from "@/hooks/useAuth";
import { Button } from "@/components/ui/button";
import {
  LayoutDashboard,
  ShoppingCart,
  Users,
  Inbox,
  BarChart3,
  Package,
  Image as ImageIcon,
  Layers,
  Briefcase,
  Search,
  ShieldCheck,
  ScrollText,
  LogOut,
  Menu,
  X,
  Loader2,
  ShieldAlert,
  Plus,
  ExternalLink,
} from "lucide-react";

const mainNav = [
  { to: "/admin", label: "Dashboard", icon: LayoutDashboard, end: true },
  { to: "/admin/orders", label: "Orders", icon: ShoppingCart },
  { to: "/admin/customers", label: "Customers", icon: Users },
  { to: "/admin/inbox", label: "Inbox", icon: Inbox },
  { to: "/admin/analytics", label: "Analytics", icon: BarChart3 },
  { to: "/admin/catalogue", label: "Catalogue", icon: Package },
  { to: "/admin/photos", label: "Photos / Media", icon: ImageIcon },
  { to: "/admin/homepage", label: "Homepage / Sections", icon: Layers },
  { to: "/admin/partners", label: "Institutional Leads", icon: Briefcase },
  { to: "/admin/leases", label: "Lease Applications", icon: Briefcase },
  { to: "/admin/seo", label: "Search & SEO", icon: Search },
];

const ownerNav = [
  { to: "/admin/security", label: "Security Settings", icon: ShieldCheck },
  { to: "/admin/activity", label: "Activity log", icon: ScrollText },
];

function muscatStamp(date = new Date()) {
  return new Intl.DateTimeFormat("en-GB", {
    weekday: "long",
    day: "numeric",
    month: "long",
    year: "numeric",
    timeZone: "Asia/Muscat",
  }).format(date) + ", Muscat, Oman";
}

function NavItems({
  items,
  onClick,
}: {
  items: { to: string; label: string; icon: typeof LayoutDashboard; end?: boolean }[];
  onClick: () => void;
}) {
  return (
    <>
      {items.map((item) => (
        <NavLink
          key={item.to}
          to={item.to}
          end={item.end}
          onClick={onClick}
          className={({ isActive }) =>
            `flex items-center gap-3 rounded-md px-3 py-2.5 text-sm transition ${
              isActive ? "bg-[#f99532] text-[#0e0d0c]" : "text-[#f4efe6]/75 hover:bg-white/5 hover:text-white"
            }`
          }
        >
          <item.icon className="h-4 w-4" />
          {item.label}
        </NavLink>
      ))}
    </>
  );
}

export default function AdminLayout() {
  const { user, loading, isSuperAdmin, signOut } = useAuth();
  const navigate = useNavigate();
  const [open, setOpen] = useState(false);

  const robots = (
    <Helmet>
      <title>Super Admin | ADNEX</title>
      <meta name="robots" content="noindex, nofollow" />
    </Helmet>
  );

  if (loading) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-[#0e0d0c]">
        {robots}
        <Loader2 className="h-6 w-6 animate-spin text-[#f99532]" />
      </div>
    );
  }

  if (!user) {
    navigate("/auth", { replace: true });
    return null;
  }

  if (!isSuperAdmin) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-[#0e0d0c] p-6 text-[#f4efe6]">
        {robots}
        <div className="max-w-md space-y-4 text-center">
          <ShieldAlert className="mx-auto h-12 w-12 text-[#f99532]" />
          <h1 className="text-2xl font-semibold">Owner access only</h1>
          <p className="text-sm text-[#f4efe6]/70">The ADNEX Super Admin is restricted to the site owner.</p>
          <Button className="bg-[#f99532] text-[#0e0d0c] hover:bg-[#C88A2E]" onClick={async () => { await signOut(); navigate("/auth"); }}>
            Sign Out
          </Button>
        </div>
      </div>
    );
  }

  return (
    <div className="flex min-h-screen bg-[#0e0d0c] text-[#f4efe6]">
      {robots}
      <header className="fixed inset-x-0 top-0 z-40 flex h-14 items-center justify-between border-b border-[#f99532]/20 bg-[#0e0d0c]/95 px-4 md:hidden">
        <button onClick={() => setOpen(!open)} aria-label="Toggle menu" className="p-2">
          {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
        <span className="text-sm font-semibold">adnex.world/admin</span>
        <span className="w-9" />
      </header>

      <aside
        className={`${open ? "translate-x-0" : "-translate-x-full"} fixed inset-y-0 left-0 z-30 flex w-64 flex-col border-r border-[#f99532]/20 bg-[#13161b] transition-transform md:static md:translate-x-0`}
      >
        <div className="border-b border-[#f99532]/20 px-5 py-4">
          <div className="text-sm font-semibold tracking-wide">adnex.world/admin</div>
        </div>
        <nav className="flex-1 space-y-1 overflow-y-auto px-3 py-4">
          <NavItems items={mainNav} onClick={() => setOpen(false)} />
          <div className="my-4 border-t border-[#f99532]/20" />
          <p className="px-3 pb-2 text-[10px] uppercase tracking-[0.18em] text-[#f99532]">Owner</p>
          <NavItems items={ownerNav} onClick={() => setOpen(false)} />
          <button
            type="button"
            onClick={async () => { await signOut(); navigate("/auth"); }}
            className="flex w-full items-center gap-3 rounded-md px-3 py-2.5 text-sm text-[#f4efe6]/75 hover:bg-white/5"
          >
            <LogOut className="h-4 w-4" /> Sign out
          </button>
        </nav>
        <div className="border-t border-[#f99532]/20 p-4 text-xs text-[#f4efe6]/70">Adnan · Super Admin</div>
      </aside>

      <div className="flex min-w-0 flex-1 flex-col pt-14 md:pt-0">
        <div className="hidden items-center justify-between border-b border-[#f99532]/20 px-6 py-4 md:flex">
          <div>
            <p className="text-lg font-semibold">Welcome back, Adnan</p>
            <p className="text-sm text-[#f4efe6]/65">{muscatStamp()}</p>
          </div>
          <div className="flex items-center gap-3">
            <span className="rounded-full bg-[#f99532] px-3 py-1 text-[11px] font-semibold uppercase tracking-wider text-[#0e0d0c]">
              Super Admin
            </span>
            <a href="/" target="_blank" rel="noreferrer" className="inline-flex items-center gap-1 text-sm text-[#f4efe6]/80 hover:text-[#f99532]">
              Open site <ExternalLink className="h-3.5 w-3.5" />
            </a>
            <Button className="bg-[#f99532] text-[#0e0d0c] hover:bg-[#C88A2E]" onClick={() => navigate("/admin/machinery?new=1")}>
              <Plus className="h-4 w-4" /> ADD
            </Button>
          </div>
        </div>
        <main className="min-w-0 flex-1">
          <div className="mx-auto max-w-6xl p-4 md:p-8">
            <Outlet />
          </div>
        </main>
      </div>
    </div>
  );
}
