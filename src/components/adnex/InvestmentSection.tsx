import { useState } from "react";
import { MessageCircle } from "lucide-react";
import parallaxBg from "@/assets/parallax-investment.jpg";
import { waLink } from "@/lib/contact";

const TABS = [
  {
    id: "oman-market",
    label: "Oman Market",
    heading: "12+ Years of Oman Market Dominance",
    body: "Direct access to GCC buyers. We manage 100% local logistics.",
    points: [
      "Established buyer network across Oman, UAE and the wider GCC",
      "In-house customs clearance, trucking and yard handling",
      "Deep familiarity with Omani trade regulation and documentation",
    ],
  },
  {
    id: "consignment-model",
    label: "Consignment Model",
    heading: "Zero-Risk Inventory Placement",
    body: "Ship equipment to us, we handle customs and display in Muscat.",
    points: [
      "No upfront placement fees — units stay under your ownership",
      "Port clearance, inspection and yard display fully managed",
      "Professional listing, photography and buyer qualification",
    ],
  },
  {
    id: "secure-payouts",
    label: "Secure Payouts",
    heading: "Transparent Escrow & 30-60 Day PDC",
    body: "Guaranteed funds disbursed within a structured credit cycle.",
    points: [
      "Escrow-backed settlement on every closed transaction",
      "Post-dated cheque cycle of 30 to 60 days, contractually fixed",
      "Full statement access — sale price, costs and net payout",
    ],
  },
];

export const InvestmentSection = () => {
  const [activeId, setActiveId] = useState(TABS[0].id);
  const active = TABS.find((t) => t.id === activeId) ?? TABS[0];

  return (
    <section
      id="investment"
      className="relative py-24 px-6 parallax-vertical parallax-perspective overflow-hidden border-y border-primary/30"
      style={{ backgroundImage: `url(${parallaxBg})` }}
    >
      <div className="absolute inset-0 parallax-overlay-dark" />
      <div className="relative max-w-4xl mx-auto">
        <div className="text-center mb-12">
          <p className="font-display text-xs uppercase tracking-[0.4em] text-primary mb-4">
            Supply Partnerships
          </p>
          <h2 className="font-display text-4xl md:text-6xl uppercase tracking-wider">
            Investment & <span className="text-gradient-fire">Consignment</span>
          </h2>
        </div>

        <div className="bg-neutral-900/95 rounded-2xl border border-white/5 shadow-[0_30px_80px_-30px_hsl(10_60%_2%/0.9)] overflow-hidden">
          {/* Sticky tab bar */}
          <div className="sticky top-16 z-20 bg-neutral-900/95 backdrop-blur-md border-b border-white/10">
            <div className="flex">
              {TABS.map((tab) => {
                const isActive = tab.id === activeId;
                return (
                  <button
                    key={tab.id}
                    type="button"
                    onClick={() => setActiveId(tab.id)}
                    aria-pressed={isActive}
                    className={`flex-1 px-3 py-4 font-display text-[10px] sm:text-xs uppercase tracking-[0.18em] border-b-2 transition-all duration-300 ${
                      isActive
                        ? "text-primary border-primary bg-primary/5"
                        : "text-muted-foreground border-transparent hover:text-foreground"
                    }`}
                  >
                    {tab.label}
                  </button>
                );
              })}
            </div>
          </div>

          <div className="p-7 md:p-10">
            <div
              key={active.id}
              className="animate-in fade-in slide-in-from-bottom-2 duration-500"
            >
              <h3 className="font-display text-2xl md:text-3xl uppercase tracking-wider text-gradient-fire mb-4">
                {active.heading}
              </h3>
              <p className="text-base md:text-lg text-foreground/90 leading-relaxed mb-6">
                {active.body}
              </p>
              <ul className="space-y-3 border-t border-white/10 pt-6">
                {active.points.map((p) => (
                  <li key={p} className="flex gap-3 text-sm text-muted-foreground leading-relaxed">
                    <span className="text-primary font-display">▸</span>
                    {p}
                  </li>
                ))}
              </ul>
            </div>

            <a
              href={waLink(
                "Hello ADNEX, I would like to discuss supply / consignment terms.",
              )}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-10 w-full flex items-center justify-center gap-2 bg-gradient-fire text-primary-foreground py-4 rounded-lg font-display text-xs md:text-sm uppercase tracking-[0.2em] hover:shadow-fire transition-all"
            >
              <MessageCircle className="h-4 w-4" />
              Discuss Supply Terms on WhatsApp
            </a>
          </div>
        </div>
      </div>
    </section>
  );
};
