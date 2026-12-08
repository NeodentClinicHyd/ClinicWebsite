import { whatsappPhone, whatsappUrl } from "@/lib/site-data";
import { WhatsAppIcon } from "@/components/ui/WhatsAppIcon";

export function FloatingCta() {
  return (
    <div className="floating-cta" aria-label="Neodent contact actions">
      <a
        className="floating-cta-icon floating-cta-whatsapp"
        href={whatsappUrl}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Chat with Neodent on WhatsApp"
        data-testid="link-floating-whatsapp"
      >
        <WhatsAppIcon />
        <span className="floating-cta-tooltip">WhatsApp {whatsappPhone}</span>
      </a>
    </div>
  );
}
