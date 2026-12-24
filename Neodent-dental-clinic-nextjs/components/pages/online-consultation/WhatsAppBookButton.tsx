import { WhatsAppIcon } from "@/components/ui/WhatsAppIcon";
import { onlineConsultWhatsappUrl } from "@/lib/site-data";
import styles from "./WhatsAppBookButton.module.css";

/* The page's primary action: opens WhatsApp (+91 8143701230) with the
   online-consultation message pre-filled. A plain <a> (not AppButton),
   because it opens a new tab and AppButton has no target/rel props. */
export function WhatsAppBookButton({
  label = "Book on WhatsApp",
  testId,
}: {
  label?: string;
  testId: string;
}) {
  return (
    <a
      className={`button ${styles.whatsapp}`}
      href={onlineConsultWhatsappUrl}
      target="_blank"
      rel="noopener noreferrer"
      data-testid={testId}
    >
      <WhatsAppIcon size={20} />
      {label}
      <span className={styles.vh}> (opens WhatsApp)</span>
    </a>
  );
}
