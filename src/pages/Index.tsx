import { useEffect } from "react";
import { useLocation } from "react-router-dom";
import { Truck, Award, Globe } from "lucide-react";
import { Header } from "@/components/adnex/Header";
import { Seo } from "@/components/Seo";
import { HeroSection } from "@/components/adnex/HeroSection";

import { MachinerySection } from "@/components/adnex/MachinerySection";
import { CarsSection } from "@/components/adnex/CarsSection";
import { InvestmentSection } from "@/components/adnex/InvestmentSection";
import { SparePartsSection } from "@/components/adnex/SparePartsSection";
import { TestimonialsSection } from "@/components/adnex/TestimonialsSection";
import { ContactSection } from "@/components/adnex/ContactSection";
import { WhatsAppButton } from "@/components/adnex/WhatsAppButton";
import { Footer } from "@/components/adnex/Footer";
import { COMPANY, CONTACT, SOCIAL_URLS } from "@/lib/contact";
import { useLanguage } from "@/contexts/LanguageContext";
import { useMobileParallax } from "@/hooks/useMobileParallax";


const Index = () => {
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

  return (
    <div className="min-h-screen text-foreground">
      <Seo
        title="ADNEX | Heavy Machinery & 4x4 Imports in Oman"
        description="ADNEX imports JCB and CAT heavy machinery, luxury 4x4 vehicles and outdoor touring gear to Oman, with full shipping, clearance and delivery support."
        path="/"
        jsonLd={[
          {
            "@context": "https://schema.org",
            "@type": "LocalBusiness",
            "@id": "https://adnex.world/#business",
            name: "ADNEX",
            url: "https://adnex.world",
            image: "https://adnex.world/og-image.jpg",
            logo: "https://adnex.world/icon-512.png",
            legalName: COMPANY.legalName,
            telephone: CONTACT.phone,
            email: CONTACT.email,
            priceRange: "$$$",
            areaServed: { "@type": "Country", name: "Oman" },
            address: {
              "@type": "PostalAddress",
              streetAddress: "Muscat",
              addressLocality: "Muscat",
              addressCountry: "OM",
            },
            openingHoursSpecification: [
              {
                "@type": "OpeningHoursSpecification",
                dayOfWeek: [
                  "Saturday",
                  "Sunday",
                  "Monday",
                  "Tuesday",
                  "Wednesday",
                  "Thursday",
                ],
                opens: "08:00",
                closes: "19:00",
              },
            ],
            sameAs: SOCIAL_URLS,
            description:
              "Import and supply of heavy construction machinery, machinery spare parts and premium 4x4 vehicles in the Sultanate of Oman.",
          },
          {
            "@context": "https://schema.org",
            "@type": "WebSite",
            name: "ADNEX",
            url: "https://adnex.world",
            publisher: { "@id": "https://adnex.world/#business" },
          },
        ]}

      />
      <Header />

      <HeroSection />

      {/* ABOUT */}
      <section id="about" className="section-seamless relative py-28 px-6 overflow-hidden">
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
          <div className="grid grid-cols-2 md:grid-cols-4 gap-px bg-white/[0.06] rounded-xl overflow-hidden mb-16">
            {[
              { value: "12+", label: "Years in Operation" },
              { value: "60+", label: "Units Delivered" },
              { value: "20+", label: "Global Suppliers" },
              { value: "100%", label: "Inspected Stock" },
            ].map(({ value, label }) => (
              <div key={label} className="bg-neutral-950/70 px-6 py-8 text-center">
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
                className="relative rounded-xl border border-white/[0.07] bg-neutral-950/60 p-8 hover:border-primary/60 transition-colors group overflow-hidden"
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

      {/* MACHINERY SPARE PARTS */}
      <SparePartsSection />

      {/* TESTIMONIALS */}
      <TestimonialsSection />


      {/* CONTACT */}
      <ContactSection />

      <Footer />

      <WhatsAppButton />
      
    </div>
  );
};

export default Index;
