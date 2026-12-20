import { useEffect, useState } from "react";
import { Link, useNavigate, useSearchParams } from "react-router-dom";
import { supabase } from "@/integrations/supabase/client";
import { useAuth } from "@/hooks/useAuth";
import { Seo } from "@/components/Seo";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { toast } from "sonner";
import {
  fetchOwnProfile,
  formatDeliveryAddress,
  ID_TYPES,
  profileIsComplete,
  touchLastLogin,
  upsertOwnProfile,
  type CustomerProfileInput,
} from "@/lib/customerOrders";
import { logAdminActivity } from "@/lib/adminActivity";

const emptyProfile: CustomerProfileInput = {
  full_name: "",
  email: "",
  phone_whatsapp: "",
  address_line: "",
  area_city: "",
  country: "Oman",
  id_type: "Civil ID",
  id_number: "",
  company_name: "",
};

export default function Account() {
  const { user, loading } = useAuth();
  const nav = useNavigate();
  const [params] = useSearchParams();
  const next = params.get("next") || "/inventory";
  const product = params.get("product") || "";
  const category = params.get("category") || "";
  const [mode, setMode] = useState<"signin" | "signup">("signin");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [profile, setProfile] = useState<CustomerProfileInput>(emptyProfile);
  const [orderCode, setOrderCode] = useState<string | null>(null);
  const [busy, setBusy] = useState(false);

  useEffect(() => {
    if (!user) return;
    setProfile((current) => ({ ...current, email: user.email || current.email }));
    void touchLastLogin(user.id);
    fetchOwnProfile(user.id).then(({ profile: saved }) => {
      if (saved) {
        setProfile({
          full_name: saved.full_name,
          email: saved.email,
          phone_whatsapp: saved.phone_whatsapp,
          address_line: saved.address_line,
          area_city: saved.area_city,
          country: saved.country,
          id_type: saved.id_type,
          id_number: saved.id_number,
          company_name: saved.company_name || "",
        });
      }
    });
  }, [user]);

  const authSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setBusy(true);
    try {
      if (mode === "signup") {
        const { error } = await supabase.auth.signUp({ email: email.trim(), password });
        if (error) throw error;
        toast.success("Account created. Sign in to complete your customer profile.");
        setMode("signin");
      } else {
        const { error } = await supabase.auth.signInWithPassword({ email: email.trim(), password });
        if (error) throw error;
      }
    } catch (err: any) {
      toast.error(err.message ?? "Could not sign in");
    } finally {
      setBusy(false);
    }
  };

  const saveAndOrder = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!user) return;
    if (!profileIsComplete(profile)) return toast.error("Complete name, phone, address and identity details");
    setBusy(true);
    const saved = await upsertOwnProfile(user.id, profile);
    if (saved.error) {
      setBusy(false);
      return toast.error(saved.missing ? "Customer tables are not applied yet." : saved.error);
    }
    await logAdminActivity({
      action: "customer_update",
      entity: "customer_profiles",
      entityId: user.id,
      summary: `Customer profile saved for ${profile.full_name}`,
    });
    if (!product) {
      setBusy(false);
      toast.success("Profile saved");
      nav(next);
      return;
    }
    const { data, error } = await supabase
      .from("customer_orders")
      .insert({
        user_id: user.id,
        product_name: product,
        category: category || null,
        quantity: 1,
        delivery_address: formatDeliveryAddress(profile),
        phone_whatsapp: profile.phone_whatsapp,
      })
      .select("order_code")
      .single();
    setBusy(false);
    if (error) return toast.error(error.message);
    await logAdminActivity({
      action: "order_create",
      entity: "customer_orders",
      entityId: data.order_code,
      summary: `Customer placed order ${data.order_code} for ${product}`,
    });
    setOrderCode(data.order_code);
  };

  return (
    <div className="mx-auto min-h-screen max-w-lg px-5 py-16 text-foreground">
      <Seo title="Customer Account | ADNEX" description="Sign in to place an ADNEX order." path="/account" noindex />
      <Link to="/" className="font-display text-3xl tracking-[0.3em] text-gradient-fire">ADNEX</Link>
      <h1 className="mt-8 font-display text-3xl">Customer account</h1>
      <p className="mt-2 text-sm text-muted-foreground">Sign in to place an order. This never grants Super Admin access.</p>

      {orderCode ? (
        <div className="mt-8 rounded-xl border border-border bg-card p-5">
          <p className="font-display text-xl">Order received</p>
          <p className="mt-2">Your order code is <span className="text-primary">{orderCode}</span>.</p>
        </div>
      ) : !user && !loading ? (
        <form onSubmit={authSubmit} className="mt-8 space-y-4 rounded-xl border border-border bg-card p-5">
          <div className="space-y-2"><Label>Email</Label><Input type="email" value={email} onChange={(e) => setEmail(e.target.value)} required /></div>
          <div className="space-y-2"><Label>Password</Label><Input type="password" value={password} onChange={(e) => setPassword(e.target.value)} required minLength={6} /></div>
          <Button type="submit" disabled={busy} className="w-full bg-gradient-fire text-primary-foreground">{mode === "signin" ? "Sign in" : "Create customer account"}</Button>
          <button type="button" className="w-full text-xs text-muted-foreground" onClick={() => setMode(mode === "signin" ? "signup" : "signin")}>
            {mode === "signin" ? "Need an account? Register" : "Already registered? Sign in"}
          </button>
        </form>
      ) : user ? (
        <form onSubmit={saveAndOrder} className="mt-8 space-y-3 rounded-xl border border-border bg-card p-5">
          {(
            [
              ["full_name", "Full name"],
              ["phone_whatsapp", "Phone / WhatsApp"],
              ["address_line", "Street address"],
              ["area_city", "Area / City"],
              ["country", "Country"],
              ["id_number", "ID number"],
              ["company_name", "Company name (optional)"],
            ] as const
          ).map(([key, label]) => (
            <div key={key} className="space-y-1">
              <Label>{label}</Label>
              <Input value={profile[key] ?? ""} onChange={(e) => setProfile((current) => ({ ...current, [key]: e.target.value }))} required={key !== "company_name"} />
            </div>
          ))}
          <div className="space-y-1">
            <Label>ID type</Label>
            <select className="h-10 w-full rounded-md border bg-background px-3 text-sm" value={profile.id_type} onChange={(e) => setProfile((current) => ({ ...current, id_type: e.target.value }))}>
              {ID_TYPES.map((type) => <option key={type}>{type}</option>)}
            </select>
          </div>
          <Button type="submit" disabled={busy} className="w-full bg-gradient-fire text-primary-foreground">
            {product ? "Place order" : "Save profile"}
          </Button>
        </form>
      ) : null}
    </div>
  );
}
