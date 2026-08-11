import { useEffect } from "react";
import { useLocation } from "react-router-dom";
import { Trash2, Send, Truck, Award, Globe } from "lucide-react";
import { Header } from "@/components/adnex/Header";
import { Seo } from "@/components/Seo";
import { HeroSection } from "@/components/adnex/HeroSection";
import { ProductCard } from "@/components/adnex/ProductCard";
import { MachinerySection } from "@/components/adnex/MachinerySection";
import { CarsSection } from "@/components/adnex/CarsSection";
import { InvestmentSection } from "@/components/adnex/InvestmentSection";
import { OffroadKitSection } from "@/components/adnex/OffroadKitSection";
import { TestimonialsSection } from "@/components/adnex/TestimonialsSection";
import { ContactSection } from "@/components/adnex/ContactSection";
import { WhatsAppButton } from "@/components/adnex/WhatsAppButton";
import { ParallaxToggle } from "@/components/adnex/ParallaxToggle";
import { useLanguage } from "@/contexts/LanguageContext";
import { useMobileParallax } from "@/hooks/useMobileParallax";
import { toast } from "sonner";
import tent from "@/assets/roof-tent.jpg";
import recovery from "@/assets/recovery-gear.jpg";
import camping from "@/assets/camping-furniture.jpg";
import fridge from "@/assets/car-fridge.jpg";

const RECIPIENT = "adnant.t636@gmail.com";

interface IndexProps {
  items: string[];
  pulse: boolean;
  add: (name: string) => void;
  remove: (idx: number) => void;
  clear: () => void;
}

