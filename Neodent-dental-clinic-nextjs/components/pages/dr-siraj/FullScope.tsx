import { ArrowRight } from "lucide-react";
import { Reveal } from "@/components/motion/Reveal";
import { featuredTreatmentTitle } from "@/lib/featured-treatment-catalog";
import { SectionHead } from "./SectionHead";
import { SCOPE_ICONS } from "./ScopeIcons";
import styles from "./FullScope.module.css";

/* ------------------------------------------------------------------
   Full scope (fork of the Dr. Miftah full scope). Light band. The seven
   treatments Neodent offers at both clinics, each card one whole link to
   its treatment page (titles from the featured-treatment catalogue).
   "Specialist focus" marks the two treatments of his qualifications
   (prosthodontics, implantology); it never implies he treats only those.
   `icon` is the SCOPE_ICONS key; no number is shown.
   ------------------------------------------------------------------ */

const SCOPE_ROWS = [
  { icon: "01", id: "composite-build-up", verb: "REPAIR", href: "/treatments/composite-build-up", focus: false },
  { icon: "02", id: "dental-implants", verb: "REPLACE", href: "/treatments/dental-implants", focus: true },
  { icon: "03", id: "root-canal-treatment", verb: "PRESERVE", href: "/treatments/root-canal-treatment", focus: false },
  { icon: "04", id: "braces-orthodontics", verb: "ALIGN", href: "/treatments/braces-and-orthodontics", focus: false },
  { icon: "05", id: "smile-design", verb: "REFINE", href: "/treatments/smile-design", focus: false },
  { icon: "06", id: "full-mouth-rehabilitation", verb: "REBUILD", href: "/treatments/full-mouth-rehabilitation", focus: true },
  { icon: "07", id: "scaling-polishing", verb: "MAINTAIN", href: "/treatments/scaling-and-polishing", focus: false },
] as const;

export function FullScope() {
  return (
    <section className={styles.section} aria-labelledby="siraj-scope-title">
      <div className={styles.container}>
        <SectionHead
          eyebrow="FULL SCOPE"
          id="siraj-scope-title"
          title="Clinical care across key concerns."
          lede="Care shaped around individual needs, at both Neodent clinics in Hyderabad."
        />
        <Reveal as="div" className={styles.grid} stagger={80}>
          {SCOPE_ROWS.map((row) => (
            <a className={styles.tile} key={row.id} href={row.href}>
              <span className={styles.icon} aria-hidden="true">
                {SCOPE_ICONS[row.icon]}
              </span>
              <span className={styles.title}>{featuredTreatmentTitle(row.id)}</span>
              {row.focus && <span className={styles.focus}>&#9679; SPECIALIST FOCUS</span>}
              <span className={styles.verb}>{row.verb}</span>
              <span className={styles.link}>
                View treatment <ArrowRight size={14} aria-hidden="true" />
              </span>
            </a>
          ))}
        </Reveal>
      </div>
    </section>
  );
}
