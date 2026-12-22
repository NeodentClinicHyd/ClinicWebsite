"use client";

import { usePathname } from "next/navigation";
import {
  ONLINE_CONSULT_PATH,
  onlineConsultWhatsappPhone,
  onlineConsultWhatsappUrl,
  whatsappPhone,
  whatsappUrl,
} from "@/lib/site-data";
import { WhatsAppIcon } from "@/components/ui/WhatsAppIcon";

/* Sitewide floating WhatsApp button (mounted once in app/layout.tsx).
   On the online consultation page it opens the online-consultation chat
   (+91 9246348485, with its own message), so every WhatsApp button on
   that page goes to the same number. Every other page keeps the
   general WhatsApp line. */
export function FloatingCta() {
  const pathname = usePathname();
  const online = pathname === ONLINE_CONSULT_PATH;
  const href = online ? onlineConsultWhatsappUrl : whatsappUrl;
  const number = online ? onlineConsultWhatsappPhone : whatsappPhone;

  return (
    <div className="floating-cta" aria-label="Neodent contact actions">
      <a
        className="floating-cta-icon floating-cta-whatsapp"
        href={href}
        target="_blank"
        rel="noopener noreferrer"
        aria-label={
          online
            ? "Book an online video consultation on WhatsApp"
            : "Chat with Neodent on WhatsApp"
        }
        data-testid="link-floating-whatsapp"
      >
        <WhatsAppIcon />
        <span className="floating-cta-tooltip">WhatsApp {number}</span>
      </a>
    </div>
  );
}
