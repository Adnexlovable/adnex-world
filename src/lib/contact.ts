import { CORPORATE } from "@/lib/corporate";

export const CONTACT = {
  whatsapp: "96898675132",
  whatsappDisplay: CORPORATE.phone,
  phone: CORPORATE.phone,
  businessPhone: CORPORATE.businessPhone,
  email: CORPORATE.email,
  supportEmail: CORPORATE.supportEmail,
  address: CORPORATE.headquarters,
  mapEmbed:
    "https://www.google.com/maps?q=Ghala+Industrial+Area,Muscat,Oman&hl=en&z=13&output=embed",
};

/** Legally registered entity behind the ADNEX brands. */
export const COMPANY = {
  brandName: CORPORATE.brandName,
  legalName: CORPORATE.legalName,
  crNumber: CORPORATE.crNumber,
  taxID: CORPORATE.taxID,
  mociipLicense: CORPORATE.mociipLicense,
  importCode: CORPORATE.importCode,
  city: "Muscat, Sultanate of Oman",
  legalLine: `${CORPORATE.legalName} | CR No. ${CORPORATE.crNumber} | Muscat, Sultanate of Oman`,
};

export const SOCIALS = [
  { id: "instagram", label: "Instagram", url: "https://www.instagram.com/adnex_auto_equpment" },
  {
    id: "facebook",
    label: "Facebook",
    url: "https://www.facebook.com/share/1cWiqaZ1jR/?mibextid=wwXIfr",
  },
  { id: "opensooq", label: "OpenSooq", url: "https://opn.so/RRhKCp" },
  {
    id: "linkedin",
    label: "LinkedIn",
    url: "https://www.linkedin.com/in/adnan-t-48b016405",
  },
] as const;

export const SOCIAL_URLS = SOCIALS.map((s) => s.url);

export const waLink = (message?: string) =>
  `https://wa.me/${CONTACT.whatsapp}${
    message ? `?text=${encodeURIComponent(message)}` : ""
  }`;
