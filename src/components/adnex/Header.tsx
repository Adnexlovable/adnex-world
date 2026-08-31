import { useEffect, useState } from "react";
import { Menu, X, MessageCircle } from "lucide-react";
import { cn } from "@/lib/utils";
import { useLanguage } from "@/contexts/LanguageContext";
import { Link } from "react-router-dom";
import { waLink } from "@/lib/contact";

export const Header = () => {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const { t, lang, setLang } = useLanguage();

  const links = [
    { href: "/#home", label: t("nav.home") },
    { href: "/#about", label: t("nav.about") },
    { href: "/#machinery", label: t("nav.machinery") },
    { href: "/#cars", label: t("nav.cars") },
    { href: "/#spare-parts", label: t("nav.spareParts") },
    { href: "/#investment", label: t("nav.investment") },
    { href: "/#testimonials", label: t("nav.testimonials") },
    { href: "/#contact", label: t("nav.contact") },
  ];

  useEffect(() => {
    let frame = 0;
    let last = window.scrollY > 30;
    setScrolled(last);

    const read = () => {
      frame = 0;
      const next = window.scrollY > 30;
      if (next !== last) {
        last = next;
        setScrolled(next);
      }
    };

    const onScroll = () => {
      if (frame) return;
      frame = window.requestAnimationFrame(read);
    };

    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      window.removeEventListener("scroll", onScroll);
      if (frame) cancelAnimationFrame(frame);
    };
  }, []);

  return (
    <header
      className={cn(
        "fixed top-0 left-0 right-0 z-50 border-b backdrop-blur-md transition-all duration-300",
        // iOS PWA standalone: keep the bar clear of the status bar / dynamic
        // island. Safe-area inset is added on top of the normal padding.
        "pt-[env(safe-area-inset-top,0px)]",
        scrolled
          ? "bg-neutral-950/95 border-primary/60"
          : "bg-neutral-950/70 border-neutral-800/60"
      )}
    >
      <div
        className={cn(
          "max-w-7xl mx-auto px-6 flex items-center justify-between transition-all duration-300",
          scrolled ? "py-3" : "py-4"
        )}
      >

        <Link to="/" className="font-display text-3xl tracking-[0.3em] text-gradient-fire">
          ADNEX
        </Link>

        <nav className="hidden lg:flex items-center gap-6">
          {links.map((l) => (
            <a
              key={l.href}
              href={l.href}
              className="font-display text-xs uppercase tracking-wider text-muted-foreground hover:text-primary transition-colors"
            >
              {l.label}
            </a>
          ))}
          <button
            onClick={() => setLang(lang === "en" ? "ar" : "en")}
            className="font-display text-xs uppercase tracking-wider px-2 py-1 border border-primary/60 text-primary hover:bg-primary hover:text-primary-foreground transition-all"
            aria-label={t("nav.toggleLanguage")}
          >
            {lang === "en" ? "العربية" : "EN"}
          </button>
          <a
            href={waLink(t("common.whatsappGeneric"))}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-2 px-4 py-2 border border-primary text-primary font-display text-xs uppercase tracking-wider hover:bg-primary hover:text-primary-foreground transition-all"
          >
            <MessageCircle className="h-4 w-4" />
            {t("nav.enquire")}
          </a>
        </nav>

        <div className="lg:hidden flex items-center gap-3">
          <button
            onClick={() => setLang(lang === "en" ? "ar" : "en")}
            className="font-display text-xs uppercase px-2 py-1 border border-primary/60 text-primary"
            aria-label={t("nav.toggleLanguage")}
          >
            {lang === "en" ? "ع" : "EN"}
          </button>
          <button
            className="text-foreground"
            onClick={() => setOpen(!open)}
            aria-label={t("nav.toggleMenu")}
          >
            {open ? <X /> : <Menu />}
          </button>
        </div>
      </div>

      {open && (
        <div className="lg:hidden bg-background/98 border-t border-primary/40 mt-3">
          <nav className="flex flex-col p-6 gap-4">
            {links.map((l) => (
              <a
                key={l.href}
                href={l.href}
                onClick={() => setOpen(false)}
                className="font-display text-sm uppercase tracking-wider text-muted-foreground hover:text-primary"
              >
                {l.label}
              </a>
            ))}
            <a
              href={waLink(t("common.whatsappGeneric"))}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => setOpen(false)}
              className="flex items-center gap-2 font-display text-sm uppercase text-primary"
            >
              <MessageCircle className="h-4 w-4" /> {t("nav.enquireWhatsApp")}
            </a>
          </nav>
        </div>
      )}
    </header>
  );
};
