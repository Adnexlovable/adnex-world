import { Truck, Award, Globe } from "lucide-react";
import { Header } from "@/components/adnex/Header";
import { Seo } from "@/components/Seo";
import { LatestProducts } from "@/components/adnex/LatestProducts";
import { HeroSection } from "@/components/adnex/HeroSection";

import { MachinerySection } from "@/components/adnex/MachinerySection";
import { CarsSection } from "@/components/adnex/CarsSection";
import { InvestmentSection } from "@/components/adnex/InvestmentSection";
import { SparePartsSection } from "@/components/adnex/SparePartsSection";
import { TestimonialsSection } from "@/components/adnex/TestimonialsSection";
import { ContactSection } from "@/components/adnex/ContactSection";
import { FaqSection } from "@/components/adnex/FaqSection";
import { faqJsonLd } from "@/data/faq";
import { WhatsAppButton } from "@/components/adnex/WhatsAppButton";
import { Footer } from "@/components/adnex/Footer";
import { HOME_DESCRIPTION, HOME_TITLE } from "@/lib/site";
import { useLanguage } from "@/contexts/LanguageContext";
import { useMobileParallax } from "@/hooks/useMobileParallax";
import { useSeoSettings } from "@/hooks/useSeoSettings";

const SEO_FALLBACK = {
  title: HOME_TITLE,
  description: HOME_DESCRIPTION,
  og_title: HOME_TITLE,
  og_description: HOME_DESCRIPTION,
  image_url: "/og-image.jpg",
};

const Index = () => {
  const { t, lang } = useLanguage();
  const seo = useSeoSettings("home", SEO_FALLBACK);

  // Smooth, JS-driven parallax on mobile (iOS ignores background-attachment: fixed).
  useMobileParallax();



  return (
    <div className="min-h-screen text-foreground">
      <Seo
        title={lang === "ar" ? `${t("hero.h1")} | ADNEX` : seo.title}
        description={lang === "ar" ? t("seo.homeDescription") : seo.description}
        ogTitle={seo.og_title}
        ogDescription={seo.og_description}
        path="/"
        image={seo.image_url || "/og-image.jpg"}
        jsonLd={faqJsonLd(lang)}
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
              { Icon: Award, title: t("about.card1.title"), desc: t("about.card1.desc") },
              { Icon: Globe, title: t("about.card2.title"), desc: t("about.card2.desc") },
              { Icon: Truck, title: t("about.card3.title"), desc: t("about.card3.desc") },
            ].map(({ Icon, title, desc }) => (
              <div
                key={title}
                className="relative rounded-xl border border-border bg-card p-8 hover:border-primary/60 transition-colors group overflow-hidden shadow-card-elevated"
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


      <FaqSection />

      {/* CONTACT */}
      <ContactSection />

      <Footer />

      <WhatsAppButton />
      
    </div>
  );
};

export default Index;
