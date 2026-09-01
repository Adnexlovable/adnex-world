import { useEffect, useState } from "react";
import { MessageCircle, Loader2, ShieldCheck } from "lucide-react";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription } from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { waLink, CONTACT } from "@/lib/contact";
import { cn } from "@/lib/utils";
import { getStoredLead, leadSchema, submitLead, type LeadInput } from "@/lib/leads";
import { toast } from "@/hooks/use-toast";
import { useLanguage } from "@/contexts/LanguageContext";

interface EnquireButtonProps {
  /** Item the visitor is enquiring about — used in the WhatsApp message. */
  subject: string;
  className?: string;
  label?: string;
  variant?: "solid" | "outline";
}

const empty: LeadInput = { name: "", email: "", phone: "", company: "" };

/**
 * Single site-wide B2B call to action. Every enquiry passes through a
 * "Register to Enquire" wall: the lead is stored in the CRM, then the visitor
 * is handed over to WhatsApp with a pre-filled enquiry.
 */
export const EnquireButton = ({
  subject,
  className,
  label,
  variant = "solid",
}: EnquireButtonProps) => {
  const { t } = useLanguage();
  const [open, setOpen] = useState(false);
  const [form, setForm] = useState<LeadInput>(empty);
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [sending, setSending] = useState(false);

  useEffect(() => {
    if (open) {
      setForm(getStoredLead() ?? empty);
      setErrors({});
    }
  }, [open]);

  const set = (key: keyof LeadInput) => (e: React.ChangeEvent<HTMLInputElement>) =>
    setForm((f) => ({ ...f, [key]: e.target.value }));

  const send = async (e: React.FormEvent) => {
    e.preventDefault();
    const parsed = leadSchema.safeParse(form);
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
      await submitLead(parsed.data, subject);
    } catch {
      toast({
        title: t("enquire.errorTitle"),
        description: t("enquire.errorBody"),
        variant: "destructive",
      });
      setSending(false);
      return;
    }

    const lines = [
      `${t("enquire.waIntro")} *${subject}*.`,
      `${t("enquire.waName")}: ${parsed.data.name.trim()}`,
      `${t("enquire.waCompany")}: ${parsed.data.company?.trim() || "—"}`,
      `${t("enquire.waEmail")}: ${parsed.data.email.trim()}`,
      `${t("enquire.waPhone")}: ${parsed.data.phone.trim()}`,
      t("enquire.waClose"),
    ];
    window.open(waLink(lines.join("\n")), "_blank", "noopener,noreferrer");
    setSending(false);
    setOpen(false);
  };

  return (
    <>
      <button
        type="button"
        onClick={() => setOpen(true)}
        className={cn(
          "w-full flex items-center justify-center gap-2 px-4 py-3 font-display text-xs uppercase tracking-[0.18em] transition-all duration-300 rounded-sm",
          variant === "solid"
            ? "bg-gradient-fire text-primary-foreground hover:shadow-fire"
            : "border border-primary text-primary hover:bg-primary hover:text-primary-foreground",
          className,
        )}
      >
        <MessageCircle className="h-4 w-4" />
        {label ?? t("enquire.button")}
      </button>

      <Dialog open={open} onOpenChange={setOpen}>
        <DialogContent className="max-w-md border-border bg-card">
          <DialogHeader>
            <DialogTitle className="font-display uppercase tracking-wider text-lg">
              {t("enquire.title")}
            </DialogTitle>
            <DialogDescription className="text-xs">
              {subject} — {t("enquire.description")}{" "}
              <span dir="ltr">{CONTACT.whatsappDisplay}</span>.
            </DialogDescription>
          </DialogHeader>
          <form onSubmit={send} className="space-y-4">
            <div className="grid sm:grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label htmlFor="enq-name">{t("enquire.name")}</Label>
                <Input id="enq-name" value={form.name} onChange={set("name")} autoComplete="name" placeholder={t("enquire.namePlaceholder")} />
                {errors.name && <p className="text-xs text-destructive">{errors.name}</p>}
              </div>
              <div className="space-y-2">
                <Label htmlFor="enq-company">{t("enquire.company")}</Label>
                <Input
                  id="enq-company"
                  value={form.company ?? ""}
                  onChange={set("company")}
                  autoComplete="organization"
                  placeholder={t("enquire.companyPlaceholder")}
                />
              </div>
            </div>
            <div className="space-y-2">
              <Label htmlFor="enq-email">{t("enquire.email")}</Label>
              <Input
                id="enq-email"
                type="email"
                value={form.email}
                onChange={set("email")}
                autoComplete="email"
                placeholder="you@company.com"
              />
              {errors.email && <p className="text-xs text-destructive">{errors.email}</p>}
            </div>
            <div className="space-y-2">
              <Label htmlFor="enq-phone">{t("enquire.phone")}</Label>
              <Input
                id="enq-phone"
                value={form.phone}
                onChange={set("phone")}
                autoComplete="tel"
                inputMode="tel"
                placeholder="+968 …"
              />
              {errors.phone && <p className="text-xs text-destructive">{errors.phone}</p>}
            </div>
            <button
              type="submit"
              disabled={sending}
              className="w-full flex items-center justify-center gap-2 bg-gradient-fire text-primary-foreground py-3 font-display text-xs uppercase tracking-[0.2em] hover:shadow-fire transition-all disabled:opacity-60"
            >
              {sending ? <Loader2 className="h-4 w-4 animate-spin" /> : <MessageCircle className="h-4 w-4" />}
              {t("enquire.submit")}
            </button>
            <p className="flex items-center justify-center gap-2 text-[10px] uppercase tracking-[0.2em] text-muted-foreground">
              <ShieldCheck className="h-3 w-3" /> {t("enquire.privacy")}
            </p>
          </form>
        </DialogContent>
      </Dialog>
    </>
  );
};

export default EnquireButton;
