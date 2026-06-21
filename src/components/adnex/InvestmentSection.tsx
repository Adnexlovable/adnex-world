import { Briefcase, Check, Handshake, Trophy } from "lucide-react";
import parallaxBg from "@/assets/parallax-investment.jpg";
import { InvestorDetailsTabs } from "./InvestorDetailsTabs";

const steps = [
  {
    Icon: Trophy,
    step: "Step 01",
    title: "Experience",
    body: "12 years in Oman & 5 years in GCC. With deep regional networking, we ensure business stability and growth.",
    highlights: ["12 yrs Oman", "5 yrs GCC", "Local Networks"],
    details: [
      { label: "Market Stability", text: "Long-term presence reduces investment risks." },
      { label: "Legal Support", text: "Complete knowledge of Omani & GCC trade laws." },
    ],
    highlighted: false,
  },
  {
    Icon: Briefcase,
    step: "Step 02",
    title: "Business Proposal",
    body: "A professional opportunity to grow your capital with measurable returns through our proven expertise.",
    highlights: ["Sourcing", "Machinery Sales", "Investor Ready"],
    details: [
      { label: "Why Invest", text: "To expand our fashion retail and heavy machinery sourcing." },
      { label: "Profit Sharing", text: "Investors get a predefined share of monthly/annual profits." },
      { label: "Transparency", text: "Full access to business performance reports." },
    ],
    highlighted: true,
  },
  {
    Icon: Handshake,
    step: "Step 03",
    title: "Strategic Partnerships",
    body: "Join our supply chain and logistics network across the GCC for long-term industrial projects.",
    highlights: ["Industrial", "Infrastructure", "End-to-End"],
    details: [
      { label: "End-to-End Logistics", text: "Partner in our Oman-UAE shipping and trucking operations." },
      { label: "Scalability", text: "Your investment helps scale our e-commerce and retail reach." },
    ],
    highlighted: false,
  },
];

export const InvestmentSection = () => (
  <section
    id="investment"
    className="relative py-24 px-6 parallax-vertical parallax-perspective overflow-hidden border-y border-primary/30"
    style={{ backgroundImage: `url(${parallaxBg})` }}
  >
    <div className="absolute inset-0 parallax-overlay-dark" />
    <div className="relative max-w-7xl mx-auto">
      <div className="text-center mb-16">
        <p className="font-display text-xs uppercase tracking-[0.4em] text-primary mb-4">
          Why ADNEX
        </p>
        <h2 className="font-display text-4xl md:text-6xl uppercase tracking-wider">
          Investment & <span className="text-gradient-fire">Experience</span>
        </h2>
      </div>

      <div className="grid md:grid-cols-3 gap-6 items-start">
        {steps.map(({ Icon, step, title, body, highlights, details, highlighted }) => (
          <div
            key={title}
            className={`relative bg-card/90 backdrop-blur-md p-8 rounded-lg transition-all duration-300 group glow-fire-hover hover:-translate-y-2.5 hover:border-primary ${
              highlighted
                ? "border-2 border-primary shadow-fire md:-translate-y-3"
                : "border border-border"
            }`}
          >
            {highlighted && (
              <span className="absolute -top-3 left-1/2 -translate-x-1/2 bg-gradient-fire text-primary-foreground text-[10px] font-display uppercase tracking-widest px-3 py-1">
                Featured
              </span>
            )}
            <p className="font-display text-xs uppercase tracking-[0.4em] text-primary mb-3">
              {step}
            </p>
            <Icon className="h-12 w-12 text-primary mb-4 group-hover:scale-110 transition-transform" />
            <h3 className="font-display text-2xl uppercase tracking-wider mb-3">{title}</h3>
            <p className="text-muted-foreground mb-5 leading-relaxed">{body}</p>
            <ul className="space-y-3 mb-6 border-t border-border pt-5">
              {details.map((d) => (
                <li key={d.label} className="flex gap-2.5 text-sm leading-relaxed">
                  <Check className="h-4 w-4 text-primary mt-0.5 shrink-0" strokeWidth={3} />
                  <span className="text-muted-foreground">
                    <strong className="text-foreground font-display uppercase tracking-wider text-xs mr-1">
                      {d.label}:
                    </strong>
                    {d.text}
                  </span>
                </li>
              ))}
            </ul>
            <div className="flex flex-wrap gap-2">
              {highlights.map((h) => (
                <span
                  key={h}
                  className="text-[10px] font-display uppercase tracking-widest px-2 py-1 border border-primary/40 text-primary"
                >
                  {h}
                </span>
              ))}
            </div>
          </div>
        ))}
      </div>

      <InvestorDetailsTabs />
    </div>
  </section>
);