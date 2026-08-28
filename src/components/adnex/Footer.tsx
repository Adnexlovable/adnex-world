import { Instagram, Facebook, Linkedin, Globe, MessageCircle } from "lucide-react";
import { COMPANY, CONTACT, SOCIALS, waLink } from "@/lib/contact";
import { useLanguage } from "@/contexts/LanguageContext";

const iconFor = (id: string) => {
  if (id === "instagram") return Instagram;
  if (id === "facebook") return Facebook;
  if (id === "linkedin") return Linkedin;
  return Globe;
};

export const Footer = () => {
  const { t } = useLanguage();

  return (
    <footer className="relative border-t border-border/60 px-6 py-14">
      <div className="max-w-6xl mx-auto text-center">
        <p className="font-display text-2xl tracking-[0.3em] text-gradient-fire mb-3">ADNEX</p>
        <p className="text-sm text-muted-foreground mb-6">{t("footer.tagline")}</p>

        <div className="flex flex-wrap items-center justify-center gap-3 mb-8">
          {SOCIALS.map((s) => {
            const Icon = iconFor(s.id);
            return (
              <a
                key={s.id}
                href={s.url}
                target="_blank"
                rel="me noopener noreferrer"
                aria-label={s.label}
                className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-border text-muted-foreground hover:border-primary hover:text-primary transition-all"
              >
                <Icon className="h-4 w-4" />
              </a>
            );
          })}
          <a
            href={waLink(t("common.whatsappGeneric"))}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 rounded-full border border-primary px-4 h-10 text-xs font-display uppercase tracking-widest text-primary hover:bg-primary hover:text-primary-foreground transition-all"
          >
            <MessageCircle className="h-4 w-4" />
            <span dir="ltr">{CONTACT.whatsappDisplay}</span>
          </a>
        </div>

        <div className="mx-auto max-w-2xl border-t border-border/60 pt-6 space-y-1">
          <p className="text-[11px] leading-relaxed text-muted-foreground/80">
            {COMPANY.legalLine}
          </p>
          <p className="text-[11px] leading-relaxed text-muted-foreground/70">
            {t("footer.license")}
          </p>
          <p className="text-[11px] text-muted-foreground/60 pt-2">
            © {new Date().getFullYear()} ADNEX. {t("footer.rights")}
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
