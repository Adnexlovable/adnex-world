import { useState } from "react";

const tabs = [
  {
    id: "why-invest",
    label: "Why Invest",
    title: "Why Invest",
    body: "Become part of our growing fashion retail, heavy machinery sourcing, and logistics network. Backed by 12+ years of market experience across Oman and the GCC, your investment benefits from proven stability and consistent growth.",
  },
  {
    id: "profit-sharing",
    label: "Profit Sharing",
    title: "Profit Sharing",
    body: "Investors receive a clearly defined share of business profits at a predefined percentage — paid out monthly or annually based on the agreed structure. Returns are tied directly to verified performance.",
  },
  {
    id: "transparency",
    label: "Transparency",
    title: "Transparency",
    body: "Full access to business performance reports and financial records is provided to every investor. We build long-term partnerships through complete openness and accountable reporting.",
  },
];

export const InvestorDetailsTabs = () => {
  const [activeId, setActiveId] = useState(tabs[0].id);
  const active = tabs.find((t) => t.id === activeId) ?? tabs[0];

  return (
    <div className="max-w-2xl mx-auto mt-16 bg-background/60 backdrop-blur-md p-6 md:p-8 rounded-lg border border-border">
      <div className="flex justify-between border-b border-border mb-5">
        {tabs.map((tab) => {
          const isActive = tab.id === activeId;
          return (
            <button
              key={tab.id}
              onClick={() => setActiveId(tab.id)}
              className={`flex-1 px-3 py-2.5 font-display text-xs md:text-sm uppercase tracking-widest font-bold transition-colors border-b-2 -mb-px ${
                isActive
                  ? "text-primary border-primary"
                  : "text-muted-foreground border-transparent hover:text-foreground"
              }`}
            >
              {tab.label}
            </button>
          );
        })}
      </div>

      <div className="bg-card p-6 md:p-7 rounded-md border-l-4 border-primary">
        <div
          key={active.id}
          className="animate-in fade-in slide-in-from-bottom-2 duration-500"
        >
          <h3 className="font-display text-lg md:text-xl uppercase tracking-wider text-primary mb-3">
            {active.title}
          </h3>
          <p className="text-muted-foreground leading-relaxed text-sm md:text-base">
            {active.body}
          </p>
        </div>
      </div>
    </div>
  );
};