const Index = ({ items, pulse, add, remove }: IndexProps) => {
  const { t } = useLanguage();
  const location = useLocation();

  // Smooth, JS-driven parallax on mobile (iOS ignores background-attachment: fixed).
  useMobileParallax();

  useEffect(() => {
    if (location.hash) {
      const id = location.hash.replace("#", "");
      const el = document.getElementById(id);
      if (el) setTimeout(() => el.scrollIntoView({ behavior: "smooth" }), 50);
    }
  }, [location]);

  const submit = () => {
    if (items.length === 0) {
      toast.error("Please select at least one product before submitting.");
      return;
    }
    const subject = "ADNEX Website Inquiry - Product Selection List";
    const body =
      "Hello ADNEX Team,\n\nI am interested in the following products listed on your website:\n\n" +
      items.map((it, i) => `${i + 1}. ${it}`).join("\n") +
      "\n\nPlease provide me with more details and pricing.\n\nThank you.";
    window.location.href = `mailto:${RECIPIENT}?subject=${encodeURIComponent(
      subject
    )}&body=${encodeURIComponent(body)}`;
  };

  return (
    <div className="min-h-screen text-foreground">
      <Seo
        title="ADNEX | Heavy Machinery & 4x4 Imports in Oman"
        description="ADNEX imports JCB and CAT heavy machinery, luxury 4x4 vehicles and outdoor touring gear to Oman, with full shipping, clearance and delivery support."
        path="/"
        jsonLd={{
          "@context": "https://schema.org",
          "@type": "Organization",
          name: "ADNEX",
          url: "https://adnex.world",
          areaServed: "OM",
          description:
            "Import and supply of heavy construction machinery, luxury 4x4 vehicles and outdoor equipment in the Sultanate of Oman.",
        }}
      />
      <Header cartCount={items.length} pulse={pulse} />

      <HeroSection />

      {/* ABOUT */}
      <section id="about" className="relative py-28 px-6 overflow-hidden">
        {/* sunset glow band */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 top-0 h-64 opacity-70"
          style={{ background: "var(--gradient-sunset)" }}
        />
        <div className="relative max-w-6xl mx-auto">
          <div className="grid lg:grid-cols-12 gap-12 lg:gap-16 items-start mb-20">
            <div className="lg:col-span-5">
              <p className="font-display text-xs uppercase tracking-[0.4em] text-primary mb-4">
                Who We Are
              </p>
              <h2 className="font-display text-4xl md:text-5xl uppercase tracking-wider leading-tight">
                Built for the <span className="text-gradient-fire">Toughest</span> Terrain
              </h2>
              <div className="mt-6 h-px w-24 bg-gradient-fire" />
            </div>
            <div className="lg:col-span-7 space-y-5">
              <p className="text-lg text-muted-foreground leading-relaxed">
                ADNEX has led the heavy equipment and premium automotive import sector in the
                Sultanate of Oman for over a decade. We source, verify and deliver machinery and
                vehicles that perform under the region's harshest operating conditions.
              </p>
              <p className="text-muted-foreground leading-relaxed">
                From JCB and CAT construction fleets to luxury 4×4 platforms and expedition-grade
                touring equipment, every unit is inspected, documented and supported by a full
                logistics chain — import, customs clearance and on-site delivery.
              </p>
            </div>
          </div>

          {/* Credentials strip */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-px bg-border border border-border mb-16">
            {[
              { value: "12+", label: "Years in Operation" },
              { value: "500+", label: "Units Delivered" },
              { value: "20+", label: "Global Suppliers" },
              { value: "100%", label: "Inspected Stock" },
            ].map(({ value, label }) => (
              <div key={label} className="bg-card px-6 py-8 text-center">
                <p className="font-display text-3xl md:text-4xl text-gradient-fire">{value}</p>
                <p className="mt-2 text-xs uppercase tracking-[0.2em] text-muted-foreground">
                  {label}
                </p>
              </div>
            ))}
          </div>

          <div className="grid md:grid-cols-3 gap-6">
            {[
              { Icon: Award, title: "Proven Heritage", desc: "Twelve years of trusted premium imports across the GCC market." },
              { Icon: Globe, title: "Global Sourcing", desc: "Direct manufacturer and auction partnerships across Europe, Asia and the Gulf." },
              { Icon: Truck, title: "Full Logistics", desc: "End-to-end shipping, clearance and delivery managed in-house in Oman." },
            ].map(({ Icon, title, desc }) => (
              <div
                key={title}
                className="relative border border-border bg-card p-8 hover:border-primary transition-colors group overflow-hidden"
              >
                <div className="absolute inset-x-0 top-0 h-px bg-gradient-fire opacity-0 group-hover:opacity-100 transition-opacity" />
                <Icon className="h-9 w-9 text-primary mb-5 group-hover:scale-110 transition-transform" />
                <h3 className="font-display text-xl uppercase tracking-wider mb-3">{title}</h3>
                <p className="text-sm text-muted-foreground leading-relaxed">{desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>


      {/* MACHINERY */}
      <MachinerySection />

      {/* INVESTMENT — Step-by-step */}
      <InvestmentSection />

      {/* CARS — Categories */}
      <CarsSection />

      {/* ACCESSORIES */}
      <section id="accessories" className="relative py-24 px-6 overflow-hidden">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16">
            <p className="font-display text-xs uppercase tracking-[0.4em] text-primary mb-4">
              Touring Gear
            </p>
            <h2 className="font-display text-4xl md:text-6xl uppercase tracking-wider">
              Outdoor <span className="text-gradient-fire">Accessories</span>
            </h2>
          </div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            <ProductCard title="Roof Top Tents" image={tent} onAdd={() => add("Roof Top Tent")} />
            <ProductCard title="Recovery Gear" image={recovery} onAdd={() => add("Recovery Boards & Gear")} />
            <ProductCard title="Camping Furniture" image={camping} onAdd={() => add("Camping Furniture")} />
            <ProductCard title="Portable Car Fridge" image={fridge} onAdd={() => add("Portable Car Fridge")} />
          </div>
        </div>
      </section>

      {/* 4×4 OFFROAD KIT */}
      <OffroadKitSection add={add} />

      {/* TESTIMONIALS */}
      <TestimonialsSection />

      {/* CONTACT */}
      <ContactSection />

      {/* SELECTION / INQUIRY */}
      <section id="selection" className="relative py-24 px-6 border-t border-border overflow-hidden">
        <div className="max-w-3xl mx-auto">
          <div className="text-center mb-12">
            <p className="font-display text-xs uppercase tracking-[0.4em] text-primary mb-4">
              Your Inquiry
            </p>
            <h2 className="font-display text-4xl md:text-5xl uppercase tracking-wider">
              Selection <span className="text-gradient-fire">List</span>
            </h2>
          </div>

          <div className="border-2 border-dashed border-primary/60 bg-card p-8 md:p-12 shadow-card-elevated">
            {items.length === 0 ? (
              <p className="text-center text-muted-foreground py-12 font-display uppercase tracking-wider">
                No items selected yet. Browse the catalogue above.
              </p>
            ) : (
              <ul className="space-y-3 mb-8">
                {items.map((item, i) => (
                  <li
                    key={i}
                    className="flex items-center justify-between bg-background border border-border px-4 py-3 group hover:border-primary transition-colors"
                  >
                    <span className="flex items-center gap-4">
                      <span className="font-display text-primary text-sm w-6">
                        {String(i + 1).padStart(2, "0")}
                      </span>
                      <span>{item}</span>
                    </span>
                    <button
                      onClick={() => remove(i)}
                      className="text-muted-foreground hover:text-destructive transition-colors"
                      aria-label={`Remove ${item}`}
                    >
                      <Trash2 className="h-4 w-4" />
                    </button>
                  </li>
                ))}
              </ul>
            )}

            <button
              onClick={submit}
              disabled={items.length === 0}
              className="w-full flex items-center justify-center gap-3 bg-gradient-fire text-primary-foreground py-5 font-display text-base md:text-lg uppercase tracking-[0.2em] hover:shadow-fire transition-all disabled:opacity-40 disabled:cursor-not-allowed"
            >
              <Send className="h-5 w-5" />
              Submit Inquiry to ADNEX
            </button>

            <p className="text-xs text-muted-foreground text-center mt-4">
              Opens your email client to send to {RECIPIENT}
            </p>
          </div>
        </div>
      </section>

      <footer className="border-t border-border py-10 px-6 text-center">
        <p className="font-display text-2xl tracking-[0.3em] text-gradient-fire mb-2">ADNEX</p>
        <p className="text-sm text-muted-foreground">
          © 2026 ADNEX. Professional Machinery & Automotive Solutions. Sultanate of Oman.
        </p>
      </footer>

      <WhatsAppButton />
      <ParallaxToggle />
    </div>
  );
};

export default Index;
