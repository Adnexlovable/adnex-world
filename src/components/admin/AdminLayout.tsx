import { ReactNode, useState } from "react";
import { NavLink, Outlet, useNavigate } from "react-router-dom";
import { Helmet } from "react-helmet-async";
import { useAuth } from "@/hooks/useAuth";
import { Button } from "@/components/ui/button";
import {
  LayoutDashboard,
  Truck,
  Car,
  Tag,
  Users,
  LogOut,
  Menu,
  X,
  Wrench,
  Briefcase,
  ShieldAlert,
  Search,
  Loader2,
  BarChart3,
  Image as ImageIcon,
  Layers,
  ShieldCheck,
  ScrollText,
  Crown,
} from "lucide-react";

const manageNav = [
  { to: "/admin", label: "Overview", icon: LayoutDashboard, end: true },
  { to: "/admin/analytics", label: "Analytics", icon: BarChart3 },
  { to: "/admin/machinery", label: "Machinery", icon: Truck },
  { to: "/admin/cars", label: "Cars", icon: Car },
  { to: "/admin/spare-parts", label: "Spare Parts", icon: Wrench },
  { to: "/admin/brands", label: "Brands", icon: Tag },
  { to: "/admin/photos", label: "Photos / Media", icon: ImageIcon },
  { to: "/admin/homepage", label: "Homepage", icon: Layers },
  { to: "/admin/leads", label: "Leads", icon: Users },
  { to: "/admin/partners", label: "Institutional Leads", icon: Briefcase },
  { to: "/admin/leases", label: "Lease Applications", icon: Briefcase },
  { to: "/admin/seo", label: "Search & Social", icon: Search },
];

const ownerNav = [
  { to: "/admin/security", label: "Security", icon: ShieldCheck },
  { to: "/admin/activity", label: "Activity Log", icon: ScrollText },
];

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
              isActive
                ? "bg-[#C88A2E] text-[#0B0E11]"
                : "text-[#F4EFE4]/70 hover:bg-white/5 hover:text-[#F4EFE4]"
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

export default function AdminLayout({ preview = false }: { preview?: boolean }) {
  const { user, loading, isSuperAdmin, signOut } = useAuth();
  const navigate = useNavigate();
  const [open, setOpen] = useState(false);

  const robots = (
    <Helmet>
      <title>Super Admin | ADNEX</title>
      <meta name="robots" content="noindex, nofollow" />
    </Helmet>
  );

  if (!preview && loading) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-[#0B0E11]">
        {robots}
        <Loader2 className="h-6 w-6 animate-spin text-[#D99B38]" />
      </div>
    );
  }

  if (!preview && !user) {
    navigate("/auth", { replace: true });
    return null;
  }

  if (!preview && !isSuperAdmin) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-[#0B0E11] p-6 text-[#F4EFE4]">
        {robots}
        <div className="max-w-md space-y-4 text-center">
          <ShieldAlert className="mx-auto h-12 w-12 text-[#D99B38]" />
          <h1 className="text-2xl font-semibold">Owner access only</h1>
          <p className="text-sm text-[#F4EFE4]/70">
            The ADNEX Super Admin is restricted to the site owner. This account cannot open /admin.
          </p>
          <Button
            className="bg-[#C88A2E] text-[#0B0E11] hover:bg-[#D99B38]"
            onClick={async () => {
              await signOut();
              navigate("/auth");
            }}
          >
            Sign Out
          </Button>
        </div>
      </div>
    );
  }

  const email = preview ? "preview@adnex.world" : user?.email;

  const chrome = (children: ReactNode) => (
    <div className="flex min-h-screen bg-[#0B0E11] text-[#F4EFE4]">
      {robots}
      <header className="fixed inset-x-0 top-0 z-40 flex h-14 items-center justify-between border-b border-[#C88A2E]/20 bg-[#0B0E11]/95 px-4 backdrop-blur md:hidden">
        <button onClick={() => setOpen(!open)} aria-label="Toggle menu" className="p-2">
          {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
        <span className="font-semibold tracking-wide">ADNEX Super Admin</span>
        <span className="w-9" />
      </header>

      <aside
        className={`${
          open ? "translate-x-0" : "-translate-x-full"
        } fixed inset-y-0 left-0 z-30 flex w-64 flex-col border-r border-[#C88A2E]/20 bg-[#131820] transition-transform md:static md:translate-x-0`}
      >
        <div className="flex h-16 items-center gap-3 border-b border-[#C88A2E]/20 px-5">
          <div className="grid h-9 w-9 place-items-center rounded-full border border-[#C88A2E]/50">
            <Crown className="h-4 w-4 text-[#D99B38]" />
          </div>
          <div className="leading-tight">
            <div className="text-sm font-semibold tracking-wide">ADNEX</div>
            <div className="font-mono text-[10px] uppercase tracking-[0.18em] text-[#D99B38]">Owner admin</div>
          </div>
        </div>
        <nav className="flex-1 space-y-1 overflow-y-auto px-3 py-4">
          <p className="px-3 pb-2 font-mono text-[10px] uppercase tracking-[0.18em] text-[#D99B38]/80">Manage</p>
          <NavItems items={manageNav} onClick={() => setOpen(false)} />
          <p className="mt-6 px-3 pb-2 font-mono text-[10px] uppercase tracking-[0.18em] text-[#D99B38]/80">Owner</p>
          <NavItems items={ownerNav} onClick={() => setOpen(false)} />
        </nav>
        <div className="space-y-2 border-t border-[#C88A2E]/20 p-4 text-xs">
          <div className="truncate">
            <div className="font-medium text-[#F4EFE4]">{email}</div>
            <div className="text-[#F4EFE4]/60">Super Admin</div>
          </div>
          {!preview && (
            <Button
              variant="outline"
              size="sm"
              className="w-full border-[#C88A2E]/40 bg-transparent text-[#F4EFE4] hover:bg-white/5"
              onClick={async () => {
                await signOut();
                navigate("/auth");
              }}
            >
              <LogOut className="h-4 w-4" /> Sign Out
            </Button>
          )}
        </div>
      </aside>

      <main className="min-w-0 flex-1 pt-14 md:pt-0">
        <div className="mx-auto max-w-6xl p-4 md:p-8">{children}</div>
      </main>
    </div>
  );

  if (preview) return chrome(<Outlet />);
  return chrome(<Outlet />);
}
