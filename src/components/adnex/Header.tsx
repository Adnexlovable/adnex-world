import { useEffect, useState } from "react";
import { Menu, X, MessageCircle, Building2 } from "lucide-react";
import { cn } from "@/lib/utils";
import { useLanguage } from "@/contexts/LanguageContext";
import { useLocation } from "react-router-dom";
import { LocaleLink as Link } from "@/components/LocaleLink";
import { waLink } from "@/lib/contact";
import { EcosystemLinks } from "@/components/adnex/EcosystemLinks";
import { CorporateDialog, type CorporateDialogView } from "@/components/adnex/CorporateDialog";

export const Header = () => {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const [corporateDialog, setCorporateDialog] = useState<CorporateDialogView>(null);
  const { t, lang, setLang } = useLanguage();
  const location = useLocation();

  const links = [
    { href: "/#home", label: t("nav.home") },
    { href: "/#about", label: t("nav.about") },
    { href: "/#machinery", label: t("nav.machinery") },
    { href: "/inventory", label: lang === "ar" ? "المخزون" : "Inventory" },
    { href: "/#cars", label: t("nav.cars") },
    { href: "/#spare-parts", label: t("nav.spareParts") },
    { href: "/#investment", label: t("nav.investment") },
    { href: "/invest/vision-2040", label: "Vision 2040" },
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

  useEffect(() => {
    setOpen(false);
  }, [location.pathname]);

  return (
    <>
      <header
        className={cn(
          "fixed top-0 left-0 right-0 z-50 transition-all duration-300 border-b",
          scrolled
            ? "bg-background/95 backdrop-blur-lg border-primary/60 py-3"
            : "bg-transparent border-transparent py-5",
        )}
      >
        <div className="max-w-7xl mx-auto px-6 flex items-center justify-between">
          <Link to="/" className="flex h-10 shrink-0 items-center lg:h-12" aria-label="ADNEX.WORLD Heavy Equipment and Machinery">
            <picture>
              <source srcSet="/adnex-logo.webp" type="image/webp" />
              <img
                src="/adnex-logo.jpg"
                alt="ADNEX.WORLD Heavy Equipment and Machinery"
                width={72}
                height={48}
                className="h-10 w-auto max-h-full object-contain lg:h-12"
              />
            </picture>
          </Link>

          <nav className="hidden lg:flex items-center gap-6">
            {links.map((link) => (
              <Link
                key={link.href}
                to={link.href}
                className="font-display text-xs uppercase tracking-wider text-muted-foreground hover:text-primary transition-colors"
              >
                {link.label}
              </Link>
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
              aria-expanded={open}
            >
              {open ? <X /> : <Menu />}
            </button>
          </div>
        </div>

        {open && (
          <div className="lg:hidden mt-3 max-h-[calc(100dvh-5rem)] overflow-y-auto border-t border-primary/40 bg-background/95 backdrop-blur-lg">
            <nav className="flex flex-col gap-4 p-6">
              {links.map((link) => (
                <Link
                  key={link.href}
                  to={link.href}
                  onClick={() => setOpen(false)}
                  className="font-display text-sm uppercase tracking-wider text-muted-foreground hover:text-primary"
                >
                  {link.label}
                </Link>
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

              <div className="border-t border-border/60 pt-5">
                <div className="mb-3 flex items-center justify-between gap-3">
                  <h2 className="font-display text-xs uppercase tracking-widest text-primary">
                    {t("footer.ecosystem")}
                  </h2>
                  <button
                    type="button"
                    onClick={() => {
                      setOpen(false);
                      setCorporateDialog("about");
                    }}
                    className="inline-flex items-center gap-1.5 text-xs text-muted-foreground hover:text-primary"
                  >
                    <Building2 className="h-3.5 w-3.5" />
                    {t("footer.aboutLegal")}
                  </button>
                </div>
                <EcosystemLinks className="sm:grid-cols-2" onNavigate={() => setOpen(false)} />
              </div>
            </nav>
          </div>
        )}
      </header>

      <CorporateDialog view={corporateDialog} onClose={() => setCorporateDialog(null)} />
    </>
  );
};
