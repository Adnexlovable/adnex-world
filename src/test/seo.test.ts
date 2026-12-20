import { describe, expect, it } from "vitest";
import { BUSINESS_JSON_LD, localizeHref, localizePath, stripLocale } from "@/lib/site";
import { staticEntries } from "../../scripts/site-paths";

describe("local business schema and locales", () => {
  const business = BUSINESS_JSON_LD["@graph"][0] as unknown as {
    foundingDate: string;
    telephone: string;
    address: { streetAddress: string; addressLocality: string };
    geo: { latitude: number };
    areaServed: readonly { name: string }[];
  };

  it("publishes one LocalBusiness with the Ghala address and 2014 founding year", () => {
    expect(business.foundingDate).toBe("2014");
    expect(business.telephone).toBe("+96898675132");
    expect(business.address.streetAddress).toBe("Ghala Industrial Area");
    expect(business.address.addressLocality).toBe("Muscat");
    expect(business.geo.latitude).toBeCloseTo(23.57, 1);
    expect(business.areaServed.map((area) => area.name)).toEqual([
      "Muscat",
      "Oman",
      "GCC",
      "United Arab Emirates",
      "Saudi Arabia",
      "Qatar",
      "Kuwait",
      "Bahrain",
    ]);
    const graph = BUSINESS_JSON_LD["@graph"] as unknown as { "@type": string; name?: string; potentialAction?: unknown }[];
    expect(graph.some((node) => node["@type"] === "Person" && node.name === "Adnan Thottathil")).toBe(true);
    expect(graph.some((node) => node["@type"] === "WebSite" && node.potentialAction)).toBe(true);
    expect(JSON.stringify(BUSINESS_JSON_LD)).not.toMatch(/teespheres\.store|adnexsolutions\.com/);
  });

  it("builds English and Arabic URLs from the same path", () => {
    expect(stripLocale("/ar/inventory")).toBe("/inventory");
    expect(localizePath("/inventory", "ar")).toBe("/ar/inventory");
    expect(localizePath("/ar/inventory", "en")).toBe("/inventory");
    expect(localizeHref("/#contact", "ar")).toBe("/ar#contact");
    expect(localizePath("/investor", "ar")).toBe("/investor");
  });

  it("lists the pages that were missing from the old sitemap", () => {
    const paths = staticEntries().map((entry) => entry.path);
    expect(paths).toContain("/inventory");
    expect(paths).toContain("/invest/vision-2040");
    expect(paths).toContain("/machinery");
    expect(paths).toContain("/used-jcb");
    expect(paths).toContain("/jcb-oman");
    expect(paths).toContain("/machinery/excavator");
    expect(paths).toContain("/machinery/bulldozer");
    expect(paths).toContain("/machinery/forklift");
    expect(paths).toContain("/spare-parts");
    expect(paths).toContain("/cars");
    expect(paths).toContain("/faq");
    expect(paths).toContain("/machinery/backhoe-loader/jcb/2018-jcb-3dx-super-backhoe");
    expect(paths).not.toContain("/investor");
  });
});
