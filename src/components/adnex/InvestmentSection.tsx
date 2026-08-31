import { useState } from "react";
import { Link } from "react-router-dom";
import { ChevronDown, Download, Handshake, Landmark, ShieldCheck } from "lucide-react";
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
  vertical: string;
  Icon: typeof Handshake;
  title: string;
  overview: string;
  blocks: Block[];
}

export const TABS: Tab[] = [
  {
    id: "suppliers",
    label: "Machinery Suppliers (Consignment Gateway)",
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
    vertical: "Why ADNEX & Trade Mastery",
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

export const getInvestmentTab = (id?: string) => TABS.find((tab) => tab.id === id);

/** Deep operational content for one pillar — shared by the home accordion and the pillar routes. */
export const InvestmentPillarBody = ({ tab }: { tab: Tab }) => (
  <div className="space-y-8">
    <p className="text-base md:text-lg text-foreground/90 leading-relaxed">{tab.overview}</p>
    {tab.blocks.map((block, bi) => (
      <div key={bi}>
        {block.label && (
          <p className="font-display text-[11px] uppercase tracking-[0.28em] text-primary mb-4">
            {block.label}
          </p>
        )}
        <div className="grid gap-4 md:grid-cols-3">
          {block.pillars.map((p) => (
            <div
              key={p.heading}
              className="rounded-xl border border-border/60 bg-card/60 p-5 hover:border-primary/50 transition-colors"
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
);

export const InvestmentSection = () => {
  const { t } = useLanguage();
  const [openId, setOpenId] = useState<string | null>(TABS[0].id);
  const [applyFor, setApplyFor] = useState<string | null>(null);
  const [deckFor, setDeckFor] = useState<string | null>(null);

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
          <h2 className="font-display text-3xl sm:text-4xl md:text-6xl uppercase tracking-wider break-words">
            Institutional{" "}
            <span className="text-gradient-fire">Investment &amp; Consignment</span>
          </h2>
          <p className="mt-5 text-sm md:text-base text-muted-foreground max-w-2xl mx-auto leading-relaxed">
            A three-pillar B2B ecosystem for machinery suppliers, private capital investors and
            partners seeking a proven operating bridgehead in the Sultanate of Oman.
          </p>
        </div>

        <div className="space-y-4">
          {TABS.map((tab) => {
            const isOpen = tab.id === openId;
            return (
              <div
                key={tab.id}
                className={`w-full overflow-hidden rounded-xl border bg-neutral-950/95 transition-colors ${
                  isOpen ? "border-primary/60" : "border-border/60 hover:border-primary/40"
                }`}
              >
                <button
                  type="button"
                  onClick={() => setOpenId(isOpen ? null : tab.id)}
                  aria-expanded={isOpen}
                  className="w-full flex items-center gap-4 text-start px-5 py-5 sm:px-6"
                >
                  <tab.Icon
                    className={`h-6 w-6 shrink-0 ${isOpen ? "text-primary" : "text-muted-foreground"}`}
                  />
                  <span className="flex-1 min-w-0">
                    <span className="block font-display text-sm sm:text-base uppercase tracking-[0.12em] text-foreground break-words">
                      {tab.label}
                    </span>
                    <span className="mt-1 block text-xs text-muted-foreground break-words">
                      {tab.title}
                    </span>
                  </span>
                  <ChevronDown
                    className={`h-5 w-5 shrink-0 text-primary transition-transform duration-300 ${
                      isOpen ? "rotate-180" : ""
                    }`}
                  />
                </button>

                {isOpen && (
                  <div className="px-5 pb-6 sm:px-6 animate-in fade-in slide-in-from-top-2 duration-300">
                    <InvestmentPillarBody tab={tab} />

                    <div className="mt-8 grid gap-3 sm:grid-cols-2">
                      <button
                        type="button"
                        onClick={() => setApplyFor(tab.vertical)}
                        className="w-full flex items-center justify-center gap-2 bg-gradient-fire text-primary-foreground py-4 rounded-lg font-display text-xs uppercase tracking-[0.2em] hover:shadow-fire transition-all"
                      >
                        Apply for Partnership
                      </button>
                      <button
                        type="button"
                        onClick={() => setDeckFor(tab.vertical)}
                        className="w-full flex items-center justify-center gap-2 border border-primary/60 text-foreground py-4 rounded-lg font-display text-xs uppercase tracking-[0.2em] hover:bg-primary/10 transition-all"
                      >
                        <Download className="h-4 w-4" /> Download Investment Deck
                      </button>
                    </div>
                    <Link
                      to={`/investment/${tab.id}`}
                      className="mt-4 inline-flex items-center gap-2 text-[11px] font-display uppercase tracking-[0.2em] text-primary hover:underline"
                    >
                      Read the full {tab.label.split("(")[0].trim()} brief
                    </Link>
                  </div>
                )}
              </div>
            );
          })}
        </div>

        <p className="mt-6 text-center text-[11px] text-muted-foreground">
          Applications are reviewed by the ADNEX partnerships desk in Muscat, typically within one
          business day.
        </p>
      </div>

      <PartnershipDialog
        vertical={applyFor ?? deckFor ?? TABS[0].vertical}
        mode={deckFor ? "deck" : "apply"}
        open={!!applyFor || !!deckFor}
        onOpenChange={(o) => {
          if (!o) {
            setApplyFor(null);
            setDeckFor(null);
          }
        }}
      />
    </section>
  );
};

