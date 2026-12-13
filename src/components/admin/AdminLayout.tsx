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
} from "lucide-react";

const nav = [
  { to: "/admin", label: "Dashboard", icon: LayoutDashboard, end: true },
  { to: "/admin/machinery", label: "Machinery", icon: Truck },
  { to: "/admin/cars", label: "Cars", icon: Car },
  { to: "/admin/spare-parts", label: "Spare Parts", icon: Wrench },
  { to: "/admin/brands", label: "Brands", icon: Tag },
  { to: "/admin/leads", label: "Leads", icon: Users },
  { to: "/admin/partners", label: "Institutional Leads", icon: Briefcase },
  { to: "/admin/leases", label: "Lease Applications", icon: Briefcase },
  { to: "/admin/seo", label: "Search & Social", icon: Search },
];


export default function AdminLayout() {
  const { user, loading, isAdmin, isSuperAdmin, signOut } = useAuth();
  const navigate = useNavigate();
  const [open, setOpen] = useState(false);

  const robots = (
    <Helmet>
      <title>Admin | ADNEX</title>
      <meta name="robots" content="noindex, nofollow" />
    </Helmet>
  );

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        {robots}
        <Loader2 className="h-6 w-6 animate-spin text-muted-foreground" />
      </div>
    );
  }

  if (!user) {
    navigate("/auth", { replace: true });
    return null;
  }

  if (!isAdmin && !isSuperAdmin) {
    return (
      <div className="min-h-screen flex items-center justify-center p-6">
        {robots}
        <div className="max-w-md text-center space-y-4">
          <ShieldAlert className="h-12 w-12 mx-auto text-destructive" />
          <h1 className="text-2xl font-semibold">Not Authorized</h1>
          <p className="text-muted-foreground text-sm">
            Your account does not have admin access. Please contact the site owner
            if you believe this is a mistake.
          </p>

          <Button onClick={async () => { await signOut(); navigate("/auth"); }}>
            Sign Out
          </Button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen flex bg-background">
      {robots}
      {/* Mobile top bar */}
      <header className="md:hidden fixed top-0 inset-x-0 z-40 h-14 flex items-center justify-between px-4 border-b bg-background/95 backdrop-blur">
        <button onClick={() => setOpen(!open)} aria-label="Toggle menu" className="p-2">
          {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
        <span className="font-semibold">ADNEX Admin</span>
        <span className="w-9" />
      </header>

      {/* Sidebar */}
      <aside
        className={`${
          open ? "translate-x-0" : "-translate-x-full"
        } md:translate-x-0 fixed md:static inset-y-0 left-0 z-30 w-64 bg-card border-r flex flex-col transition-transform`}
      >
        <div className="h-16 px-6 flex items-center border-b">
          <span className="text-lg font-semibold tracking-tight">ADNEX Admin</span>
        </div>
        <nav className="flex-1 px-3 py-4 space-y-1 overflow-y-auto">
          {nav.map((item) => (
            <NavLink
              key={item.to}
              to={item.to}
              end={item.end}
              onClick={() => setOpen(false)}
              className={({ isActive }) =>
                `flex items-center gap-3 px-3 py-2.5 rounded-md text-sm transition ${
                  isActive
                    ? "bg-primary text-primary-foreground"
                    : "text-muted-foreground hover:bg-accent hover:text-foreground"
                }`
              }
            >
              <item.icon className="h-4 w-4" />
              {item.label}
            </NavLink>
          ))}
        </nav>
        <div className="border-t p-4 space-y-2 text-xs">
          <div className="truncate">
            <div className="font-medium text-foreground">{user.email}</div>
            <div className="text-muted-foreground">
              {isSuperAdmin ? "Super Admin" : "Admin"}
            </div>
          </div>
          <Button variant="outline" size="sm" className="w-full" onClick={async () => { await signOut(); navigate("/auth"); }}>
            <LogOut className="h-4 w-4" /> Sign Out
          </Button>
        </div>
      </aside>

      <main className="flex-1 md:pl-0 pt-14 md:pt-0 min-w-0">
        <div className="p-4 md:p-8 max-w-6xl mx-auto">
          <Outlet />
        </div>
      </main>
    </div>
  );
}