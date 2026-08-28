import { useState } from "react";
import { Download, Loader2, MessageCircle, X } from "lucide-react";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { waLink } from "@/lib/contact";
import {
  COUNTRIES,
  VERTICALS,
  partnerSchema,
  partnerWhatsAppMessage,
  submitPartnerApplication,
  type PartnerInput,
} from "@/lib/partnerLeads";

interface Props {
  vertical: string;
  open: boolean;
  /** "apply" = partnership application, "deck" = gated investment deck download. */
  mode?: "apply" | "deck";
  onOpenChange: (open: boolean) => void;
}

export const DECK_URL = "/adnex-investment-deck.pdf";


const blank = (vertical: string): PartnerInput => ({
  full_name: "",
  corporate_title: "",
  company: "",
  country: "Oman",
  email: "",
  whatsapp: "",
  linkedin_url: "",
  vertical,
  message: "",
});

const fieldClass =
  "h-11 w-full rounded-md border border-neutral-700 bg-neutral-900 px-3 text-sm text-foreground";

export function PartnershipDialog({ vertical, open, mode = "apply", onOpenChange }: Props) {
  const [form, setForm] = useState<PartnerInput>(() => blank(vertical));
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [busy, setBusy] = useState(false);
  /** null = follow the form; a string = the user edited the WhatsApp prefill. */
  const [waDraft, setWaDraft] = useState<string | null>(null);

  if (!open) return null;

  const isDeck = mode === "deck";
  const autoMessage = partnerWhatsAppMessage({ ...form, vertical });
  const waMessage = waDraft ?? autoMessage;

  const set = <K extends keyof PartnerInput>(k: K, v: PartnerInput[K]) =>
    setForm((f) => ({ ...f, [k]: v }));

  const submit = async (e: React.FormEvent) => {
    e.preventDefault();
    const parsed = partnerSchema.safeParse({
      ...form,
      vertical,
      message: isDeck && !form.message ? "Requested the ADNEX investment deck." : form.message,
    });
    if (!parsed.success) {
      const next: Record<string, string> = {};
      for (const issue of parsed.error.issues) next[String(issue.path[0])] = issue.message;
      setErrors(next);
      return;
    }
    setErrors({});
    setBusy(true);
    try {
      await submitPartnerApplication(parsed.data);
      if (isDeck) {
        toast.success("Deck unlocked — download starting");
        window.open(DECK_URL, "_blank", "noopener,noreferrer");
      } else {
        toast.success("Application received — opening WhatsApp");
      }
      window.open(waLink(waMessage), "_blank", "noopener,noreferrer");
      onOpenChange(false);
      setForm(blank(vertical));
      setWaDraft(null);
    } catch (err) {
      toast.error(err instanceof Error ? err.message : "Could not submit — please try again");
    } finally {
      setBusy(false);
    }
  };

  const err = (k: string) =>
    errors[k] ? <p className="text-xs text-destructive">{errors[k]}</p> : null;

  return (
    <div className="fixed inset-0 z-[60] bg-black/80 backdrop-blur-sm overflow-y-auto">
      <div className="min-h-screen flex items-start justify-center p-3 sm:p-6">
        <form
          onSubmit={submit}
          className="w-full max-w-lg my-6 rounded-2xl border border-neutral-800 bg-neutral-950 shadow-2xl"
        >

          <div className="flex items-start justify-between gap-4 border-b border-neutral-800 px-5 py-4">
            <div>
              <h3 className="font-display text-lg uppercase tracking-wider text-orange-400">
                {isDeck ? "Download Investment Deck" : "Apply for Partnership"}
              </h3>
              <p className="mt-1 text-xs text-muted-foreground">
                {isDeck ? "Verified access — " : "Institutional vetting — "}
                {vertical}
              </p>
            </div>

            <button
              type="button"
              onClick={() => onOpenChange(false)}
              aria-label="Close"
              className="p-2 rounded hover:bg-neutral-800"
            >
              <X className="h-4 w-4" />
            </button>
          </div>

          <div className="px-5 py-5 space-y-4">
            <div className="grid sm:grid-cols-2 gap-4">
              <div className="space-y-1.5">
                <Label htmlFor="p-name">Full name *</Label>
                <Input
                  id="p-name"
                  value={form.full_name}
                  onChange={(e) => set("full_name", e.target.value)}
                  placeholder="Adnan Al Balushi"
                />
                {err("full_name")}
              </div>
              <div className="space-y-1.5">
                <Label htmlFor="p-title">Corporate title</Label>
                <Input
                  id="p-title"
                  value={form.corporate_title}
                  onChange={(e) => set("corporate_title", e.target.value)}
                  placeholder="Managing Director"
                />
              </div>
            </div>

            <div className="space-y-1.5">
              <Label htmlFor="p-company">Company / investment entity *</Label>
              <Input
                id="p-company"
                value={form.company}
                onChange={(e) => set("company", e.target.value)}
                placeholder="Entity or fund name"
              />
              {err("company")}
            </div>

            <div className="grid sm:grid-cols-2 gap-4">
              <div className="space-y-1.5">
                <Label htmlFor="p-country">Base country *</Label>
                <select
                  id="p-country"
                  value={form.country}
                  onChange={(e) => set("country", e.target.value)}
                  className={fieldClass}
                >
                  {COUNTRIES.map((c) => (
                    <option key={c} value={c}>
                      {c}
                    </option>
                  ))}
                </select>
                {err("country")}
              </div>
              <div className="space-y-1.5">
                <Label htmlFor="p-vertical">Investment vertical</Label>
                <select
                  id="p-vertical"
                  value={vertical}
                  disabled
                  className={`${fieldClass} opacity-80`}
                >
                  {VERTICALS.map((v) => (
                    <option key={v} value={v}>
                      {v}
                    </option>
                  ))}
                </select>
              </div>
            </div>

            <div className="grid sm:grid-cols-2 gap-4">
              <div className="space-y-1.5">
                <Label htmlFor="p-email">Corporate email *</Label>
                <Input
                  id="p-email"
                  type="email"
                  inputMode="email"
                  value={form.email}
                  onChange={(e) => set("email", e.target.value)}
                  placeholder="you@company.com"
                />
                {err("email")}
              </div>
              <div className="space-y-1.5">
                <Label htmlFor="p-wa">WhatsApp business number *</Label>
                <Input
                  id="p-wa"
                  type="tel"
                  inputMode="tel"
                  value={form.whatsapp}
                  onChange={(e) => set("whatsapp", e.target.value)}
                  placeholder="+968 ..."
                />
                {err("whatsapp")}
              </div>
            </div>

            <div className="space-y-1.5">
              <Label htmlFor="p-li">LinkedIn profile (recommended)</Label>
              <Input
                id="p-li"
                value={form.linkedin_url}
                onChange={(e) => set("linkedin_url", e.target.value)}
                placeholder="https://www.linkedin.com/in/…"
              />
              {err("linkedin_url")}
              <p className="text-[11px] text-muted-foreground">
                Used for institutional vetting — speeds up qualification considerably.
              </p>
            </div>

            <div className="space-y-1.5">
              <Label htmlFor="p-msg">Brief on your objective</Label>
              <Textarea
                id="p-msg"
                rows={3}
                value={form.message}
                onChange={(e) => set("message", e.target.value)}
                placeholder="Ticket size, timeline, equipment classes or vehicle segments of interest…"
              />
            </div>

            <div className="space-y-1.5 rounded-lg border border-neutral-800 bg-neutral-900/60 p-4">
              <div className="flex items-center justify-between gap-3">
                <Label htmlFor="p-wa-preview">WhatsApp message preview</Label>
                {waDraft !== null && (
                  <button
                    type="button"
                    onClick={() => setWaDraft(null)}
                    className="text-[11px] uppercase tracking-wider text-primary hover:underline"
                  >
                    Reset
                  </button>
                )}
              </div>
              <Textarea
                id="p-wa-preview"
                rows={5}
                value={waMessage}
                onChange={(e) => setWaDraft(e.target.value)}
                className="text-xs"
              />
              <p className="text-[11px] text-muted-foreground">
                This is exactly what will be sent to the ADNEX desk — edit it freely before
                submitting.
              </p>
            </div>
          </div>

          <div className="flex flex-col-reverse sm:flex-row items-stretch sm:items-center justify-end gap-2 border-t border-neutral-800 px-5 py-4">
            <Button type="button" variant="outline" onClick={() => onOpenChange(false)}>
              Cancel
            </Button>
            <Button type="submit" disabled={busy} className="gap-2">
              {busy ? (
                <Loader2 className="h-4 w-4 animate-spin" />
              ) : isDeck ? (
                <Download className="h-4 w-4" />
              ) : (
                <MessageCircle className="h-4 w-4" />
              )}
              {isDeck ? "Get the deck" : "Submit & open WhatsApp"}
            </Button>
          </div>

        </form>
      </div>
    </div>
  );
}
