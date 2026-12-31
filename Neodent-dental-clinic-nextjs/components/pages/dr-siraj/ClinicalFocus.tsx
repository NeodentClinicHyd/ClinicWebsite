"use client";

import { useRef } from "react";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { Reveal } from "@/components/motion/Reveal";
import { ESTABLISHED_YEAR } from "@/lib/site-data";
import { featuredTreatmentTitle } from "@/lib/featured-treatment-catalog";
import { DrSirajBackdrop } from "./DrSirajBackdrop";
import { SectionHead } from "./SectionHead";
import { SwipeDots } from "./SwipeDots";
import { SPEC_FIGURES } from "./SpecFigures";
import type { SpecFigureKey } from "./SpecFigures";
import styles from "./ClinicalFocus.module.css";

/* ------------------------------------------------------------------
   Clinical focus (fork of the Dr. Miftah Specialisation band). Dark.
   Three glass cards for the disciplines of his specialist training,
   with the same illustrations. No patient-case evidence, dossier dialog
   or case story: none is attributed to him on the site. Card copy is
   text already published on the site (AboutFounder and the treatment
   descriptions). These are his qualifications, never a split of cases:
   every Neodent doctor treats all dental concerns (owner, 30 Oct 2026).
   Three across from 1024 px, a swipe row with progress dots below 768.
   ------------------------------------------------------------------ */

const FOCUS_CARDS: {
  id: string;
  figure: SpecFigureKey;
  title: string;
  sub: string;
  copy: string;
  href: string;
  linkText: string;
}[] = [
  {
    id: "prosthodontics",
    figure: "smile",
    title: "PROSTHODONTICS",
    sub: "Restoring and replacing teeth",
    copy: "The reconstruction and replacement of teeth: crowns, bridges and dentures planned around how the bite works, as well as how it looks.",
    href: "/treatments",
    linkText: "See all treatments",
  },
  {
    id: "implants",
    figure: "implants",
    title: "IMPLANTOLOGY",
    sub: featuredTreatmentTitle("dental-implants"),
    copy: "The surgical placement of dental implants: replacing a missing tooth at the root, so the replacement functions and is maintained like a natural tooth rather than resting on the teeth beside it.",
    href: "/treatments/dental-implants",
    linkText: `View ${featuredTreatmentTitle("dental-implants").toLowerCase()}`,
  },
  {
    id: "rehabilitation",
    figure: "rehabilitation",
    title: "FULL MOUTH REHABILITATION",
    sub: "Rebuilding the whole bite",
    copy: "Rebuilding an entire bite \u2014 function, alignment and appearance together \u2014 planned as one treatment rather than a series of separate repairs.",
    href: "/treatments/full-mouth-rehabilitation",
    linkText: `View ${featuredTreatmentTitle("full-mouth-rehabilitation").toLowerCase()}`,
  },
];

export function ClinicalFocus() {
  const gridRef = useRef<HTMLDivElement>(null);

  return (
    <section id="clinical-focus" className={styles.section} aria-labelledby="siraj-focus-title">
      <DrSirajBackdrop />
      <div className={styles.container}>
        <SectionHead
          tone="dark"
          eyebrow="CLINICAL FOCUS"
          id="siraj-focus-title"
          title="Prosthodontics and implantology."
          lede={`The disciplines his specialist training is grounded in, and the ones that have shaped Neodent\u2019s approach since ${ESTABLISHED_YEAR}.`}
        />

        <div ref={gridRef}>
          <Reveal className={styles.grid} stagger={100} data-swipe>
            {FOCUS_CARDS.map((card) => (
              <article
                className={styles.card}
                key={card.id}
                aria-labelledby={`siraj-focus-card-${card.id}`}
                data-spec-card
              >
                <div className={styles.cardTop}>
                  <div className={styles.figure} aria-hidden="true">
                    {SPEC_FIGURES[card.figure]}
                  </div>
                </div>
                <h3 id={`siraj-focus-card-${card.id}`} className={styles.cardTitle}>
                  {card.title}
                  <span className={styles.cardSub}>{card.sub}</span>
                </h3>
                <p className={styles.copy}>{card.copy}</p>
                <div className={styles.foot}>
                  <Link href={card.href} className={styles.explore}>
                    {card.linkText} <ArrowRight size={14} aria-hidden="true" />
                  </Link>
                </div>
              </article>
            ))}
          </Reveal>
        </div>
        <SwipeDots
          listRef={gridRef}
          count={FOCUS_CARDS.length}
          noun="Clinical focus card"
          tone="dark"
          className={styles.dots}
        />
      </div>
    </section>
  );
}
