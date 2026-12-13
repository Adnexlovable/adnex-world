import { MessageCircle, Phone, Mail, MapPin, Instagram, Facebook, Linkedin, Globe } from "lucide-react";
import { COMPANY, CONTACT, SOCIALS, waLink } from "@/lib/contact";
import { MAPS_URL } from "@/lib/site";
import { useLanguage } from "@/contexts/LanguageContext";

const socialIcon = (id: string) => {
  if (id === "instagram") return Instagram;
  if (id === "facebook") return Facebook;
  if (id === "linkedin") return Linkedin;
  return Globe;
};


export const ContactSection = () => {
  const { t } = useLanguage();
  return (
    <section id="contact" className="relative py-24 px-6 border-t border-border overflow-hidden">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-16">
          <p className="font-display text-xs uppercase tracking-[0.4em] text-primary mb-4">
            {t("contact.tag")}
          </p>
          <h2 className="font-display text-4xl md:text-6xl uppercase tracking-wider">
            {t("contact.title")} <span className="text-gradient-fire">{t("contact.us")}</span>
          </h2>
          <p className="text-muted-foreground mt-4 max-w-2xl mx-auto">{t("contact.intro")}</p>
          <p className="mt-3 text-sm text-foreground">{COMPANY.legalName}</p>
        </div>

        <div className="grid lg:grid-cols-2 gap-8">
          <div className="space-y-4">
            <a
              href={waLink(t("contact.waMessage"))}
              target="_blank"
              rel="noopener noreferrer"
              className="group flex items-center gap-5 border border-border bg-card p-6 hover:border-primary hover:shadow-fire transition-all"
            >
              <div className="h-14 w-14 flex items-center justify-center bg-gradient-fire shrink-0">
                <MessageCircle className="h-6 w-6 text-primary-foreground" />
              </div>
              <div className="min-w-0">
                <p className="font-display text-xs uppercase tracking-[0.3em] text-muted-foreground">
                  {t("contact.whatsapp")}
                </p>
                <p className="font-display text-xl text-foreground group-hover:text-primary transition-colors truncate">
                  <span dir="ltr">{CONTACT.whatsappDisplay}</span>
                </p>
              </div>
            </a>

            <a
              href={`tel:${CONTACT.phone.replace(/\s/g, "")}`}
              className="group flex items-center gap-5 border border-border bg-card p-6 hover:border-primary hover:shadow-fire transition-all"
            >
              <div className="h-14 w-14 flex items-center justify-center bg-secondary border border-primary/40 shrink-0">
                <Phone className="h-6 w-6 text-primary" />
              </div>
              <div className="min-w-0">
                <p className="font-display text-xs uppercase tracking-[0.3em] text-muted-foreground">
                  {t("contact.phone")}
                </p>
                <p className="font-display text-xl text-foreground group-hover:text-primary transition-colors truncate">
                  <span dir="ltr">{CONTACT.phone}</span>
                </p>
              </div>
            </a>

            <a
              href={`mailto:${CONTACT.email}`}
              className="group flex items-center gap-5 border border-border bg-card p-6 hover:border-primary hover:shadow-fire transition-all"
            >
              <div className="h-14 w-14 flex items-center justify-center bg-secondary border border-primary/40 shrink-0">
                <Mail className="h-6 w-6 text-primary" />
              </div>
              <div className="min-w-0">
                <p className="font-display text-xs uppercase tracking-[0.3em] text-muted-foreground">
                  {t("contact.email")}
                </p>
                <p className="font-display text-base md:text-xl text-foreground group-hover:text-primary transition-colors truncate">
                  <span dir="ltr">{CONTACT.email}</span>
                </p>
              </div>
            </a>

            <div className="flex items-center gap-5 border border-border bg-card p-6">
              <div className="h-14 w-14 flex items-center justify-center bg-secondary border border-primary/40 shrink-0">
                <MapPin className="h-6 w-6 text-primary" />
              </div>
              <div className="min-w-0">
                <p className="font-display text-xs uppercase tracking-[0.3em] text-muted-foreground">
                  {t("contact.location")}
                </p>
                <p className="font-display text-xl text-foreground">{CONTACT.address}</p>
                <a href={MAPS_URL} target="_blank" rel="noopener noreferrer" className="mt-1 inline-block text-sm text-primary underline-offset-4 hover:underline">
                  {t("contact.openMaps")}
                </a>
              </div>
            </div>

            <div className="flex items-center gap-5 border border-border bg-card p-6">
              <div className="min-w-0">
                <p className="font-display text-xs uppercase tracking-[0.3em] text-muted-foreground">{t("contact.hours")}</p>
                <p className="font-display text-xl text-foreground">{t("contact.hoursValue")}</p>
              </div>
            </div>
          </div>

          <div className="border border-primary/40 overflow-hidden glow-fire min-h-[400px] lg:min-h-full">
            <iframe
              title={t("contact.mapTitle")}
              src={CONTACT.mapEmbed}
              className="w-full h-full min-h-[400px] grayscale-[40%] contrast-110"
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            />
          </div>

          <div className="lg:col-span-2 flex flex-wrap items-center justify-center gap-3 pt-2">
            {SOCIALS.map((s) => {
              const Icon = socialIcon(s.id);
              return (
                <a
                  key={s.id}
                  href={s.url}
                  target="_blank"
                  rel="me noopener noreferrer"
                  aria-label={`ADNEX on ${s.label}`}
                  title={s.label}
                  className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-border text-muted-foreground hover:border-primary hover:text-primary transition-all"
                >
                  <Icon className="h-4 w-4" />
                </a>
              );
            })}
            <a
              href={waLink(t("common.whatsappGeneric"))}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Chat with ADNEX on WhatsApp"
              className="inline-flex h-11 items-center gap-2 rounded-full border border-primary px-4 text-xs font-display uppercase tracking-widest text-primary hover:bg-primary hover:text-primary-foreground transition-all"
            >
              <MessageCircle className="h-4 w-4" /> WhatsApp
            </a>
          </div>
        </div>

      </div>
    </section>
  );
};