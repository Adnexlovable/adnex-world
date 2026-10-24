import { useEffect } from "react";
import { useLocation } from "react-router-dom";
import { Truck, Award, Globe } from "lucide-react";
import { Header } from "@/components/adnex/Header";
import { Seo } from "@/components/Seo";
import { HeroSection } from "@/components/adnex/HeroSection";
import { LatestProducts } from "@/components/adnex/LatestProducts";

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
import { useSeoSettings } from "@/hooks/useSeoSettings";

const SEO_FALLBACK = {
  title: "ADNEX Oman — Vision 2040 Machinery Investment & US 4x4 Sourcing",
  description:
    "Deploy capital into asset-backed Oman Vision 2040 heavy equipment leasing and US auction 4x4 vehicle imports. 12+ years GCC trade dominance.",
  og_title: "ADNEX Oman — Vision 2040 Machinery Investment & US 4x4 Sourcing",
  og_description:
    "Deploy capital into asset-backed Oman Vision 2040 heavy equipment leasing and US auction 4x4 vehicle imports. 12+ years GCC trade dominance.",
  image_url: "/og-investment.jpg",
};

const Index = () => {
  const { t } = useLanguage();
  const location = useLocation();
  const seo = useSeoSettings("home", SEO_FALLBACK);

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
        title={seo.title}
        description={seo.description}
        ogTitle={seo.og_title}
        ogDescription={seo.og_description}
        path="/"
        image={seo.image_url}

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
            "@type": "Organization",
            "@id": "https://adnex.world/#organization",
            name: "ADNEX",
            legalName: COMPANY.legalName,
            url: "https://adnex.world",
            logo: "https://adnex.world/icon-512.png",
            image: "https://adnex.world/og-investment.jpg",
            foundingDate: "2013",
            email: CONTACT.email,
            telephone: CONTACT.phone,
            sameAs: SOCIAL_URLS,
            areaServed: ["Oman", "United Arab Emirates", "India", "Saudi Arabia", "United States"],
            knowsAbout: [
              "Oman Vision 2040 machinery investment",
              "US car auction import to Oman",
              "heavy equipment consignment Muscat",
              "GCC equipment leasing returns",
              "JCB export India to Oman",
            ],
            description:
              "Institutional heavy machinery consignment, Oman Vision 2040 equipment leasing and US auction 4x4 sourcing, operated from Muscat, Sultanate of Oman.",
          },
          {
            "@context": "https://schema.org",
            "@type": "LocalBusiness",
            "@id": "https://adnex.world/#b2b",
            additionalType: "https://schema.org/Organization",
            name: "ADNEX B2B Investment & Consignment Desk",
            url: "https://adnex.world/#investment",
            parentOrganization: { "@id": "https://adnex.world/#organization" },
            areaServed: { "@type": "Country", name: "Oman" },
            address: {
              "@type": "PostalAddress",
              addressLocality: "Muscat",
              addressCountry: "OM",
            },
            description:
              "Business-to-business heavy equipment consignment in Muscat for Indian, UAE and global machinery exporters, with in-house customs clearance at Sohar Port.",
          },
          {
            "@context": "https://schema.org",
            "@type": "FinancialProduct",
            "@id": "https://adnex.world/#vision2040-leasing",
            name: "Oman Vision 2040 Heavy Machinery Leasing Programme",
            category: "Asset-backed equipment leasing",
            provider: { "@id": "https://adnex.world/#organization" },
            areaServed: { "@type": "Country", name: "Oman" },
            url: "https://adnex.world/#investment",
            description:
              "Asset-backed investment into JCB backhoes, telehandlers, excavators and mobile cranes leased to Tier-1 Omani contractors across Duqm, green hydrogen, infrastructure and mining projects, with GPS telematics and monthly distributions.",
            feesAndCommissionsSpecification:
              "Transparent audited reporting with bank-to-bank settlement in OMR, AED or USD.",
          },
          {
            "@context": "https://schema.org",
            "@type": "FinancialProduct",
            "@id": "https://adnex.world/#us-auction-4x4",
            name: "US Auction 4x4 Sourcing & Monetization Programme",
            category: "Trade finance / vehicle import",
            provider: { "@id": "https://adnex.world/#organization" },
            areaServed: { "@type": "Country", name: "Oman" },
            url: "https://adnex.world/#investment",
            description:
              "High-margin capital rotation through US-spec 4x4s, pickups and luxury SUVs sourced from Copart, Manheim and IAAI, with turnkey freight, customs, GCC conversion, ROP testing and fast retail liquidation in Oman.",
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
      <LatestProducts />

      {/* ABOUT */}
      <section id="about" className="section-seamless relative py-28 px-6 overflow-hidden">
        <div className="relative max-w-6xl mx-auto">
          <div className="grid lg:grid-cols-12 gap-12 lg:gap-16 items-start mb-20">
            <div className="lg:col-span-5">
              <p className="font-display text-xs uppercase tracking-[0.4em] text-primary mb-4">
                {t("about.tag")}
              </p>
              <h2 className="font-display text-4xl md:text-5xl uppercase tracking-wider leading-tight">
                {t("about.title1")} <span className="text-gradient-fire">{t("about.titleAccent")}</span> {t("about.title2")}
              </h2>
              <div className="mt-6 h-px w-24 bg-gradient-fire" />
            </div>
            <div className="lg:col-span-7 space-y-5">
              <p className="text-lg text-muted-foreground leading-relaxed">
                {t("about.p1")}
              </p>
              <p className="text-muted-foreground leading-relaxed">
                {t("about.p2")}
              </p>
            </div>
          </div>

          {/* Credentials strip */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-px bg-white/[0.06] rounded-xl overflow-hidden mb-16">
            {[
              { value: "12+", label: t("about.stat.years") },
              { value: "60+", label: t("about.stat.units") },
              { value: "20+", label: t("about.stat.suppliers") },
              { value: "100%", label: t("about.stat.inspected") },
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
              { Icon: Award, title: t("about.card1.title"), desc: t("about.card1.desc") },
              { Icon: Globe, title: t("about.card2.title"), desc: t("about.card2.desc") },
              { Icon: Truck, title: t("about.card3.title"), desc: t("about.card3.desc") },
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
