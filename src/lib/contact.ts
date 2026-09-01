export const CONTACT = {
  whatsapp: "96898675132",
  whatsappDisplay: "+968 9867 5132",
  phone: "+968 9867 5132",
  email: "contactadnex@gmail.com",
  address: "Muscat, Sultanate of Oman",
  mapEmbed:
    "https://www.google.com/maps?q=Muscat,Oman&hl=en&z=11&output=embed",
};

/** Legally registered entity behind the ADNEX brand. */
export const COMPANY = {
  legalName: "Adnan Trading Services LLC",
  crNumber: "1634293",
  city: "Muscat, Sultanate of Oman",
  legalLine:
    "Adnan Trading Services LLC | CR No. 1634293 | Muscat, Sultanate of Oman",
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
