import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { supabase } from "@/integrations/supabase/client";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Truck, Car, Tag, Users, MousePointerClick } from "lucide-react";
import { fetchTopCategoryClicks, type CategoryClickStat } from "@/lib/categoryClicks";

export default function AdminDashboard() {
  const [counts, setCounts] = useState({ machinery: 0, cars: 0, brands: 0, leads: 0 });
  const [topCategories, setTopCategories] = useState<CategoryClickStat[]>([]);

  useEffect(() => {
    fetchTopCategoryClicks().then(setTopCategories);
  }, []);

  useEffect(() => {
    (async () => {
      const [m, c, b, l] = await Promise.all([
        supabase.from("admin_products").select("id", { count: "exact", head: true }).eq("kind", "machinery"),
        supabase.from("admin_products").select("id", { count: "exact", head: true }).eq("kind", "car"),
        supabase.from("admin_brands").select("id", { count: "exact", head: true }),
        supabase.from("leads").select("id", { count: "exact", head: true }),
      ]);
      setCounts({ machinery: m.count ?? 0, cars: c.count ?? 0, brands: b.count ?? 0, leads: l.count ?? 0 });
    })();
  }, []);

  const tiles = [
    { to: "/admin/machinery", label: "Machinery", icon: Truck, value: counts.machinery },
    { to: "/admin/cars", label: "Cars", icon: Car, value: counts.cars },
    { to: "/admin/brands", label: "Brands", icon: Tag, value: counts.brands },
    { to: "/admin/leads", label: "Verified Leads", icon: Users, value: counts.leads },
  ];

  return (
    <div className="space-y-6">
      <header>
        <h1 className="text-2xl font-bold tracking-tight">Dashboard</h1>
        <p className="text-muted-foreground text-sm">
          Manage your inventory and brands from one place.
        </p>
      </header>

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {tiles.map((t) => (
          <Link key={t.to} to={t.to}>
            <Card className="hover:border-primary transition cursor-pointer">
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium">{t.label}</CardTitle>
                <t.icon className="h-4 w-4 text-muted-foreground" />
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold">{t.value}</div>
                <p className="text-xs text-muted-foreground">Total items</p>
              </CardContent>
            </Card>
          </Link>
        ))}
      </div>

      <Card>
        <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
          <CardTitle className="text-sm font-medium">Top clicked categories</CardTitle>
          <MousePointerClick className="h-4 w-4 text-muted-foreground" />
        </CardHeader>
        <CardContent>
          {topCategories.length === 0 ? (
            <p className="text-sm text-muted-foreground">
              No category clicks recorded yet.
            </p>
          ) : (
            <ul className="space-y-3">
              {topCategories.map((c) => {
                const max = topCategories[0].clicks || 1;
                return (
                  <li key={c.categoryId} className="space-y-1">
                    <div className="flex items-center justify-between text-sm">
                      <span className="font-medium">{c.categoryName}</span>
                      <span className="text-muted-foreground">{c.clicks} clicks</span>
                    </div>
                    <div className="h-2 w-full rounded-full bg-muted">
                      <div
                        className="h-2 rounded-full bg-primary"
                        style={{ width: `${Math.round((c.clicks / max) * 100)}%` }}
                      />
                    </div>
                  </li>
                );
              })}
            </ul>
          )}
        </CardContent>
      </Card>
    </div>
  );
}