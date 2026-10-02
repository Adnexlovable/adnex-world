import { useState } from "react";
import { Handshake, Landmark, ShieldCheck } from "lucide-react";
import parallaxBg from "@/assets/parallax-investment.jpg";
import { PartnershipDialog } from "./PartnershipDialog";
import { useLanguage } from "@/contexts/LanguageContext";

interface Pillar {
  heading: string;
  body: string;
}

interface Block {
  label?: string;
  intro?: string;
  pillars: Pillar[];
}

interface Tab {
  id: string;
  label: string;
  shortLabel: string;
  vertical: string;
  Icon: typeof Handshake;
  title: string;
  overview: string;
  blocks: Block[];
}

const TABS: Tab[] = [
  {
    id: "suppliers",
    label: "Machinery Suppliers (Consignment)",
    shortLabel: "Suppliers",
    vertical: "Machinery Consignment",
    Icon: Handshake,
    title: "Direct Oman Market Distribution & Zero-Overhead Consignment",
    overview:
      "An institutional conduit for Indian and international heavy machinery dealers to liquidate inventory across Oman’s industrial sector without local operational liabilities.",
    blocks: [
      {
        pillars: [
          {
            heading: "Port & Customs Handling",
            body: "100% managed in-house customs clearance at Sohar Port and Muscat, Bayan documentation, and port-to-yard haulage.",
          },
          {
            heading: "Commercial Yard & Native Sales",
            body: "Prime display yard in Muscat with native Arabic sales negotiators conducting field demonstrations for Tier-1 Omani EPC contractors.",
          },
          {
            heading: "Title & Payment Guarantee",
            body: "Equipment title remains with the supplier until final liquidation. Payouts contractually secured via legally enforceable Post-Dated Cheques (PDC) under Omani Trade Law within 30 to 60-day cycles.",
          },
        ],
      },
    ],
  },
  {
    id: "investors",
    label: "Capital Investors (Machinery & 4x4 Fleet)",
    shortLabel: "Investors",
    vertical: "Vision 2040 Leasing",
    Icon: Landmark,
    title: "Asset-Backed Vision 2040 Machinery Leasing & High-Margin 4x4 Vehicle Monetization",
    overview:
      "Engineered for private investors, angels, and corporate executives on LinkedIn seeking secured, high-yield capital deployment in the GCC with clear macroeconomic tailwinds.",
    blocks: [
      {
        label: "Primary Engine — Oman Vision 2040 Heavy Machinery Leasing",
        pillars: [
          {
            heading: "Macro Driver",
            body: "Multi-billion dollar mandates across Duqm Special Economic Zone, Green Hydrogen initiatives, national infrastructure, and mining have created unprecedented contractor demand for equipment leasing over buying.",
          },
          {
            heading: "Turnkey Deployment",
            body: "Investor capital funds verified, high-demand equipment (JCB 3DX, Telehandlers, Excavators, Mobile Cranes); ADNEX places them on long-term corporate leases with Tier-1 contractors.",
          },
          {
            heading: "Safety & Yield",
            body: "100% asset-backed title, 24/7 active GPS telematics, PDO/ROP compliance, and predictable monthly passive income distributions.",
          },
        ],
      },
      {
        label: "Secondary High-Margin Engine — US Auction 4x4 & Off-Road Sourcing",
        pillars: [
          {
            heading: "The Model",
            body: "Leveraging over a decade of deep automotive expertise to source premium US-spec 4x4s, pickups, and luxury SUVs directly from premier dealer auctions (Copart, Manheim, IAAI).",
          },
          {
            heading: "Turnkey Import & Refurbishment",
            body: "ADNEX manages ocean freight, customs clearance, certified GCC conversion/refurbishment, and ROP testing.",
          },
          {
            heading: "Fast Liquidation",
            body: "Immediate retail and fleet monetization across verified OpenSooq enterprise networks and corporate buyer databases for rapid capital rotation and superior profit margins.",
          },
        ],
      },
    ],
  },
  {
    id: "why-adnex",
    label: "Why ADNEX & Trade Mastery",
    shortLabel: "Why ADNEX",
    vertical: "US 4x4 Auction Sourcing",
    Icon: ShieldCheck,
    title: "12+ Years Ground Dominance, Native Trade Fluency & Dual-Sector Mastery",
    overview:
      "Why capital and inventory partners choose ADNEX as their sole operating bridgehead in the Sultanate.",
    blocks: [
      {
        pillars: [
          {
            heading: "Native Ground Reality",
            body: "Over a decade of verified trading across Oman, native Arabic commercial negotiations, and institutional contractor relationships.",
          },
          {
            heading: "Total Operational Sweat Equity",
            body: "We handle logistics, regulatory compliance, client acquisition, and mechanical inspections — the investor provides capital; we execute all ground operations.",
          },
          {
            heading: "End-to-End Transparency",
            body: "Audited sales reporting, bank-to-bank settlements in OMR, AED, or USD, and legally binding partnership agreements under OCCI guidelines.",
          },
        ],
      },
    ],
  },
];

