import { useState } from "react";
import { MessageCircle } from "lucide-react";
import parallaxBg from "@/assets/parallax-investment.jpg";
import { waLink } from "@/lib/contact";
import { useLanguage } from "@/contexts/LanguageContext";

const TAB_IDS = ["tab1", "tab2", "tab3"] as const;

export const InvestmentSection = () => {
  const { t, isRtl } = useLanguage();
  const [activeId, setActiveId] = useState<string>(TAB_IDS[0]);

  const tabs = TAB_IDS.map((id) => ({
    id,
    label: t(`invest.${id}.label`),
    heading: t(`invest.${id}.heading`),
    body: t(`invest.${id}.body`),
    points: [t(`invest.${id}.p1`), t(`invest.${id}.p2`), t(`invest.${id}.p3`)],
  }));

  const active = tabs.find((tab) => tab.id === activeId) ?? tabs[0];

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
            {t("invest.tag")}
          </p>
          <h2 className="font-display text-4xl md:text-6xl uppercase tracking-wider">
            {t("invest.title")}{" "}
            <span className="text-gradient-fire">{t("invest.titleAccent")}</span>
          </h2>
        </div>

        <div className="bg-neutral-900/95 rounded-2xl border border-white/5 shadow-[0_30px_80px_-30px_hsl(10_60%_2%/0.9)] overflow-hidden">
          {/* Sticky tab bar */}
          <div className="sticky top-16 z-20 bg-neutral-900/95 backdrop-blur-md border-b border-white/10">
            <div className="flex">
              {tabs.map((tab) => {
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
                    <span className="text-primary font-display">{isRtl ? "◂" : "▸"}</span>
                    {p}
                  </li>
                ))}
              </ul>
            </div>

            <a
              href={waLink(t("invest.waMessage"))}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-10 w-full flex items-center justify-center gap-2 bg-gradient-fire text-primary-foreground py-4 rounded-lg font-display text-xs md:text-sm uppercase tracking-[0.2em] hover:shadow-fire transition-all"
            >
              <MessageCircle className="h-4 w-4" />
              {t("invest.cta")}
            </a>
          </div>
        </div>
      </div>
    </section>
  );
};
