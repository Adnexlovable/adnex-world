export const CORPORATE = {
  brandName: "ADNEX Solution",
  legalName: "Adnan Trading Services L.L.C.",
  crNumber: "1634293",
  taxID: "2254719",
  mociipLicense: "L3953030",
  importCode: "28151",
  headquarters: "Ghala Industrial Area, Muscat, Sultanate of Oman",
  phone: "+968 9867 5132",
  businessPhone: "+968 7830 8991",
  email: "adnan@adnex.world",
  supportEmail: "contactadnex@gmail.com",
  mainUrl: "https://adnexsolution.com",
  onlineUrl: "https://adnexsolution.online",
  copyright:
    "© 2026 ADNEX Solution — A Division of Adnan Trading Services L.L.C. (CR: 1634293 | Muscat, Oman). All Rights Reserved.",
} as const;

export const ECOSYSTEM = [
  {
    name: "ADNEX Solution",
    description: "Main Hub",
    url: "https://adnexsolution.com",
  },
  {
    name: "ADNEX Solution Online",
    description: "Digital Services",
    url: "https://adnexsolution.online",
  },
  {
    name: "ADNEX AI Document Studio",
    description: "Documents & AI",
    url: "https://adnexsolutions.business",
  },
  {
    name: "ADNEX World",
    description: "Industrial & Machinery",
    url: "https://www.adnex.world",
  },
  {
    name: "ADNEX Grocery POS",
    description: "Retail Technology",
    url: "https://adnex.shop",
    secondaryUrl: "https://adnexpos.shop",
  },
  {
    name: "ADNEX Connect",
    description: "Business Network",
    url: "https://adnexconnect.com",
  },
  {
    name: "ADNEX Jewellery Signage",
    description: "Jewellery & Signage",
    url: "https://adnexjewelrysignage.live",
  },
  {
    name: "Gearhead RC Hub",
    description: "RC & Hobby",
    url: "https://www.gearheadrc.store",
  },
  {
    name: "FashionMart World",
    description: "Fashion Retail",
    url: "https://fashionmart.world",
  },
] as const;

export const ECOSYSTEM_URLS = ECOSYSTEM.flatMap((division) =>
  "secondaryUrl" in division
    ? [division.url, division.secondaryUrl]
    : [division.url],
);

export const ORGANIZATION_SCHEMA = {
  "@context": "https://schema.org",
  "@type": "Organization",
  "@id": `${CORPORATE.mainUrl}/#organization`,
  name: CORPORATE.brandName,
  legalName: CORPORATE.legalName,
  url: CORPORATE.mainUrl,
  taxID: CORPORATE.taxID,
  identifier: [
    { "@type": "PropertyValue", name: "Commercial Registration", value: CORPORATE.crNumber },
    { "@type": "PropertyValue", name: "MoCIIP License", value: CORPORATE.mociipLicense },
    { "@type": "PropertyValue", name: "Import Code", value: CORPORATE.importCode },
  ],
  address: {
    "@type": "PostalAddress",
    streetAddress: "Ghala Industrial Area",
    addressLocality: "Muscat",
    addressCountry: "OM",
  },
  contactPoint: {
    "@type": "ContactPoint",
    contactType: "customer support",
    telephone: CORPORATE.phone,
    email: CORPORATE.email,
  },
  sameAs: ECOSYSTEM_URLS,
} as const;
