import { supabase } from "@/integrations/supabase/client";
import { z } from "zod";

export const leadSchema = z.object({
  name: z.string().trim().min(2, "Please enter your full name").max(120),
  email: z.string().trim().email("Enter a valid email").max(255),
  phone: z.string().trim().min(6, "Enter a valid phone number").max(40),
  company: z.string().trim().max(160).optional().or(z.literal("")),
});

export type LeadInput = z.infer<typeof leadSchema>;

const STORAGE_KEY = "adnex.lead.profile";

/** Previously registered visitor details, used to prefill the enquiry form. */
export const getStoredLead = (): LeadInput | null => {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return null;
    return leadSchema.parse(JSON.parse(raw));
  } catch {
    return null;
  }
};

export const storeLead = (lead: LeadInput) => {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(lead));
  } catch {
    /* ignore */
  }
};

/** Persist a verified lead in the CRM before handing over to WhatsApp. */
export const submitLead = async (lead: LeadInput, subject: string) => {
  const { error } = await supabase.from("leads").insert({
    name: lead.name.trim(),
    email: lead.email.trim(),
    phone: lead.phone.trim(),
    company: lead.company?.trim() || null,
    subject: subject.slice(0, 300),
    source_path: window.location.pathname.slice(0, 300),
  });
  if (error) throw error;
  storeLead(lead);
};
