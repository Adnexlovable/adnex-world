import { useState } from "react";
import { Instagram, Facebook, Linkedin, Globe, MessageCircle } from "lucide-react";
import { CONTACT, SOCIALS, waLink } from "@/lib/contact";
import { CORPORATE } from "@/lib/corporate";
import { useLanguage } from "@/contexts/LanguageContext";
import { CorporateDialog, type CorporateDialogView } from "@/components/adnex/CorporateDialog";
import { LocaleLink as Link } from "@/components/LocaleLink";

const iconFor = (id: string) => {
  if (id === "instagram") return Instagram;
  if (id === "facebook") return Facebook;
  if (id === "linkedin") return Linkedin;
  return Globe;
};

export const Footer = () => {
  const { t, lang } = useLanguage();
  const [dialog, setDialog] = useState<CorporateDialogView>(null);

  const legalLinks: { view: Exclude<CorporateDialogView, null>; label: string }[] = [
    { view: "about", label: t("footer.aboutLegal") },
    { view: "privacy", label: t("footer.privacy") },
    { view: "terms", label: t("footer.terms") },
    { view: "contact", label: t("footer.contactSupport") },
  ];

  return (
    <footer className="surface-dark relative border-t border-white/10 bg-[#0B0E11] px-4 py-12 sm:px-6">
      <div className="mx-auto max-w-6xl">
        <div className="grid gap-10 lg:grid-cols-[1.1fr_0.9fr] lg:gap-14">
          <div className="text-center lg:text-start">
            <p className="font-display text-2xl tracking-[0.18em] text-primary">ADNEX</p>
            <p className="mt-2 text-xs uppercase tracking-widest text-muted-foreground">
              {CORPORATE.legalName}
            </p>
            <p className="mx-auto mt-4 max-w-md text-sm leading-relaxed text-muted-foreground lg:mx-0">
              {t("footer.tagline")}
            </p>

            <div className="mt-6 flex flex-wrap items-center justify-center gap-3 lg:justify-start">
              {SOCIALS.map((social) => {
                const Icon = iconFor(social.id);
                return (
                  <a
                    key={social.id}
                    href={social.url}
                    target="_blank"
                    rel="me noopener noreferrer"
                    aria-label={social.label}
                    className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-border text-muted-foreground transition-all hover:border-primary hover:text-primary"
                  >
                    <Icon className="h-4 w-4" />
                  </a>
                );
              })}
              <a
                href={waLink(t("common.whatsappGeneric"))}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex h-10 items-center gap-2 rounded-full border border-primary px-4 text-xs font-display uppercase tracking-widest text-primary transition-all hover:bg-primary hover:text-primary-foreground"
              >
                <MessageCircle className="h-4 w-4" />
                <span dir="ltr">{CONTACT.whatsappDisplay}</span>
              </a>
            </div>
          </div>

          <nav aria-label={lang === "ar" ? "روابط المعدات" : "Machinery links"} className="grid grid-cols-2 gap-3 text-sm">
            <Link to="/machinery" className="text-muted-foreground hover:text-primary">{t("nav.machinery")}</Link>
            <Link to="/spare-parts" className="text-muted-foreground hover:text-primary">{t("nav.spareParts")}</Link>
            <Link to="/cars" className="text-muted-foreground hover:text-primary">{t("nav.cars")}</Link>
            <Link to="/inventory" className="text-muted-foreground hover:text-primary">{lang === "ar" ? "المخزون" : "Inventory"}</Link>
            <Link to="/faq" className="text-muted-foreground hover:text-primary">{lang === "ar" ? "الأسئلة الشائعة" : "FAQ"}</Link>
            <Link to="/invest/vision-2040" className="text-muted-foreground hover:text-primary">Vision 2040</Link>
            <Link to="/#contact" className="text-muted-foreground hover:text-primary">{t("nav.contact")}</Link>
          </nav>
        </div>

        <nav aria-label={t("footer.legalNavigation")} className="mt-10 flex flex-wrap items-center justify-center gap-x-5 gap-y-3 border-t border-border/60 pt-6">
          {legalLinks.map((link) => (
            <button
              key={link.view}
              type="button"
              onClick={() => setDialog(link.view)}
              className="text-xs font-display uppercase tracking-wider text-muted-foreground underline-offset-4 transition-colors hover:text-primary hover:underline"
            >
              {link.label}
            </button>
          ))}
        </nav>

        <div className="mx-auto mt-6 max-w-4xl space-y-2 text-center">
          <p className="text-[11px] leading-relaxed text-muted-foreground">{CORPORATE.headquarters}</p>
          <p className="text-[11px] leading-relaxed text-muted-foreground/80">
            <a className="hover:text-primary" href={`tel:${CONTACT.phone.replace(/\s/g, "")}`} dir="ltr">{CONTACT.phone}</a>
            {" · "}
            <a className="hover:text-primary" href={waLink()} target="_blank" rel="noopener noreferrer">WhatsApp</a>
          </p>
          <p className="pt-2 text-[11px] leading-relaxed text-muted-foreground/70" dir="ltr">
            {CORPORATE.copyright}
          </p>
        </div>
      </div>

      <CorporateDialog view={dialog} onClose={() => setDialog(null)} />
    </footer>
  );
};

export default Footer;
