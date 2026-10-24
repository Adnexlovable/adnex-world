import { PageNavigation } from "@/components/adnex/PageNavigation";
import { useMemo, useState } from "react";
import { Calculator, Landmark, LineChart, ShieldCheck, TrendingUp } from "lucide-react";
import { Seo } from "@/components/Seo";
import { useSeoOverrides } from "@/hooks/useSeoSettings";
import { Button } from "@/components/ui/button";
import { PartnershipDialog } from "@/components/adnex/PartnershipDialog";

/** Indicative Oman-market asset classes used by the ROI model (OMR). */
const ASSETS = [
  { id: "jcb-3dx", name: "JCB 3DX Super Backhoe", capex: 18500, monthlyLease: 780, residual: 0.62 },
  { id: "telehandler", name: "JCB 540-170 Telehandler", capex: 27500, monthlyLease: 1150, residual: 0.6 },
  { id: "excavator", name: "CAT 320D Excavator", capex: 34000, monthlyLease: 1420, residual: 0.58 },
  { id: "crane", name: "XCMG QY50K Mobile Crane", capex: 78000, monthlyLease: 3250, residual: 0.55 },
] as const;

/** Lease structures offered to Tier-1 Omani contractors. */
const LEASE_TERMS = [
  {
    months: 12,
    label: "12-month operating lease",
    rateFactor: 1.12,
    utilisation: 0.84,
    note: "Highest monthly rate, highest re-marketing frequency between contracts.",
  },
  {
    months: 24,
    label: "24-month corporate lease",
    rateFactor: 1.0,
    utilisation: 0.92,
    note: "Balanced structure — the standard for EPC project fleets.",
  },
  {
    months: 36,
    label: "36-month project lease",
    rateFactor: 0.92,
    utilisation: 0.97,
    note: "Lowest rate, near-continuous utilisation tied to a named project.",
  },
] as const;

/** ADNEX operating share of gross lease revenue (maintenance, placement, telematics). */
const OPEX_SHARE = 0.22;

const omr = (value: number) =>
  `OMR ${Math.round(value).toLocaleString("en-US", { maximumFractionDigits: 0 })}`;

const pct = (value: number) => `${value.toFixed(1)}%`;

interface Projection {
  months: number;
  label: string;
  note: string;
  capital: number;
  grossMonthly: number;
  netMonthly: number;
  netTotal: number;
  annualYield: number;
  paybackMonths: number;
  residualValue: number;
  totalReturn: number;
}

