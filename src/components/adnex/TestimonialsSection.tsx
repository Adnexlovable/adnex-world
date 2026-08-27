import { Quote, Star } from "lucide-react";
import { useLanguage } from "@/contexts/LanguageContext";

export const TestimonialsSection = () => {
  const { t } = useLanguage();
  const testimonials = [1, 2, 3].map((i) => ({
    name: t(`testi.${i}.name`),
    role: t(`testi.${i}.role`),
    quote: t(`testi.${i}.quote`),
  }));

  return (
    <section id="testimonials" className="relative py-24 px-6 overflow-hidden">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-16">
          <p className="font-display text-xs uppercase tracking-[0.4em] text-primary mb-4">
            {t("testi.tag")}
          </p>
          <h2 className="font-display text-4xl md:text-6xl uppercase tracking-wider">
            {t("testi.title1")} <span className="text-gradient-fire">{t("testi.titleAccent")}</span>{" "}
            {t("testi.title2")}
          </h2>
        </div>
        <div className="grid md:grid-cols-3 gap-6">
          {testimonials.map((item) => (
            <figure
              key={item.name}
              className="relative bg-card border border-border p-8 hover:border-primary transition-colors glow-fire-hover"
            >
              <Quote className="absolute -top-4 ltr:-left-2 rtl:-right-2 rtl:scale-x-[-1] h-10 w-10 text-primary/30" />
              <div className="flex gap-1 mb-4">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} className="h-4 w-4 fill-primary text-primary" />
                ))}
              </div>
              <blockquote className="text-foreground/90 leading-relaxed mb-6">
                “{item.quote}”
              </blockquote>
              <figcaption>
                <p className="font-display uppercase tracking-wider text-primary">{item.name}</p>
                <p className="text-xs text-muted-foreground uppercase tracking-widest">
                  {item.role}
                </p>
              </figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
};
