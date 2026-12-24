import Link from "next/link";
import { Check, ChevronDown, Phone } from "lucide-react";
import { Reveal } from "@/components/motion/Reveal";
import { CountUp } from "@/components/motion/CountUp";
import { BranchCards } from "@/components/ui/BranchCards";
import { DoctorsBackdrop } from "@/components/pages/doctors/DoctorsBackdrop";
import { onlineConsultPhone, onlineConsultTelPhone } from "@/lib/site-data";
import {
  CLOSING,
  CONCERNS,
  CONCERNS_HEADING,
  EMERGENCY_NOTE,
  FACTS,
  FAQ_HEADING,
  FEE_NOTE,
  ONLINE_CONSULT_FAQ,
  SCOPE_HEADING,
  SCOPE_ONLINE,
  SCOPE_VISIT,
  STEPS,
  STEPS_HEADING,
  VISIT_HEADING,
} from "@/lib/pages/online-consultation-content";
import { WhatsAppBookButton } from "./WhatsAppBookButton";
import styles from "./OnlineConsultSections.module.css";

/* ------------------------------------------------------------------
   Online consultation -- body sections, in page order. Every string is
   read from lib/pages/online-consultation-content.ts. One h2 per
   section; cards and steps are h3. All copy is server-rendered; Reveal
   and CountUp only animate text that is already in the HTML, and the
   FAQ uses native <details>.

   The visual language is the one the treatment and doctors pages use:
   line eyebrows, serif chapter titles with a red italic closing line,
   paper cards with the red dash, the soft red strip, the charcoal card
   with the 56px corner, and the red timeline for the steps.
   ------------------------------------------------------------------ */

type Heading = {
  eyebrow: string;
  title: string;
  accent: string;
  plain?: boolean;
  lede?: string;
};

function SectionHead({ id, heading }: { id: string; heading: Heading }) {
  const { eyebrow, title, accent, plain, lede } = heading;
  return (
    <Reveal as="header" className={styles.head}>
      <p className={styles.eyebrow}>{eyebrow}</p>
      <h2 id={id} className={styles.title}>
        <span>{title}</span>{" "}
        <span className={plain ? styles.plainAccent : styles.accent}>{accent}</span>
      </h2>
      {lede ? <p className={styles.lede}>{lede}</p> : null}
    </Reveal>
  );
}

/* S1 -- fact strip under the header (the /doctors strip). */
export function OnlineConsultFacts() {
  return (
    <section className={styles.factsBand} aria-label="The online consultation at a glance">
      <div className={styles.container}>
        <Reveal as="ul" stagger={80} className={styles.facts}>
          {FACTS.map((fact) => (
            <li className={styles.fact} key={fact.key}>
              <span className={styles.factValue}>
                {"text" in fact ? fact.text : <CountUp to={fact.to} suffix={fact.suffix} />}
              </span>
              <span className={styles.factLabel}>{fact.label}</span>
            </li>
          ))}
        </Reveal>
      </div>
    </section>
  );
}

/* S2 -- ivory: what you can consult about. */
export function OnlineConsultConcerns() {
  return (
    <section className={`${styles.section} ${styles.ivory}`} aria-labelledby="oc-concerns-title">
      <div className={styles.container}>
        <SectionHead id="oc-concerns-title" heading={CONCERNS_HEADING} />
        <Reveal as="ul" stagger={60} className={styles.concerns}>
          {CONCERNS.map((item) => (
            <li key={item.title} className={styles.concern}>
              <h3 className={styles.concernTitle}>{item.title}</h3>
              <p className={styles.concernText}>{item.text}</p>
            </li>
          ))}
        </Reveal>
      </div>
    </section>
  );
}

