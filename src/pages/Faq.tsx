import { Header } from "@/components/adnex/Header";
import { Footer } from "@/components/adnex/Footer";
import { WhatsAppButton } from "@/components/adnex/WhatsAppButton";
import { FaqSection } from "@/components/adnex/FaqSection";
import { Seo } from "@/components/Seo";
import { faqJsonLd } from "@/data/faq";
import { useLanguage } from "@/contexts/LanguageContext";
import { SITE_URL } from "@/lib/site";

const Faq = () => {
  const { t, lang } = useLanguage();

  return (
    <div className="min-h-screen text-foreground">
      <Seo
        title={lang === "ar" ? "أسئلة شراء المعدات الثقيلة في مسقط | أدنكس" : "Heavy Machinery Buying FAQ in Muscat, Oman | ADNEX"}
        description={
          lang === "ar"
            ? "إجابات للمشترين حول معاينة المعدات في غلا، التصدير إلى الخليج، قطع الغيار، والاستفسار عبر واتساب."
            : "Buyer answers on inspecting machinery in Ghala, GCC export, spare parts availability, WhatsApp enquiry and verified stock in Muscat, Oman."
        }
        path="/faq"
        jsonLd={[
          faqJsonLd(lang),
          {
            "@context": "https://schema.org",
            "@type": "BreadcrumbList",
            itemListElement: [
              { "@type": "ListItem", position: 1, name: t("nav.home"), item: `${SITE_URL}${lang === "ar" ? "/ar" : "/"}` },
              { "@type": "ListItem", position: 2, name: t("faq.title"), item: `${SITE_URL}${lang === "ar" ? "/ar/faq" : "/faq"}` },
            ],
          },
        ]}
      />
      <Header />
      <div className="pt-16">
        <FaqSection headingLevel="h1" />
      </div>
      <Footer />
      <WhatsAppButton />
    </div>
  );
};

export default Faq;
