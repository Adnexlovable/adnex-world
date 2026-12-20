import { LocaleLink as Link } from "@/components/LocaleLink";
import { MACHINERY_FAQ } from "@/data/faq";
import { useLanguage } from "@/contexts/LanguageContext";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";

export const FaqSection = ({ headingLevel = "h2" }: { headingLevel?: "h1" | "h2" }) => {
  const { t, lang } = useLanguage();
  const Heading = headingLevel;

  return (
    <section id="faq" className="section-seamless relative py-24 px-6">
      <div className="max-w-3xl mx-auto">
        <p className="font-display text-xs uppercase tracking-[0.28em] text-primary mb-4">
          {t("faq.tag")}
        </p>
        <Heading className="font-display text-3xl md:text-5xl tracking-tight leading-tight">
          {t("faq.title")}
        </Heading>
        <p className="mt-4 text-muted-foreground leading-relaxed">{t("faq.intro")}</p>
        <Accordion type="single" collapsible className="mt-10 border-t border-border">
          {MACHINERY_FAQ.map((item) => (
            <AccordionItem key={item.id} value={item.id}>
              <AccordionTrigger className="text-start font-display text-base md:text-lg hover:no-underline">
                {item.question[lang]}
              </AccordionTrigger>
              <AccordionContent className="text-muted-foreground leading-relaxed">
                {item.answer[lang]}
              </AccordionContent>
            </AccordionItem>
          ))}
        </Accordion>
        {headingLevel === "h2" && (
          <p className="mt-8 text-sm text-muted-foreground">
            <Link to="/faq" className="text-primary underline-offset-4 hover:underline">
              {t("faq.more")}
            </Link>
          </p>
        )}
      </div>
    </section>
  );
};

export default FaqSection;
