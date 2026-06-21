import { Quote, Star } from "lucide-react";

const testimonials = [
  {
    name: "Mehfil Faizelum",
    role: "Fleet Manager",
    quote:
      "ADNEX delivered our Case excavator fleet on schedule and at a competitive price. Their after-sales support is unmatched in Oman.",
  },
  {
    name: "Faizel Impirio",
    role: "Project Director",
    quote:
      "Sourced a Range Rover Vogue and a G-Wagon through ADNEX. Smooth import, full paperwork, zero hassle. Genuine professionals.",
  },
  {
    name: "Jalwa Liyana",
    role: "Adventure Outfitter",
    quote:
      "Their roof tents and recovery gear are top tier. Quality kit, fair pricing, and they actually understand desert touring.",
  },
];

export const TestimonialsSection = () => (
  <section id="testimonials" className="relative py-24 px-6 overflow-hidden">
    <div className="max-w-6xl mx-auto">
      <div className="text-center mb-16">
        <p className="font-display text-xs uppercase tracking-[0.4em] text-primary mb-4">
          Client Voices
        </p>
        <h2 className="font-display text-4xl md:text-6xl uppercase tracking-wider">
          What Our <span className="text-gradient-fire">Clients</span> Say
        </h2>
      </div>
      <div className="grid md:grid-cols-3 gap-6">
        {testimonials.map((t) => (
          <figure
            key={t.name}
            className="relative bg-card border border-border p-8 hover:border-primary transition-colors glow-fire-hover"
          >
            <Quote className="absolute -top-4 -left-2 h-10 w-10 text-primary/30" />
            <div className="flex gap-1 mb-4">
              {[...Array(5)].map((_, i) => (
                <Star key={i} className="h-4 w-4 fill-primary text-primary" />
              ))}
            </div>
            <blockquote className="text-foreground/90 leading-relaxed mb-6">
              "{t.quote}"
            </blockquote>
            <figcaption>
              <p className="font-display uppercase tracking-wider text-primary">{t.name}</p>
              <p className="text-xs text-muted-foreground uppercase tracking-widest">{t.role}</p>
            </figcaption>
          </figure>
        ))}
      </div>
    </div>
  </section>
);