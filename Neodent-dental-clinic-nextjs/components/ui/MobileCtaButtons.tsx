import { Phone } from "lucide-react";
import { ctaTelPhone, whatsappUrl } from "@/lib/site-data";
import { WhatsAppIcon } from "@/components/ui/WhatsAppIcon";

/* The two buttons inside the fixed mobile bar (.mobile-bar in
   app/globals.css): Call on the left, WhatsApp on the right. The bar
   wrapper stays in each page, so per-page behaviour (the home page's
   data-hidden, the treatments hub's ref) is unchanged. `whatsappHref`
   lets a page point WhatsApp at its own chat (the online consultation
   page uses onlineConsultWhatsappUrl); every other page keeps the
   default. `callHref` does the same for the Call button. */
export function MobileCtaButtons({
  whatsappHref = whatsappUrl,
  callHref = ctaTelPhone,
}: {
  whatsappHref?: string;
  callHref?: string;
} = {}) {
  return (
    <>
      <a
        className="button button-primary"
        href={callHref}
        data-testid="link-mobile-bar-call"
      >
        <Phone size={16} aria-hidden="true" /> Call
      </a>
      <a
        className="button mobile-bar-whatsapp"
        href={whatsappHref}
        target="_blank"
        rel="noopener noreferrer"
        data-testid="link-mobile-bar-whatsapp"
      >
        <WhatsAppIcon size={18} /> WhatsApp
      </a>
    </>
  );
}
