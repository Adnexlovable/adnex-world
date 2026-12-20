import { useEffect, useState } from "react";
import { supabase } from "@/integrations/supabase/client";
import { isMissingRelation } from "@/lib/missingTable";
import { logAdminActivity } from "@/lib/adminActivity";
import { ORDER_STATUSES, type CustomerOrder, type CustomerProfile, type OrderStatus } from "@/lib/customerOrders";
import { toast } from "sonner";

export default function AdminOrders({ preview = false }: { preview?: boolean }) {
  const [orders, setOrders] = useState<CustomerOrder[]>([]);
  const [profiles, setProfiles] = useState<Record<string, CustomerProfile>>({});
  const [missing, setMissing] = useState(false);

  const load = async () => {
    if (preview) {
      setOrders([
        {
          id: "o1",
          order_code: "ADX-7F3A91C",
          user_id: "u1",
          product_id: null,
          product_name: "Used JCB 3CX",
          category: "Backhoe Loader",
          quantity: 1,
          unit_price: 12500,
          currency: "OMR",
          status: "pending",
          delivery_address: "Way 4012, Ghala, Muscat, Oman",
          phone_whatsapp: "+96890000000",
          customer_notes: "Need inspection this week",
          admin_notes: null,
          created_at: new Date().toISOString(),
          updated_at: new Date().toISOString(),
        },
      ]);
      setProfiles({
        u1: {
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
      });
      return;
    }
    const [orderRes, profileRes] = await Promise.all([
      supabase.from("customer_orders").select("*").order("created_at", { ascending: false }),
      supabase.from("customer_profiles").select("*"),
    ]);
    if (orderRes.error && isMissingRelation(orderRes.error)) setMissing(true);
    setOrders((orderRes.data ?? []) as CustomerOrder[]);
    const map: Record<string, CustomerProfile> = {};
    for (const row of (profileRes.data ?? []) as CustomerProfile[]) map[row.user_id] = row;
    setProfiles(map);
  };

  useEffect(() => {
    void load();
  }, [preview]);

  const setStatus = async (order: CustomerOrder, status: OrderStatus) => {
    if (preview) return;
    const { error } = await supabase.from("customer_orders").update({ status }).eq("id", order.id);
    if (error) return toast.error(error.message);
    await logAdminActivity({
      action: "order_status",
      entity: "customer_orders",
      entityId: order.id,
      summary: `Updated ${order.order_code} to ${status}`,
    });
    void load();
  };

  return (
    <div className="space-y-6">
      <h1 className="text-3xl font-semibold">Orders</h1>
      {missing && (
        <div className="rounded-xl border border-[#f99532]/40 bg-[#13161b] p-4 text-sm">
          Apply `supabase/migrations/20261220150000_customer_profiles_and_orders.sql` to load live orders.
        </div>
      )}
      <div className="space-y-4">
        {orders.map((order) => {
          const profile = profiles[order.user_id];
          return (
            <article key={order.id} className="rounded-2xl border border-[#f99532]/20 bg-[#13161b] p-5">
              <div className="flex flex-wrap items-start justify-between gap-3">
                <div>
                  <p className="text-lg font-semibold text-[#f99532]">{order.order_code}</p>
                  <p className="text-sm">{order.product_name} · qty {order.quantity}</p>
                  <p className="text-sm text-[#f4efe6]/65">
                    {order.unit_price != null ? `${order.currency} ${order.unit_price}` : "Price on request"}
                  </p>
                </div>
                <select
                  value={order.status}
                  onChange={(e) => setStatus(order, e.target.value as OrderStatus)}
                  className="rounded-md border border-[#f99532]/30 bg-[#0e0d0c] px-3 py-2 text-sm"
                >
                  {ORDER_STATUSES.map((status) => (
                    <option key={status} value={status}>{status}</option>
                  ))}
                </select>
              </div>
              <dl className="mt-4 grid gap-2 text-sm sm:grid-cols-2">
                <div><dt className="text-[#f4efe6]/55">Customer name</dt><dd>{profile?.full_name || "—"}</dd></div>
                <div><dt className="text-[#f4efe6]/55">Phone / WhatsApp</dt><dd>{order.phone_whatsapp}</dd></div>
                <div><dt className="text-[#f4efe6]/55">Delivery Address</dt><dd>{order.delivery_address}</dd></div>
                <div><dt className="text-[#f4efe6]/55">Identity Data</dt><dd>{profile ? `${profile.id_type} · ${profile.id_number}` : "—"}</dd></div>
                <div><dt className="text-[#f4efe6]/55">Notes</dt><dd>{order.customer_notes || "—"}</dd></div>
                <div><dt className="text-[#f4efe6]/55">Timestamp</dt><dd>{new Date(order.created_at).toLocaleString()}</dd></div>
              </dl>
            </article>
          );
        })}
      </div>
    </div>
  );
}
