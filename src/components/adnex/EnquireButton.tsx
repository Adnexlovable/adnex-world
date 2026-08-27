import { useState } from "react";
import { MessageCircle, Loader2 } from "lucide-react";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription } from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { waLink, CONTACT } from "@/lib/contact";
import { cn } from "@/lib/utils";

interface EnquireButtonProps {
  /** Item the visitor is enquiring about — used in the WhatsApp message. */
  subject: string;
  className?: string;
  label?: string;
  variant?: "solid" | "outline";
}

/**
 * Single site-wide B2B call to action. Opens a short lead-capture dialog and
 * then hands the visitor over to WhatsApp with a pre-filled enquiry.
 */
export const EnquireButton = ({
  subject,
  className,
  label = "Enquire on WhatsApp",
  variant = "solid",
}: EnquireButtonProps) => {
  const [open, setOpen] = useState(false);
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [sending, setSending] = useState(false);

  const send = (e: React.FormEvent) => {
    e.preventDefault();
    setSending(true);
    const lines = [
      `Hello ADNEX, I would like to enquire about: *${subject}*.`,
      name.trim() ? `Name: ${name.trim()}` : "",
      phone.trim() ? `Contact: ${phone.trim()}` : "",
      "Please share availability, specifications and pricing.",
    ].filter(Boolean);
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
        {label}
      </button>

      <Dialog open={open} onOpenChange={setOpen}>
        <DialogContent className="max-w-sm border-border bg-card">
          <DialogHeader>
            <DialogTitle className="font-display uppercase tracking-wider text-lg">
              Request a Quotation
            </DialogTitle>
            <DialogDescription className="text-xs">
              {subject} — we reply on WhatsApp {CONTACT.whatsappDisplay}.
            </DialogDescription>
          </DialogHeader>
          <form onSubmit={send} className="space-y-4">
            <div className="space-y-2">
              <Label htmlFor="enq-name">Your name</Label>
              <Input
                id="enq-name"
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="Full name"
                autoComplete="name"
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="enq-phone">Phone / WhatsApp</Label>
              <Input
                id="enq-phone"
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                placeholder="+968 …"
                autoComplete="tel"
                inputMode="tel"
              />
            </div>
            <button
              type="submit"
              disabled={sending}
              className="w-full flex items-center justify-center gap-2 bg-gradient-fire text-primary-foreground py-3 font-display text-xs uppercase tracking-[0.2em] hover:shadow-fire transition-all"
            >
              {sending ? <Loader2 className="h-4 w-4 animate-spin" /> : <MessageCircle className="h-4 w-4" />}
              Continue on WhatsApp
            </button>
          </form>
        </DialogContent>
      </Dialog>
    </>
  );
};

export default EnquireButton;
