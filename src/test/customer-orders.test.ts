import { describe, expect, it } from "vitest";
import { formatDeliveryAddress, makeOrderCode, profileIsComplete } from "@/lib/customerOrders";
import { readFileSync } from "fs";

describe("customer ordering helpers", () => {
  it("requires identity and address before an order", () => {
    expect(profileIsComplete(null)).toBe(false);
    expect(
      profileIsComplete({
        full_name: "Sample Buyer",
        email: "buyer@example.com",
        phone_whatsapp: "+96890000000",
        address_line: "Way 4012",
        area_city: "Muscat",
        country: "Oman",
        id_type: "Civil ID",
        id_number: "12345678",
      }),
    ).toBe(true);
  });

  it("builds a delivery address and ADX order code", () => {
    expect(formatDeliveryAddress({ address_line: "Way 4012", area_city: "Muscat", country: "Oman" })).toBe(
      "Way 4012, Muscat, Oman",
    );
    expect(makeOrderCode("7f3a91c")).toBe("ADX-7F3A91C");
  });

  it("keeps the original ADNEX navbar and adds admin order routes", () => {
    expect(readFileSync("src/components/adnex/Header.tsx", "utf8")).toContain("tracking-[0.3em] text-gradient-fire");
    expect(readFileSync("src/App.tsx", "utf8")).toContain('path="orders"');
    expect(readFileSync("src/App.tsx", "utf8")).toContain('path="/account"');
    expect(readFileSync("supabase/migrations/20261220150000_customer_profiles_and_orders.sql", "utf8")).toContain(
      "customer_profiles",
    );
  });
});