/* S3 -- beige: what the video call covers, what needs a visit. */
export function OnlineConsultScope() {
  return (
    <section className={`${styles.section} ${styles.beige}`} aria-labelledby="oc-scope-title">
      <div className={styles.container}>
        <SectionHead id="oc-scope-title" heading={SCOPE_HEADING} />
        <Reveal className={styles.scope} stagger={100}>
          <div className={`${styles.scopeCard} ${styles.scopeOnline}`}>
            <h3 className={styles.scopeTitle}>{SCOPE_ONLINE.title}</h3>
            <ul className={styles.scopeList}>
              {SCOPE_ONLINE.items.map((item) => (
                <li key={item}>
                  <Check size={18} strokeWidth={2.4} aria-hidden="true" className={styles.iconOk} />
                  {item}
                </li>
              ))}
            </ul>
          </div>
          <div className={`${styles.scopeCard} ${styles.scopeVisit}`}>
            <h3 className={styles.scopeTitle}>{SCOPE_VISIT.title}</h3>
            <ul className={`${styles.scopeList} ${styles.dashList}`}>
              {SCOPE_VISIT.items.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
            <p className={styles.scopeLink}>
              See all{" "}
              <Link href="/treatments" className={styles.inline}>
                treatments at Neodent
              </Link>
              .
            </p>
          </div>
        </Reveal>
        <Reveal
          as="aside"
          className={styles.emergency}
          aria-label="When not to wait for a video call"
          delay={120}
        >
          <p>
            <strong>{EMERGENCY_NOTE.title}</strong> {EMERGENCY_NOTE.text}{" "}
            <a href={onlineConsultTelPhone} className={styles.inline}>
              Call {onlineConsultPhone}
            </a>
            .
          </p>
        </Reveal>
      </div>
    </section>
  );
}

/* S4 -- dark: how it works, on the red timeline. */
export function OnlineConsultSteps() {
  return (
    <section className={`${styles.section} ${styles.dark}`} aria-labelledby="oc-steps-title">
      <DoctorsBackdrop />
      <div className={styles.container}>
        <SectionHead id="oc-steps-title" heading={STEPS_HEADING} />
        <Reveal as="ol" stagger={90} className={styles.steps}>
          {STEPS.map((step, index) => (
            <li key={step.title} className={styles.step}>
              <span className={styles.stepDot} aria-hidden="true" />
              <span className={styles.stepNo} aria-hidden="true">
                {String(index + 1).padStart(2, "0")}
              </span>
              <h3 className={styles.stepTitle}>{step.title}</h3>
              <p className={styles.stepText}>{step.text}</p>
            </li>
          ))}
        </Reveal>
        <Reveal className={styles.stepsAction} delay={120}>
          <WhatsAppBookButton testId="link-online-consult-whatsapp-steps" />
          <p className={styles.noteDark}>{FEE_NOTE}</p>
        </Reveal>
      </div>
    </section>
  );
}

/* S5 -- ivory: FAQ. Same array as the FAQPage JSON-LD. */
export function OnlineConsultFaq() {
  return (
    <section className={`${styles.section} ${styles.ivory}`} aria-labelledby="oc-faq-title">
      <div className={`${styles.container} ${styles.faqWrap}`}>
        <div className={styles.faqAside}>
          <SectionHead id="oc-faq-title" heading={FAQ_HEADING} />
        </div>
        <Reveal className={styles.faq} stagger={60}>
          {ONLINE_CONSULT_FAQ.map((item, index) => (
            <details key={item.question} className={styles.faqItem} open={index === 0}>
              <summary className={styles.faqQ}>
                <h3 className={styles.faqQText}>{item.question}</h3>
                <ChevronDown size={20} aria-hidden="true" className={styles.faqIcon} />
              </summary>
              <p className={styles.faqA}>{item.answer}</p>
            </details>
          ))}
        </Reveal>
      </div>
    </section>
  );
}

/* S6 -- beige: both branches for people who would rather visit. */
export function OnlineConsultVisit() {
  return (
    <section
      className={`${styles.section} ${styles.beige}`}
      id="visit"
      aria-labelledby="oc-visit-title"
    >
      <div className={styles.container}>
        <SectionHead id="oc-visit-title" heading={VISIT_HEADING} />
        <Reveal className={styles.branches} delay={80}>
          <BranchCards
            tone="light"
            detailsHref={{ nampally: "/clinic/nampally", mehdipatnam: "/clinic/mehdipatnam" }}
          />
        </Reveal>
      </div>
    </section>
  );
}

/* S7 -- dark: closing action. */
export function OnlineConsultClosing() {
  return (
    <section className={`${styles.section} ${styles.dark}`} aria-labelledby="oc-closing-title">
      <DoctorsBackdrop />
      <Reveal className={`${styles.container} ${styles.closing}`}>
        <h2 id="oc-closing-title" className={styles.title}>
          <span>{CLOSING.title}</span>{" "}
          <span className={styles.accent}>{CLOSING.accent}</span>
        </h2>
        <p className={styles.closingText}>{CLOSING.text}</p>
        <div className={styles.closingActions}>
          <WhatsAppBookButton testId="link-online-consult-whatsapp-closing" />
          <a
            className={`button button-ghost ${styles.callDark}`}
            href={onlineConsultTelPhone}
            data-testid="link-online-consult-call-closing"
          >
            <Phone size={16} aria-hidden="true" />
            Call {onlineConsultPhone}
          </a>
        </div>
        <p className={styles.noteDark}>{FEE_NOTE}</p>
      </Reveal>
    </section>
  );
}
