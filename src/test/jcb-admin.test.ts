import { describe, expect, it } from "vitest";
import { isJcbProduct } from "@/lib/jcb";
import { classifyReferrer, deviceTypeFromUa, shouldTrackPath, seriesForDays, lastNDays } from "@/lib/siteVisits";
import { isPrivatePath } from "@/lib/site";
import { readFileSync } from "fs";

describe("original public visual design", () => {
  it("keeps the pre-PR9 fonts, theme colour and hero parallax files", () => {
    const html = readFileSync("index.html", "utf8");
    const css = readFileSync("src/index.css", "utf8");
    expect(html).toContain("Black+Ops+One");
    expect(html).toContain("Rajdhani");
    expect(html).toContain("#141110");
    expect(html).not.toContain("Plus+Jakarta+Sans");
    expect(css).toContain("Rajdhani");
    expect(css).toContain("Black Ops One");
    expect(css).toContain("--primary: 18 95% 58%");
  });

  it("keeps the original ADNEX navbar brand text", () => {
    const header = readFileSync("src/components/adnex/Header.tsx", "utf8");
    expect(header).toContain('className="font-display text-3xl tracking-[0.3em] text-gradient-fire"');
    expect(header).toContain("ADNEX");
    expect(header).not.toContain("adnex-logo");
  });
});

describe("JCB matching and free analytics helpers", () => {
  it("matches JCB and backhoe listings", () => {
    expect(isJcbProduct({ brand: "JCB", title: "3DX Super" })).toBe(true);
    expect(isJcbProduct({ brand: "CAT", title: "320D excavator" })).toBe(false);
    expect(isJcbProduct({ title: "Used JCB 4CX backhoe loader" })).toBe(true);
  });

  it("classifies traffic sources and devices without a paid SDK", () => {
    expect(classifyReferrer("")).toBe("Direct");
    expect(classifyReferrer("https://www.google.com/search?q=used+jcb")).toBe("Google");
    expect(classifyReferrer("https://wa.me/96898675132")).toBe("WhatsApp");
    expect(classifyReferrer("https://www.instagram.com/adnex")).toBe("Social");
    expect(deviceTypeFromUa("Mozilla/5.0 (iPhone; CPU iPhone OS 17_0 like Mac OS X)", 390)).toBe("mobile");
    expect(deviceTypeFromUa("Mozilla/5.0 (Windows NT 10.0; Win64; x64)", 1440)).toBe("desktop");
  });

  it("does not track admin, auth or preview routes", () => {
    expect(shouldTrackPath("/used-jcb")).toBe(true);
    expect(shouldTrackPath("/admin")).toBe(false);
    expect(shouldTrackPath("/auth")).toBe(false);
    expect(shouldTrackPath("/admin-preview")).toBe(false);
    expect(isPrivatePath("/admin-preview")).toBe(true);
    expect(isPrivatePath("/account")).toBe(true);
  });

  it("builds a 7-day visitors series from raw page views", () => {
    const days = lastNDays(7, new Date("2026-12-20T00:00:00.000Z"));
    const series = seriesForDays(
      [
        {
          id: "1",
          path: "/used-jcb",
          page_title: "Used JCB",
          referrer: null,
          device_type: "mobile",
          session_id: "aaaabbbb",
          visitor_name: null,
          user_id: null,
          created_at: "2026-12-20T10:00:00.000Z",
        },
      ],
      days,
    );
    expect(series).toHaveLength(7);
    expect(series.at(-1)?.views).toBe(1);
    expect(series.at(-1)?.visitors).toBe(1);
  });
});
