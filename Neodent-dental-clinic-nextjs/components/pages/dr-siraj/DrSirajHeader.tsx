import Image from "next/image";
import Link from "next/link";
import { ArrowDown, ArrowRight } from "lucide-react";
import { AppButton } from "@/components/ui/AppButton";
import { CountUp } from "@/components/motion/CountUp";
import { ESTABLISHED_YEAR, ctaTelPhone, founder, yearsSinceEstablished } from "@/lib/site-data";
import { SIRAJ_BREADCRUMBS, SIRAJ_HEADER_PORTRAIT, SIRAJ_NAME } from "@/lib/pages/dr-siraj-content";
import { DrSirajBackdrop } from "./DrSirajBackdrop";
import styles from "./DrSirajHeader.module.css";

/* ------------------------------------------------------------------
   Dr. Siraj -- page header. Same structure as the Dr. Miftah header
   (breadcrumb, eyebrow, two-line h1, tagline, credentials, role, lede
   with both clinic links, primary and secondary actions, two in-page
   links, fact strip). The framed photograph is replaced by the home
   hero's portrait stage: the transparent cut-out on a red spotlight,
   fading into the dark ground below the shoulders. The cut-out is never
   drawn wider than its own 714 px.

   The portrait is the one preloaded image on the page. The load
   animation is plain CSS (transform and opacity), off under reduced
   motion, so nothing is ever left hidden.
   ------------------------------------------------------------------ */

export function DrSirajHeader() {
  const years = yearsSinceEstablished();
  return (
    <section className={styles.header} aria-labelledby="siraj-hero-title">
      <DrSirajBackdrop withFilter />

      <div className={styles.inner}>
        <div className={styles.copy}>
          <nav className={`${styles.crumbs} ${styles.in0}`} aria-label="Breadcrumb">
            <ol className={styles.crumbList}>
              {SIRAJ_BREADCRUMBS.map((item, index) => {
                const last = index === SIRAJ_BREADCRUMBS.length - 1;
                return (
                  <li key={item.path} className={styles.crumb}>
                    {last ? (
                      <span aria-current="page">{item.name}</span>
                    ) : (
                      <>
                        <Link href={item.path} className={styles.crumbLink}>
                          {item.name}
                        </Link>
                        <span className={styles.sep} aria-hidden="true">
                          /
                        </span>
                      </>
                    )}
                  </li>
                );
              })}
            </ol>
          </nav>

          <p className={`${styles.eyebrow} ${styles.in1}`}>
            NEODENT DENTAL HOSPITALS / FOUNDER
          </p>
          <h1 id="siraj-hero-title" className={styles.headline}>
            <span className={styles.line}>
              <span className={`${styles.lineInner} ${styles.lineIn1}`}>Dr. Mohd. Siraj</span>
            </span>{" "}
            <span className={styles.line}>
              <span className={`${styles.lineInner} ${styles.lineIn2}`}>Ur Rahman</span>
            </span>
          </h1>
          <p className={`${styles.tagline} ${styles.in2}`}>
            <span>Specialist dental care in Hyderabad</span>{" "}
            <em className={styles.accent}>since {ESTABLISHED_YEAR}.</em>
          </p>
          <p className={`${styles.credentials} ${styles.in2}`}>{founder.qualifications}</p>
          <p className={`${styles.role} ${styles.in2}`}>
            Founder &middot; Director, Neodent Dental Hospitals
          </p>
          <p className={`${styles.lede} ${styles.in3}`}>
            Dental surgeon, prosthodontist and implantologist, and {founder.academicTitle} at{" "}
            {founder.academicInstitution}. He founded Neodent in {ESTABLISHED_YEAR} and leads
            its clinical direction across{" "}
            <Link href="/clinic/mehdipatnam" className={styles.inline}>
              Mehdipatnam
            </Link>{" "}
            and{" "}
            <Link href="/clinic/nampally" className={styles.inline}>
              Nampally
            </Link>
            .
          </p>
          <div className={`${styles.actions} ${styles.in4}`}>
            <AppButton href={ctaTelPhone} variant="primary">
              Call for Consultation <ArrowRight size={15} aria-hidden="true" />
            </AppButton>
            <Link href="/contact" className={`button button-ghost ${styles.ghost}`}>
              Send an enquiry
            </Link>
          </div>
          <div className={`${styles.textLinks} ${styles.in4}`}>
            <a href="#clinical-focus" className={styles.textLink}>
              View Clinical Focus <ArrowRight size={13} aria-hidden="true" />
            </a>
            <a href="#public-talks" className={styles.textLink}>
              Watch Public Talks <ArrowRight size={13} aria-hidden="true" />
            </a>
          </div>
        </div>

        <figure className={`${styles.figure} ${styles.inPhoto}`}>
          <div className={styles.stage}>
            <span className={styles.spotlight} aria-hidden="true" />
            <span className={styles.ground} aria-hidden="true" />
            <div className={styles.clip}>
              <Image
                className={styles.portrait}
                src={SIRAJ_HEADER_PORTRAIT.src}
                alt={SIRAJ_HEADER_PORTRAIT.alt}
                fill
                sizes="(min-width: 1024px) 560px, (min-width: 768px) 640px, 92vw"
                preload
                data-media-exempt=""
              />
            </div>
            <figcaption className={styles.caption}>
              <b>{SIRAJ_NAME}</b>
              <span>Founder &middot; Director &middot; Neodent</span>
            </figcaption>
          </div>
        </figure>
      </div>

      <ul className={`${styles.facts} ${styles.in5}`} aria-label="Dr. Siraj at a glance">
        <li className={styles.fact}>
          <span className={styles.mono} aria-hidden="true">
            DR.
          </span>
          <span>
            <CountUp to={years} suffix="+" grouping={false} /> years in dentistry
          </span>
        </li>
        <li className={styles.fact}>Since {ESTABLISHED_YEAR}</li>
        <li className={styles.fact}>Prosthodontics + Implantology</li>
        <li className={styles.fact}>Nampally / Mehdipatnam</li>
        <li className={`${styles.fact} ${styles.factQuiet}`}>
          <span>NEODENT · HYD</span>
          <span className={styles.scroll} aria-hidden="true">
            Scroll
            <ArrowDown size={13} />
          </span>
        </li>
      </ul>
    </section>
  );
}
