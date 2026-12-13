import { describe, expect, it } from "vitest";
import { CORPORATE, ECOSYSTEM_URLS, ORGANIZATION_SCHEMA } from "@/lib/corporate";

describe("corporate organization identity", () => {
  it("uses the legal entity, Muscat address and www origin", () => {
    expect(ORGANIZATION_SCHEMA).toMatchObject({
      legalName: "Adnan Trading Services L.L.C.",
      url: "https://www.adnex.world",
      taxID: "2254719",
    });
    expect(CORPORATE).toMatchObject({
      crNumber: "1634293",
      mociipLicense: "L3953030",
      importCode: "28151",
      headquarters: "Ghala Industrial Area, Muscat, Sultanate of Oman",
      mainUrl: "https://www.adnex.world",
    });
  });

  it("drops the deleted division sites", () => {
    expect(ECOSYSTEM_URLS).toEqual([
      "https://adnexsolution.com",
      "https://adnexsolutions.business",
      "https://www.adnex.world",
      "https://adnex.shop",
      "https://adnexconnect.com",
      "https://adnexjewelrysignage.live",
      "https://www.gearheadrc.store",
      "https://fashionmart.world",
    ]);
    expect(ORGANIZATION_SCHEMA.sameAs).toEqual(ECOSYSTEM_URLS);
    expect(ECOSYSTEM_URLS.join(" ")).not.toMatch(/adnexpos\.shop|adnexsolution\.online|teespheres\.store/);
  });
});
