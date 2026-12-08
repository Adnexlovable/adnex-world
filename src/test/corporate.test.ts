import { describe, expect, it } from "vitest";
import { CORPORATE, ECOSYSTEM_URLS, ORGANIZATION_SCHEMA } from "@/lib/corporate";

describe("corporate organization identity", () => {
  it("uses the official parent brand, legal entity and registration details", () => {
    expect(ORGANIZATION_SCHEMA).toMatchObject({
      name: "ADNEX Solution",
      legalName: "Adnan Trading Services L.L.C.",
      url: "https://adnexsolution.com",
      taxID: "2254719",
    });
    expect(CORPORATE).toMatchObject({
      crNumber: "1634293",
      mociipLicense: "L3953030",
      importCode: "28151",
      headquarters: "Ghala Industrial Area, Muscat, Sultanate of Oman",
    });
  });

  it("includes every official division URL and excludes the forbidden domains", () => {
    expect(ECOSYSTEM_URLS).toEqual([
      "https://adnexsolution.com",
      "https://adnexsolution.online",
      "https://adnexsolutions.business",
      "https://www.adnex.world",
      "https://adnex.shop",
      "https://adnexpos.shop",
      "https://adnexconnect.com",
      "https://adnexjewelrysignage.live",
      "https://www.gearheadrc.store",
      "https://fashionmart.world",
    ]);
    expect(ORGANIZATION_SCHEMA.sameAs).toEqual(ECOSYSTEM_URLS);
    expect(ECOSYSTEM_URLS.join(" ")).not.toMatch(/teespheres\.store|adnexsolutions\.com/);
  });
});
