import { useEffect, useMemo, useState } from "react";
import { supabase } from "@/integrations/supabase/client";
import { isMissingRelation } from "@/lib/missingTable";
import type { CustomerOrder, CustomerProfile } from "@/lib/customerOrders";
import { Input } from "@/components/ui/input";

export default function AdminCustomers({ preview = false }: { preview?: boolean }) {
  const [profiles, setProfiles] = useState<CustomerProfile[]>([]);
  const [orders, setOrders] = useState<CustomerOrder[]>([]);
  const [q, setQ] = useState("");
  const [missing, setMissing] = useState(false);

  useEffect(() => {
    if (preview) {
      setProfiles([
        {
          user_id: "u1",
          full_name: "Sample Buyer",
          email: "buyer@example.com",
          phone_whatsapp: "+96890000000",
          address_line: "Way 4012",
          area_city: "Ghala, Muscat",
          country: "Oman",
          id_type: "Civil ID",
          id_number: "12345678",
          company_name: "Sample Contracting",
          last_login_at: new Date().toISOString(),
          created_at: new Date().toISOString(),
          updated_at: new Date().toISOString(),
        },
      ]);
      setOrders([{ user_id: "u1" } as CustomerOrder]);
      return;
    }
    (async () => {
      const [profileRes, orderRes] = await Promise.all([
        supabase.from("customer_profiles").select("*").order("last_login_at", { ascending: false }),
        supabase.from("customer_orders").select("user_id"),
      ]);
      if (profileRes.error && isMissingRelation(profileRes.error)) setMissing(true);
      setProfiles((profileRes.data ?? []) as CustomerProfile[]);
      setOrders((orderRes.data ?? []) as CustomerOrder[]);
    })();
  }, [preview]);

  const rows = useMemo(() => {
    const term = q.trim().toLowerCase();
    if (!term) return profiles;
    return profiles.filter((profile) =>
      [profile.full_name, profile.email, profile.phone_whatsapp, profile.area_city, profile.id_number, profile.company_name]
        .filter(Boolean)
        .join(" ")
        .toLowerCase()
        .includes(term),
    );
  }, [profiles, q]);

  return (
    <div className="space-y-6">
      <h1 className="text-3xl font-semibold">Customers</h1>
      {missing && (
        <div className="rounded-xl border border-[#f99532]/40 bg-[#13161b] p-4 text-sm">
          Apply `supabase/migrations/20261220150000_customer_profiles_and_orders.sql` to load customer identity and address data.
        </div>
      )}
      <Input value={q} onChange={(e) => setQ(e.target.value)} placeholder="Search customers" className="border-[#f99532]/20 bg-[#13161b]" />
      <div className="space-y-4">
        {rows.map((profile) => (
          <article key={profile.user_id} className="rounded-2xl border border-[#f99532]/20 bg-[#13161b] p-5">
            <p className="text-lg font-semibold">{profile.full_name}</p>
            <dl className="mt-3 grid gap-2 text-sm sm:grid-cols-2">
              <div><dt className="text-[#f4efe6]/55">Email</dt><dd>{profile.email}</dd></div>
              <div><dt className="text-[#f4efe6]/55">Phone / WhatsApp</dt><dd>{profile.phone_whatsapp}</dd></div>
              <div><dt className="text-[#f4efe6]/55">Full Address</dt><dd>{profile.address_line}, {profile.area_city}, {profile.country}</dd></div>
              <div><dt className="text-[#f4efe6]/55">Identity Data</dt><dd>{profile.id_type} · {profile.id_number}</dd></div>
              <div><dt className="text-[#f4efe6]/55">Company</dt><dd>{profile.company_name || "—"}</dd></div>
              <div><dt className="text-[#f4efe6]/55">Last Login</dt><dd>{profile.last_login_at ? new Date(profile.last_login_at).toLocaleString() : "—"}</dd></div>
              <div><dt className="text-[#f4efe6]/55">Total Orders</dt><dd>{orders.filter((order) => order.user_id === profile.user_id).length}</dd></div>
            </dl>
          </article>
        ))}
      </div>
    </div>
  );
}
