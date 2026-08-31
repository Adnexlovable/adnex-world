import { supabase } from "@/integrations/supabase/client";
import { z } from "zod";

export const VERTICALS = [
  "Machinery Consignment",
  "Vision 2040 Leasing",
  "US 4x4 Auction Sourcing",
  "Why ADNEX & Trade Mastery",
] as const;

export type Vertical = (typeof VERTICALS)[number];

export const COUNTRIES = ["Oman", "UAE", "India", "Saudi Arabia", "USA", "Other"] as const;

export const partnerSchema = z.object({
  full_name: z.string().trim().min(2, "Enter your full name").max(120),
  corporate_title: z.string().trim().max(120).optional().or(z.literal("")),
  company: z.string().trim().min(2, "Enter your company or investment entity").max(160),
  country: z.string().trim().min(2, "Select your base country").max(60),
  email: z.string().trim().email("Enter a valid corporate email").max(255),
  whatsapp: z.string().trim().min(6, "Enter a valid WhatsApp number").max(40),
  linkedin_url: z
    .string()
    .trim()
    .max(300)
    .refine((v) => !v || /^https?:\/\/(www\.)?linkedin\.com\//i.test(v), {
      message: "Enter a full linkedin.com profile URL",
    })
    .optional()
    .or(z.literal("")),
  vertical: z.string().trim().min(2).max(60),
  message: z.string().trim().max(1000).optional().or(z.literal("")),
});

export type PartnerInput = z.infer<typeof partnerSchema>;

export const submitPartnerApplication = async (input: PartnerInput) => {
  const { error } = await supabase.from("partner_leads").insert({
    full_name: input.full_name.trim(),
    corporate_title: input.corporate_title?.trim() || null,
    company: input.company.trim(),
    country: input.country,
    email: input.email.trim(),
    whatsapp: input.whatsapp.trim(),
    linkedin_url: input.linkedin_url?.trim() || null,
    vertical: input.vertical,
    message: input.message?.trim() || null,
    source_path: window.location.pathname.slice(0, 300),
  });
  if (error) throw error;
};

/** Professional WhatsApp introduction pre-filled after the application is stored. */
export const partnerWhatsAppMessage = (input: PartnerInput) =>
  [
    `Hello ADNEX, this is ${input.full_name}${
      input.corporate_title ? `, ${input.corporate_title}` : ""
    } at ${input.company} (${input.country}).`,
    `I have submitted a partnership application for: ${input.vertical}.`,
    input.linkedin_url ? `LinkedIn: ${input.linkedin_url}` : "",
    "I would like to discuss terms, expected returns and next steps.",
  ]
    .filter(Boolean)
    .join("\n\n");