export const InvestmentSection = () => {
  const { t } = useLanguage();
  const [activeId, setActiveId] = useState(TABS[0].id);
  const [applyFor, setApplyFor] = useState<string | null>(null);
  const [deckFor, setDeckFor] = useState<string | null>(null);

  const active = TABS.find((tab) => tab.id === activeId) ?? TABS[0];

  return (
    <section
      id="investment"
      className="relative py-24 px-4 sm:px-6 parallax-vertical parallax-perspective overflow-hidden border-y border-primary/30"
      style={{ backgroundImage: `url(${parallaxBg})` }}
    >
      <div className="absolute inset-0 parallax-overlay-dark" />
      <div className="relative w-full max-w-5xl mx-auto">
        <div className="text-center mb-12">
          <p className="font-display text-xs uppercase tracking-[0.4em] text-primary mb-4">
            {t("invest.tag")}
          </p>
          <h2 className="font-display text-4xl md:text-6xl uppercase tracking-wider">
            Institutional{" "}
            <span className="text-gradient-fire">Investment &amp; Consignment</span>
          </h2>
          <p className="mt-5 text-sm md:text-base text-muted-foreground max-w-2xl mx-auto leading-relaxed">
            A three-pillar B2B ecosystem for machinery suppliers, private capital investors and
            partners seeking a proven operating bridgehead in the Sultanate of Oman.
          </p>
        </div>

        <div className="rounded-2xl border border-neutral-800 bg-neutral-950/95 shadow-[0_30px_80px_-30px_hsl(10_60%_2%/0.9)] overflow-hidden">
          <div className="sticky top-20 z-20 bg-neutral-950/95 backdrop-blur-md border-b border-neutral-800 pb-3 pt-2 flex items-center justify-between gap-2 overflow-x-auto no-scrollbar px-2">
            {TABS.map((tab) => {
              const isActive = tab.id === activeId;
              return (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => setActiveId(tab.id)}
                  aria-pressed={isActive}
                  className={`flex-1 whitespace-nowrap px-2 sm:px-3 py-3 font-display text-[10px] sm:text-xs uppercase tracking-[0.08em] sm:tracking-[0.16em] transition-all duration-300 ${
                    isActive
                      ? "border-b-2 border-orange-500 text-orange-400 shadow-[0_4px_15px_rgba(249,115,22,0.4)]"
                      : "border-b-2 border-transparent text-muted-foreground hover:text-foreground"
                  }`}
                >
                  {tab.shortLabel}
                  <span className="hidden sm:inline">{` — ${tab.label.replace(/^[^(]*\(?/, "").replace(")", "")}`}</span>
                </button>
              );
            })}
          </div>

          <div className="p-6 md:p-10">
            <div key={active.id} className="animate-in fade-in slide-in-from-bottom-2 duration-500">
              <active.Icon className="h-8 w-8 text-orange-500 mb-5" />
              <h3 className="font-display text-2xl md:text-3xl uppercase tracking-wide text-gradient-fire mb-4">
                {active.title}
              </h3>
              <p className="text-base md:text-lg text-foreground/90 leading-relaxed">
                {active.overview}
              </p>

              {active.blocks.map((block, bi) => (
                <div key={bi} className="mt-8">
                  {block.label && (
                    <p className="font-display text-[11px] uppercase tracking-[0.28em] text-orange-400 mb-4">
                      {block.label}
                    </p>
                  )}
                  <div className="grid gap-4 md:grid-cols-3">
                    {block.pillars.map((p) => (
                      <div
                        key={p.heading}
                        className="rounded-xl border border-neutral-800 bg-neutral-900/60 p-5 hover:border-orange-500/50 transition-colors"
                      >
                        <h4 className="font-display text-sm uppercase tracking-wider text-foreground mb-2">
                          {p.heading}
                        </h4>
                        <p className="text-sm text-muted-foreground leading-relaxed">{p.body}</p>
                      </div>
                    ))}
                  </div>
                </div>
              ))}
            </div>

            <div className="mt-10 grid gap-3 sm:grid-cols-2">
              <button
                type="button"
                onClick={() => setApplyFor(active.vertical)}
                className="flex items-center justify-center gap-2 bg-gradient-fire text-primary-foreground py-4 rounded-lg font-display text-xs md:text-sm uppercase tracking-[0.2em] hover:shadow-fire transition-all"
              >
                Apply for Partnership
              </button>
              <button
                type="button"
                onClick={() => setDeckFor(active.vertical)}
                className="flex items-center justify-center gap-2 border border-orange-500/50 text-orange-400 py-4 rounded-lg font-display text-xs md:text-sm uppercase tracking-[0.2em] hover:bg-orange-500/10 transition-all"
              >
                Download Investment Deck
              </button>
            </div>
            <p className="mt-3 text-center text-[11px] text-muted-foreground">
              Applications are reviewed by the ADNEX partnerships desk in Muscat, typically within
              one business day.
            </p>
          </div>
        </div>
      </div>

      <PartnershipDialog
        vertical={applyFor ?? TABS[0].vertical}
        open={!!applyFor}
        onOpenChange={(o) => !o && setApplyFor(null)}
      />
      <PartnershipDialog
        mode="deck"
        vertical={deckFor ?? TABS[0].vertical}
        open={!!deckFor}
        onOpenChange={(o) => !o && setDeckFor(null)}
      />
    </section>
  );
};
