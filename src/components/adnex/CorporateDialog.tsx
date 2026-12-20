import { Mail, MapPin, MessageCircle, Phone } from "lucide-react";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { EcosystemLinks } from "@/components/adnex/EcosystemLinks";
import { CORPORATE } from "@/lib/corporate";
import { waLink } from "@/lib/contact";
import { useLanguage } from "@/contexts/LanguageContext";

export type CorporateDialogView = "about" | "privacy" | "terms" | "contact" | null;

interface CorporateDialogProps {
  view: CorporateDialogView;
  onClose: () => void;
}

const LegalFields = () => {
  const { t } = useLanguage();

  return (
    <dl className="grid gap-3 sm:grid-cols-2">
      {[
        ["legal.parent", CORPORATE.legalName],
        ["legal.cr", CORPORATE.crNumber],
        ["legal.tax", CORPORATE.taxID],
        ["legal.license", CORPORATE.mociipLicense],
        ["legal.import", CORPORATE.importCode],
        ["legal.hq", CORPORATE.headquarters],
      ].map(([label, value]) => (
        <div key={label} className="border border-border/60 bg-card/50 p-3">
          <dt className="text-[11px] font-display uppercase tracking-wider text-primary">{t(label)}</dt>
          <dd className="mt-1 text-sm leading-relaxed text-foreground" dir="auto">{value}</dd>
        </div>
      ))}
    </dl>
  );
};

export const CorporateDialog = ({ view, onClose }: CorporateDialogProps) => {
  const { t } = useLanguage();
  const activeView = view ?? "about";
  const title = t(`${activeView}.dialogTitle`);
  const description = t(`${activeView}.dialogDescription`);

  return (
    <Dialog open={view !== null} onOpenChange={(open) => !open && onClose()}>
      <DialogContent className="max-h-[88dvh] max-w-3xl overflow-y-auto border-primary/40 p-5 sm:p-6">
        <DialogHeader className="pe-8 text-start">
          <DialogTitle className="font-display text-xl uppercase tracking-wider text-gradient-fire sm:text-2xl">
            {title}
          </DialogTitle>
          <DialogDescription className="leading-relaxed">{description}</DialogDescription>
        </DialogHeader>

        <p className="border-y border-border/60 py-3 text-xs leading-relaxed text-muted-foreground" dir="auto">
          {t("legal.operatingEntity")}: <span className="text-foreground">{CORPORATE.legalName}</span>
          {" · "}CR {CORPORATE.crNumber}
        </p>

        {activeView === "about" && (
          <div className="space-y-6">
            <LegalFields />
            <div>
              <h3 className="mb-3 font-display text-sm uppercase tracking-widest text-primary">
                {t("footer.ecosystem")}
              </h3>
              <EcosystemLinks />
            </div>
          </div>
        )}

        {activeView === "privacy" && (
          <div className="space-y-4 text-sm leading-relaxed text-muted-foreground">
            <p>{t("privacy.body1")}</p>
            <p>{t("privacy.body2")}</p>
            <p>{t("privacy.body3")}</p>
          </div>
        )}

        {activeView === "terms" && (
          <div className="space-y-4 text-sm leading-relaxed text-muted-foreground">
            <p>{t("terms.body1")}</p>
            <p>{t("terms.body2")}</p>
            <p>{t("terms.body3")}</p>
          </div>
        )}

        {activeView === "contact" && (
          <div className="grid gap-3 sm:grid-cols-2">
            <a href={`tel:${CORPORATE.phone.replace(/\s/g, "")}`} className="flex items-center gap-3 border border-border/60 bg-card/50 p-4 hover:border-primary">
              <Phone className="h-5 w-5 shrink-0 text-primary" />
              <span><span className="block text-xs text-muted-foreground">{t("contact.phone")}</span><span dir="ltr">{CORPORATE.phone}</span></span>
            </a>
            <a href={`tel:${CORPORATE.businessPhone.replace(/\s/g, "")}`} className="flex items-center gap-3 border border-border/60 bg-card/50 p-4 hover:border-primary">
              <Phone className="h-5 w-5 shrink-0 text-primary" />
              <span><span className="block text-xs text-muted-foreground">{t("contact.businessDesk")}</span><span dir="ltr">{CORPORATE.businessPhone}</span></span>
            </a>
            <a href={`mailto:${CORPORATE.email}`} className="flex items-center gap-3 border border-border/60 bg-card/50 p-4 hover:border-primary">
              <Mail className="h-5 w-5 shrink-0 text-primary" />
              <span className="min-w-0 break-all">{CORPORATE.email}</span>
            </a>
            <a href={`mailto:${CORPORATE.supportEmail}`} className="flex items-center gap-3 border border-border/60 bg-card/50 p-4 hover:border-primary">
              <Mail className="h-5 w-5 shrink-0 text-primary" />
              <span className="min-w-0 break-all">{CORPORATE.supportEmail}</span>
            </a>
            <div className="flex items-center gap-3 border border-border/60 bg-card/50 p-4 sm:col-span-2">
              <MapPin className="h-5 w-5 shrink-0 text-primary" />
              <span>{CORPORATE.headquarters}</span>
            </div>
            <a
              href={waLink(t("common.whatsappGeneric"))}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center justify-center gap-2 border border-primary px-4 py-3 font-display text-xs uppercase tracking-widest text-primary hover:bg-primary hover:text-primary-foreground sm:col-span-2"
            >
              <MessageCircle className="h-4 w-4" />
              {t("contact.chat")}
            </a>
          </div>
        )}
      </DialogContent>
    </Dialog>
  );
};

export default CorporateDialog;
