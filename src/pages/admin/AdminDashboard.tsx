import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { supabase } from "@/integrations/supabase/client";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Truck, Car, Tag, Users, MousePointerClick, Wrench, Plus, ChevronRight } from "lucide-react";
import { fetchTopCategoryClicks, type CategoryClickStat } from "@/lib/categoryClicks";

export default function AdminDashboard() {
  const [counts, setCounts] = useState({ machinery: 0, cars: 0, parts: 0, brands: 0, leads: 0 });
  const [addOpen, setAddOpen] = useState(false);
  const [topCategories, setTopCategories] = useState<CategoryClickStat[]>([]);

  useEffect(() => {
    fetchTopCategoryClicks().then(setTopCategories);
  }, []);

  useEffect(() => {
    (async () => {
      const [m, c, s, b, l] = await Promise.all([
        supabase.from("admin_products").select("id", { count: "exact", head: true }).eq("kind", "machinery"),
        supabase.from("admin_products").select("id", { count: "exact", head: true }).eq("kind", "car"),
        supabase.from("admin_products").select("id", { count: "exact", head: true }).eq("kind", "part"),
        supabase.from("admin_brands").select("id", { count: "exact", head: true }),
        supabase.from("leads").select("id", { count: "exact", head: true }),
      ]);
      setCounts({
        machinery: m.count ?? 0,
        cars: c.count ?? 0,
        parts: s.count ?? 0,
        brands: b.count ?? 0,
        leads: l.count ?? 0,
      });
    })();
  }, []);

  const tiles = [
    { to: "/admin/machinery", label: "Machinery", icon: Truck, value: counts.machinery },
    { to: "/admin/cars", label: "Cars", icon: Car, value: counts.cars },
    { to: "/admin/spare-parts", label: "Spare Parts", icon: Wrench, value: counts.parts },
    { to: "/admin/brands", label: "Brands", icon: Tag, value: counts.brands },
    { to: "/admin/leads", label: "Verified Leads", icon: Users, value: counts.leads },
  ];

  const addOptions = [
    {
      to: "/admin/machinery?new=1",
      label: "Heavy Machinery",
      hint: "Category → Brand → Model details → Multi-angle gallery",
      icon: Truck,
    },
    {
      to: "/admin/cars?new=1",
      label: "Automotive / 4x4",
      hint: "Brand → Model details → Multi-angle gallery",
      icon: Car,
    },
    {
      to: "/admin/spare-parts?new=1",
      label: "Spare Parts",
      hint: "Component type → Brand compatibility → Part specs → Photos",
      icon: Wrench,
    },
  ];

  return (
    <div className="space-y-6">
      <header className="flex flex-wrap items-start justify-between gap-3">
        <div>
          <h1 className="text-2xl font-bold tracking-tight">Dashboard</h1>
          <p className="text-muted-foreground text-sm">
            Manage your inventory and brands from one place.
          </p>
        </div>

        <Dialog open={addOpen} onOpenChange={setAddOpen}>
          <DialogTrigger asChild>
            <Button className="w-full sm:w-auto">
              <Plus className="h-4 w-4" /> Add New Inventory
            </Button>
          </DialogTrigger>
          <DialogContent>
            <DialogHeader>
              <DialogTitle>What are you adding?</DialogTitle>
              <DialogDescription>
                Pick a vertical — the editor loads the matching specification fields and gallery
                uploader.
              </DialogDescription>
            </DialogHeader>
            <div className="grid gap-3">
              {addOptions.map((o) => (
                <Link
                  key={o.to}
                  to={o.to}
                  onClick={() => setAddOpen(false)}
                  className="flex items-center gap-3 rounded-md border p-4 hover:border-primary transition"
                >
                  <o.icon className="h-5 w-5 text-primary" />
                  <div className="flex-1 min-w-0">
                    <div className="font-medium text-sm">{o.label}</div>
                    <div className="text-xs text-muted-foreground">{o.hint}</div>
                  </div>
                  <ChevronRight className="h-4 w-4 text-muted-foreground" />
                </Link>
              ))}
            </div>
          </DialogContent>
        </Dialog>
      </header>

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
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