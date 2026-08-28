import { useEffect, useState } from "react";
import { Loader2, PenLine, Quote, Star } from "lucide-react";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { toast } from "@/hooks/use-toast";
import { useLanguage } from "@/contexts/LanguageContext";
import { fetchReviews, reviewSchema, submitReview, type Review } from "@/lib/reviews";
import { cn } from "@/lib/utils";

interface Card {
  key: string;
  name: string;
  role: string;
  quote: string;
  rating: number;
}

export const TestimonialsSection = () => {
  const { t } = useLanguage();
  const [reviews, setReviews] = useState<Review[]>([]);
  const [open, setOpen] = useState(false);
  const [sending, setSending] = useState(false);
  const [name, setName] = useState("");
  const [company, setCompany] = useState("");
  const [rating, setRating] = useState(5);
  const [body, setBody] = useState("");
  const [errors, setErrors] = useState<Record<string, string>>({});

  useEffect(() => {
    let active = true;
    fetchReviews().then((rows) => {
      if (active) setReviews(rows);
    });
    return () => {
      active = false;
    };
  }, []);

  const seeded: Card[] = [1, 2, 3].map((i) => ({
    key: `seed-${i}`,
    name: t(`testi.${i}.name`),
    role: t(`testi.${i}.role`),
    quote: t(`testi.${i}.quote`),
    rating: 5,
  }));

  const live: Card[] = reviews.map((r) => ({
    key: r.id,
    name: r.name,
    role: r.company ?? "",
    quote: r.body,
    rating: r.rating,
  }));

  const cards = [...live, ...seeded];

  const send = async (e: React.FormEvent) => {
    e.preventDefault();
    const parsed = reviewSchema.safeParse({ name, company, rating, body });
    if (!parsed.success) {
      const next: Record<string, string> = {};
      parsed.error.issues.forEach((i) => {
        next[String(i.path[0])] = i.message;
      });
      setErrors(next);
      return;
    }
    setSending(true);
    try {
      const saved = await submitReview(parsed.data);
      setReviews((prev) => [saved, ...prev]);
      toast({ title: t("review.thanksTitle"), description: t("review.thanksBody") });
      setOpen(false);
      setName("");
      setCompany("");
      setBody("");
      setRating(5);
      setErrors({});
    } catch {
      toast({
        title: t("review.errorTitle"),
        description: t("review.errorBody"),
        variant: "destructive",
      });
    } finally {
      setSending(false);
    }
  };

  return (
    <section id="testimonials" className="relative py-24 px-6 overflow-hidden">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-12">
          <p className="font-display text-xs uppercase tracking-[0.4em] text-primary mb-4">
            {t("testi.tag")}
          </p>
          <h2 className="font-display text-4xl md:text-6xl uppercase tracking-wider">
            {t("testi.title1")} <span className="text-gradient-fire">{t("testi.titleAccent")}</span>{" "}
            {t("testi.title2")}
          </h2>
          <div className="mt-8 flex justify-center">
            <button
              type="button"
              onClick={() => setOpen(true)}
              className="inline-flex items-center gap-2 bg-gradient-fire px-8 py-3.5 text-xs font-display uppercase tracking-[0.28em] text-primary-foreground shadow-fire transition-transform hover:scale-[1.03] rounded-sm"
            >
              <PenLine className="h-4 w-4" />
              {t("review.write")}
            </button>
          </div>
        </div>

        <div className="grid md:grid-cols-3 gap-6">
          {cards.map((item) => (
            <figure
              key={item.key}
              className="relative bg-card border border-border p-8 hover:border-primary transition-colors glow-fire-hover"
            >
              <Quote className="absolute -top-4 ltr:-left-2 rtl:-right-2 rtl:scale-x-[-1] h-10 w-10 text-primary/30" />
              <div className="flex gap-1 mb-4">
                {[...Array(5)].map((_, i) => (
                  <Star
                    key={i}
                    className={cn(
                      "h-4 w-4",
                      i < item.rating ? "fill-primary text-primary" : "text-muted-foreground/40",
                    )}
                  />
                ))}
              </div>
              <blockquote className="text-foreground/90 leading-relaxed mb-6">
                “{item.quote}”
              </blockquote>
              <figcaption>
                <p className="font-display uppercase tracking-wider text-primary">{item.name}</p>
                {item.role && (
                  <p className="text-xs text-muted-foreground uppercase tracking-widest">
                    {item.role}
                  </p>
                )}
              </figcaption>
            </figure>
          ))}
        </div>
      </div>

      <Dialog open={open} onOpenChange={setOpen}>
        <DialogContent className="max-w-md border-border bg-card">
          <DialogHeader>
            <DialogTitle className="font-display uppercase tracking-wider text-lg">
              {t("review.title")}
            </DialogTitle>
            <DialogDescription className="text-xs">{t("review.description")}</DialogDescription>
          </DialogHeader>
          <form onSubmit={send} className="space-y-4">
            <div className="grid sm:grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label htmlFor="rev-name">{t("review.name")}</Label>
                <Input id="rev-name" value={name} onChange={(e) => setName(e.target.value)} maxLength={80} />
                {errors.name && <p className="text-xs text-destructive">{errors.name}</p>}
              </div>
              <div className="space-y-2">
                <Label htmlFor="rev-company">{t("review.company")}</Label>
                <Input
                  id="rev-company"
                  value={company}
                  onChange={(e) => setCompany(e.target.value)}
                  maxLength={120}
                />
              </div>
            </div>
            <div className="space-y-2">
              <Label>{t("review.rating")}</Label>
              <div className="flex gap-2">
                {[1, 2, 3, 4, 5].map((n) => (
                  <button
                    key={n}
                    type="button"
                    aria-label={`${n}`}
                    onClick={() => setRating(n)}
                    className="p-1"
                  >
                    <Star
                      className={cn(
                        "h-6 w-6 transition-colors",
                        n <= rating ? "fill-primary text-primary" : "text-muted-foreground/50",
                      )}
                    />
                  </button>
                ))}
              </div>
            </div>
            <div className="space-y-2">
              <Label htmlFor="rev-body">{t("review.body")}</Label>
              <Textarea
                id="rev-body"
                value={body}
                onChange={(e) => setBody(e.target.value)}
                rows={4}
                maxLength={1000}
              />
              {errors.body && <p className="text-xs text-destructive">{errors.body}</p>}
            </div>
            <button
              type="submit"
              disabled={sending}
              className="w-full flex items-center justify-center gap-2 bg-gradient-fire text-primary-foreground py-3 font-display text-xs uppercase tracking-[0.2em] hover:shadow-fire transition-all disabled:opacity-60 rounded-sm"
            >
              {sending ? <Loader2 className="h-4 w-4 animate-spin" /> : <PenLine className="h-4 w-4" />}
              {t("review.submit")}
            </button>
          </form>
        </DialogContent>
      </Dialog>
    </section>
  );
};
