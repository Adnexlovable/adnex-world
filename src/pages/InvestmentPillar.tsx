import { useState } from "react";
import { Link, useParams } from "react-router-dom";
import { ArrowLeft, Download } from "lucide-react";
import Seo from "@/components/Seo";
import NotFound from "./NotFound";
import {
  InvestmentPillarBody,
  getInvestmentTab,
} from "@/components/adnex/InvestmentSection";
import { PartnershipDialog } from "@/components/adnex/PartnershipDialog";

const InvestmentPillar = () => {
  const { id } = useParams();
  const tab = getInvestmentTab(id);
  const [mode, setMode] = useState<"apply" | "deck" | null>(null);

  if (!tab) return <NotFound />;

  const cleanLabel = tab.label.split("(")[0].trim();

  return (
    <main className="relative py-20 px-4 sm:px-6">
      <Seo
        title={`${cleanLabel} | ADNEX Oman`}
        description={tab.overview.slice(0, 155)}
        path={`/investment/${tab.id}`}
      />
      <div className="max-w-5xl mx-auto">
        <Link
          to="/#investment"
          className="inline-flex items-center gap-2 text-[11px] font-display uppercase tracking-[0.2em] text-primary hover:underline"
        >
          <ArrowLeft className="h-4 w-4" /> Back to Investment &amp; Consignment
        </Link>

        <p className="mt-8 font-display text-xs uppercase tracking-[0.4em] text-primary">
          {cleanLabel}
        </p>
        <h1 className="mt-4 font-display text-3xl md:text-5xl uppercase tracking-wider break-words">
          {tab.title}
        </h1>

        <div className="mt-10">
          <InvestmentPillarBody tab={tab} />
        </div>

        <div className="mt-10 grid gap-3 sm:grid-cols-2">
          <button
            type="button"
            onClick={() => setMode("apply")}
            className="w-full flex items-center justify-center gap-2 bg-gradient-fire text-primary-foreground py-4 rounded-lg font-display text-xs uppercase tracking-[0.2em] hover:shadow-fire transition-all"
          >
            Apply for Partnership
          </button>
          <button
            type="button"
            onClick={() => setMode("deck")}
            className="w-full flex items-center justify-center gap-2 border border-primary/60 text-foreground py-4 rounded-lg font-display text-xs uppercase tracking-[0.2em] hover:bg-primary/10 transition-all"
          >
            <Download className="h-4 w-4" /> Download Investment Deck
          </button>
        </div>
      </div>

      <PartnershipDialog
        vertical={tab.vertical}
        mode={mode ?? "apply"}
        open={mode !== null}
        onOpenChange={(o) => !o && setMode(null)}
      />
    </main>
  );
};

export default InvestmentPillar;
