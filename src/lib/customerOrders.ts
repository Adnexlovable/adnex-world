import { supabase } from "@/integrations/supabase/client";
import { isMissingRelation } from "@/lib/missingTable";

export const ID_TYPES = ["Civil ID", "Passport", "CR / Company ID"] as const;
export type IdType = (typeof ID_TYPES)[number];

export const ORDER_STATUSES = ["pending", "confirmed", "processing", "completed", "cancelled"] as const;
export type OrderStatus = (typeof ORDER_STATUSES)[number];

export interface CustomerProfile {
  user_id: string;
  full_name: string;
  email: string;
  phone_whatsapp: string;
  address_line: string;
  area_city: string;
  country: string;
  id_type: string;
  id_number: string;
  company_name: string | null;
  last_login_at: string | null;
  created_at: string;
  updated_at: string;
}

export interface CustomerOrder {
  id: string;
  order_code: string;
  user_id: string;
  product_id: string | null;
  product_name: string;
  category: string | null;
  quantity: number;
  unit_price: number | null;
  currency: string;
  status: OrderStatus;
  delivery_address: string;
  phone_whatsapp: string;
  customer_notes: string | null;
  admin_notes: string | null;
  created_at: string;
  updated_at: string;
}

export interface CustomerProfileInput {
  full_name: string;
  email: string;
  phone_whatsapp: string;
  address_line: string;
  area_city: string;
  country: string;
  id_type: string;
  id_number: string;
  company_name?: string;
}

export function profileIsComplete(profile: Partial<CustomerProfile> | null | undefined): boolean {
  if (!profile) return false;
  return Boolean(
    profile.full_name?.trim() &&
      profile.email?.trim() &&
      profile.phone_whatsapp?.trim() &&
      profile.address_line?.trim() &&
      profile.area_city?.trim() &&
      profile.country?.trim() &&
      profile.id_type?.trim() &&
      profile.id_number?.trim(),
  );
}

export function formatDeliveryAddress(profile: Pick<CustomerProfile, "address_line" | "area_city" | "country">): string {
  return [profile.address_line, profile.area_city, profile.country].filter(Boolean).join(", ");
}

export function makeOrderCode(seed = Math.random().toString(36).slice(2)): string {
  const clean = seed.replace(/[^a-z0-9]/gi, "").toUpperCase().padEnd(7, "X").slice(0, 7);
  return `ADX-${clean}`;
}

export async function fetchOwnProfile(userId: string) {
  const { data, error } = await supabase.from("customer_profiles").select("*").eq("user_id", userId).maybeSingle();
  return { profile: (data as CustomerProfile | null) ?? null, missing: isMissingRelation(error), error: error?.message ?? null };
}

export async function upsertOwnProfile(userId: string, input: CustomerProfileInput) {
  const payload = {
    user_id: userId,
    full_name: input.full_name.trim(),
    email: input.email.trim(),
    phone_whatsapp: input.phone_whatsapp.trim(),
    address_line: input.address_line.trim(),
    area_city: input.area_city.trim(),
    country: input.country.trim() || "Oman",
    id_type: input.id_type,
    id_number: input.id_number.trim(),
    company_name: input.company_name?.trim() || null,
    last_login_at: new Date().toISOString(),
  };
  const { data, error } = await supabase.from("customer_profiles").upsert(payload, { onConflict: "user_id" }).select("*").single();
  return { profile: (data as CustomerProfile | null) ?? null, missing: isMissingRelation(error), error: error?.message ?? null };
}

export async function touchLastLogin(userId: string) {
  await supabase.from("customer_profiles").update({ last_login_at: new Date().toISOString() }).eq("user_id", userId);
}
