export const CONTACT = {
  whatsapp: "96898675132",
  whatsappDisplay: "+968 9867 5132",
  phone: "+968 9867 5132",
  email: "contactadnex@gmail.com",
  address: "Muscat, Sultanate of Oman",
  mapEmbed:
    "https://www.google.com/maps?q=Muscat,Oman&hl=en&z=11&output=embed",
};

export const waLink = (message?: string) =>
  `https://wa.me/${CONTACT.whatsapp}${
    message ? `?text=${encodeURIComponent(message)}` : ""
  }`;