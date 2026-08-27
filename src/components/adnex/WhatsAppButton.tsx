import { forwardRef } from "react";
import { MessageCircle } from "lucide-react";
import { CONTACT, waLink } from "@/lib/contact";

export const WhatsAppButton = forwardRef<HTMLAnchorElement>((_props, ref) => (
  <a
    ref={ref}
    href={waLink("Hello ADNEX, I'd like more information.")}
    target="_blank"
    rel="noopener noreferrer"
    aria-label={`Chat with ADNEX on WhatsApp ${CONTACT.whatsappDisplay}`}
    className="fixed bottom-6 ltr:right-6 rtl:left-6 z-50 flex items-center justify-center h-14 w-14 rounded-full bg-gradient-fire text-primary-foreground shadow-fire glow-fire-hover hover:scale-110 transition-transform"
  >
    <MessageCircle className="h-7 w-7" />
    <span className="absolute inset-0 rounded-full bg-primary/40 animate-ping" aria-hidden />
  </a>
));

WhatsAppButton.displayName = "WhatsAppButton";