const Vision2040 = () => {
  const seoO = useSeoOverrides("vision-2040");
  const [assetId, setAssetId] = useState<string>(ASSETS[0].id);
  const [units, setUnits] = useState(2);
  const [termMonths, setTermMonths] = useState<number>(24);
  const [dialogOpen, setDialogOpen] = useState(false);

  const asset = ASSETS.find((a) => a.id === assetId) ?? ASSETS[0];

  const projections = useMemo<Projection[]>(
    () =>
      LEASE_TERMS.map((term) => {
        const capital = asset.capex * units;
        const grossMonthly = asset.monthlyLease * units * term.rateFactor * term.utilisation;
        const netMonthly = grossMonthly * (1 - OPEX_SHARE);
        const netTotal = netMonthly * term.months;
        const annualYield = ((netMonthly * 12) / capital) * 100;
        const residualValue = capital * asset.residual;
        return {
          months: term.months,
          label: term.label,
          note: term.note,
          capital,
          grossMonthly,
          netMonthly,
          netTotal,
          annualYield,
          paybackMonths: capital / netMonthly,
          residualValue,
          totalReturn: ((netTotal + residualValue - capital) / capital) * 100,
        };
      }),
    [asset, units],
  );

  const selected = projections.find((p) => p.months === termMonths) ?? projections[1];

  const jsonLd = [
    {
      "@context": "https://schema.org",
      "@type": "FinancialProduct",
      name: "ADNEX Vision 2040 Heavy Machinery Leasing Programme",
      url: "https://adnex.world/invest/vision-2040",
      description:
        "Asset-backed Oman Vision 2040 heavy machinery leasing. Investors fund JCB backhoes, telehandlers, excavators and mobile cranes placed on 12, 24 and 36-month leases with Tier-1 Omani contractors.",
      provider: { "@type": "Organization", name: "ADNEX", url: "https://adnex.world" },
      feesAndCommissionsSpecification:
        "ADNEX retains an operating share of gross lease revenue covering maintenance, placement and GPS telematics.",
      areaServed: "OM",
    },
    {
      "@context": "https://schema.org",
      "@type": "BreadcrumbList",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "Home", item: "https://adnex.world/" },
        {
          "@type": "ListItem",
          position: 2,
          name: "Vision 2040 Investment",
          item: "https://adnex.world/invest/vision-2040",
        },
      ],
    },
  ];

  return (
    <main className="w-full max-w-7xl mx-auto px-4 sm:px-6 py-10 min-h-screen overflow-x-hidden">
      <Seo
        ogTitle={seoO.og_title}
        ogDescription={seoO.og_description}
        title={seoO.title || "Vision 2040 Machinery Investment Oman | ROI Calculator | ADNEX"}
        description={seoO.description || "Model asset-backed returns on Oman Vision 2040 heavy machinery leasing. Compare 12, 24 and 36-month lease terms, net monthly income, payback and residual value with the ADNEX ROI calculator."}
        path="/invest/vision-2040"
        image={seoO.image_url || "/og-investment.jpg"}
        jsonLd={jsonLd}
      />

      <PageNavigation fallbackTo="/#investment" items={[
        { label: "Home", to: "/#home" },
        { label: "Investment", to: "/#investment" },
        { label: "Vision 2040" },
      ]} />
      <header className="max-w-3xl">
        <p className="inline-flex items-center gap-2 rounded-full border border-primary/40 px-3 py-1 text-xs uppercase tracking-[0.2em] text-primary">
          <Landmark className="h-3.5 w-3.5" /> Oman Vision 2040
        </p>
        <h1 className="mt-4 font-display text-3xl sm:text-5xl uppercase tracking-wide">
          Asset-Backed Heavy Machinery Leasing
        </h1>
        <p className="mt-4 text-muted-foreground">
          Deploy capital into verified, high-demand equipment placed on long-term corporate leases
          with Tier-1 Omani contractors across Duqm, green hydrogen, national infrastructure and
          mining. Title stays with the investor, GPS telematics stay live, distributions arrive
          monthly.
        </p>
      </header>

      <section className="mt-8 grid gap-4 sm:grid-cols-3">
        {[
          { Icon: ShieldCheck, t: "100% asset-backed", d: "Machinery title registered to the investor for the full lease term." },
          { Icon: TrendingUp, t: "Monthly distributions", d: "Net lease income paid out monthly after operating share." },
          { Icon: LineChart, t: "Exit by resale", d: "Residual value realised through the ADNEX Muscat yard at term end." },
        ].map(({ Icon, t, d }) => (
          <div key={t} className="rounded-xl border border-border/60 bg-card/60 p-5">
            <Icon className="h-5 w-5 text-primary" />
            <h2 className="mt-3 font-semibold">{t}</h2>
            <p className="mt-1 text-sm text-muted-foreground">{d}</p>
          </div>
        ))}
      </section>

      <section className="mt-12 rounded-2xl border border-border/60 bg-card/60 p-5 sm:p-7">
        <h2 className="flex items-center gap-2 font-display text-xl uppercase tracking-wide">
          <Calculator className="h-5 w-5 text-primary" /> ROI Calculator
        </h2>
        <p className="mt-1 text-sm text-muted-foreground">
          Indicative Oman market figures. Final terms are confirmed per unit and per contract.
        </p>

        <div className="mt-6 grid gap-5 lg:grid-cols-3">
          <label className="space-y-2 text-sm">
            <span className="font-medium">Equipment class</span>
            <select
              value={assetId}
              onChange={(e) => setAssetId(e.target.value)}
              className="h-11 w-full rounded-md border border-border bg-background px-3 text-sm"
            >
              {ASSETS.map((a) => (
                <option key={a.id} value={a.id}>
                  {a.name} — {omr(a.capex)}
                </option>
              ))}
            </select>
          </label>

          <label className="space-y-2 text-sm">
            <span className="font-medium">Units funded: {units}</span>
            <input
              type="range"
              min={1}
              max={10}
              value={units}
              onChange={(e) => setUnits(Number(e.target.value))}
              className="w-full accent-primary"
              aria-label="Units funded"
            />
            <span className="block text-xs text-muted-foreground">
              Capital deployed: {omr(asset.capex * units)}
            </span>
          </label>

          <label className="space-y-2 text-sm">
            <span className="font-medium">Lease term</span>
            <select
              value={termMonths}
              onChange={(e) => setTermMonths(Number(e.target.value))}
              className="h-11 w-full rounded-md border border-border bg-background px-3 text-sm"
            >
              {LEASE_TERMS.map((t) => (
                <option key={t.months} value={t.months}>
                  {t.label}
                </option>
              ))}
            </select>
          </label>
        </div>

        <div className="mt-6 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
          {[
            { k: "Net monthly income", v: omr(selected.netMonthly) },
            { k: "Net annual yield", v: pct(selected.annualYield) },
            { k: "Capital payback", v: `${selected.paybackMonths.toFixed(1)} months` },
            { k: `Total return over ${selected.months} months`, v: pct(selected.totalReturn) },
          ].map((s) => (
            <div key={s.k} className="rounded-xl border border-primary/30 bg-background/60 p-4">
              <p className="text-xs uppercase tracking-wider text-muted-foreground">{s.k}</p>
              <p className="mt-1 text-2xl font-display text-primary">{s.v}</p>
            </div>
          ))}
        </div>

        <p className="mt-4 text-xs text-muted-foreground">
          Model assumes {Math.round(OPEX_SHARE * 100)}% of gross lease revenue retained by ADNEX for
          maintenance, placement, insurance administration and telematics, plus an estimated
          residual of {Math.round(asset.residual * 100)}% of capital at term end (
          {omr(selected.residualValue)}). Figures are indicative, not a guaranteed return.
        </p>
      </section>

      <section className="mt-12">
        <h2 className="font-display text-xl uppercase tracking-wide">Lease Term Comparison</h2>
        <p className="mt-1 text-sm text-muted-foreground">
          {asset.name} × {units} unit{units > 1 ? "s" : ""} — {omr(asset.capex * units)} deployed.
        </p>

        <div className="mt-5 overflow-x-auto rounded-2xl border border-border/60">
          <table className="w-full min-w-[720px] text-sm">
            <thead className="bg-card/80 text-left text-xs uppercase tracking-wider text-muted-foreground">
              <tr>
                <th className="px-4 py-3">Structure</th>
                <th className="px-4 py-3">Gross monthly</th>
                <th className="px-4 py-3">Net monthly</th>
                <th className="px-4 py-3">Annual yield</th>
                <th className="px-4 py-3">Payback</th>
                <th className="px-4 py-3">Net over term</th>
                <th className="px-4 py-3">Total return</th>
              </tr>
            </thead>
            <tbody>
              {projections.map((p) => (
                <tr
                  key={p.months}
                  className={`border-t border-border/50 ${
                    p.months === termMonths ? "bg-primary/10" : ""
                  }`}
                >
                  <td className="px-4 py-3">
                    <div className="font-medium">{p.label}</div>
                    <div className="text-xs text-muted-foreground">{p.note}</div>
                  </td>
                  <td className="px-4 py-3">{omr(p.grossMonthly)}</td>
                  <td className="px-4 py-3">{omr(p.netMonthly)}</td>
                  <td className="px-4 py-3 text-primary">{pct(p.annualYield)}</td>
                  <td className="px-4 py-3">{p.paybackMonths.toFixed(1)} mo</td>
                  <td className="px-4 py-3">{omr(p.netTotal)}</td>
                  <td className="px-4 py-3 text-primary">{pct(p.totalReturn)}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      <section className="mt-12 rounded-2xl border border-primary/30 bg-card/60 p-6 sm:p-8 text-center">
        <h2 className="font-display text-2xl uppercase tracking-wide">
          Request the full Vision 2040 memorandum
        </h2>
        <p className="mx-auto mt-2 max-w-2xl text-sm text-muted-foreground">
          Lease agreements, contractor profiles, telematics reporting samples and unit-level pricing
          are shared with vetted institutional partners.
        </p>
        <Button className="mt-5" size="lg" onClick={() => setDialogOpen(true)}>
          Apply for Partnership
        </Button>
      </section>

      <PartnershipDialog
        vertical="Vision 2040 Leasing"
        open={dialogOpen}
        onOpenChange={setDialogOpen}
      />
    </main>
  );
};

export default Vision2040;
