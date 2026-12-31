import { Reveal } from "@/components/motion/Reveal";
import { SIRAJ_PHILOSOPHY } from "@/lib/pages/dr-siraj-content";
import styles from "./PhilosophyCard.module.css";

/* ------------------------------------------------------------------
   PhilosophyCard -- fork of the Dr. Miftah seam card (text only). It
   renders a zero-height wrapper in normal flow; the card sits on the
   boundary between the profile index and the biography, which reserve
   room with the --seam-pad-*-text tokens from app/globals.css.

   Difference from Dr. Miftah's card: this is a statement in Neodent's
   voice, not a quotation -- no quotation marks, no <blockquote>, no
   <cite>. No direct quote from Dr. Siraj exists on the site. The
   sentence is one contiguous string in the DOM:
   "The patient conversation comes before the procedure."
   ------------------------------------------------------------------ */

export function PhilosophyCard() {
  return (
    <div className={styles.seam}>
      <div className={styles.stage}>
        <Reveal as="section" className={styles.card} aria-label="Clinical philosophy">
          <div className={styles.surface} aria-hidden="true" />
          <div className={styles.copy}>
            <p className={styles.label}>{SIRAJ_PHILOSOPHY.label.toUpperCase()}</p>
            <p className={styles.statement}>
              <span className={styles.lead}>{SIRAJ_PHILOSOPHY.lead}</span>{" "}
              <span className={styles.emphasis}>{SIRAJ_PHILOSOPHY.accent}</span>
            </p>
          </div>
        </Reveal>
      </div>
    </div>
  );
}
