import Link from "next/link";
import { Reveal } from "@/components/motion/Reveal";
import { CountUp } from "@/components/motion/CountUp";
import { ESTABLISHED_YEAR, founder, yearsSinceEstablished } from "@/lib/site-data";
import styles from "./ProfileIndex.module.css";

/* ------------------------------------------------------------------
   Profile index (fork of the Dr. Miftah profile index). Light band.
   The founder's record in a semantic <dl>; every value is read from
   `founder` in lib/site-data.ts. The two clinic names link to their
   clinic pages and the years count up (calculated from 1994).
   ------------------------------------------------------------------ */

export function ProfileIndex() {
  return (
    <section className={styles.section} aria-labelledby="siraj-index-title">
      <div className={styles.container}>
        <div className={styles.grid}>
          <div className={styles.head}>
            <Reveal as="p" className={styles.eyebrow}>
              PROFILE INDEX
            </Reveal>
            <Reveal as="h2" id="siraj-index-title" className={styles.title} delay={80}>
              The record, in brief.
            </Reveal>
          </div>
          <Reveal as="dl" className={styles.rows} stagger={80}>
            <div className={styles.row}>
              <dt>Role</dt>
              <dd>Founder &middot; Director, Neodent Dental Hospitals</dd>
            </div>
            <div className={styles.row}>
              <dt>Qualifications</dt>
              <dd>{founder.qualifications}</dd>
            </div>
            <div className={styles.row}>
              <dt>Specialisation</dt>
              <dd>{founder.specialisms.join(" \u00b7 ")}</dd>
            </div>
            <div className={styles.row}>
              <dt>Academic post</dt>
              <dd>{founder.academicPost}</dd>
            </div>
            <div className={styles.row}>
              <dt>Founded</dt>
              <dd>
                Neodent, {ESTABLISHED_YEAR} &middot;{" "}
                <Link href="/clinic/mehdipatnam" className={styles.link}>
                  Mehdipatnam
                </Link>
              </dd>
            </div>
            <div className={styles.row}>
              <dt>Experience</dt>
              <dd>
                <CountUp to={yearsSinceEstablished()} suffix="+" grouping={false} /> years in
                dentistry
              </dd>
            </div>
            <div className={styles.row}>
              <dt>Practises at</dt>
              <dd>
                <Link href="/clinic/mehdipatnam" className={styles.link}>
                  Mehdipatnam
                </Link>{" "}
                &middot;{" "}
                <Link href="/clinic/nampally" className={styles.link}>
                  Nampally
                </Link>
                , Hyderabad
              </dd>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
