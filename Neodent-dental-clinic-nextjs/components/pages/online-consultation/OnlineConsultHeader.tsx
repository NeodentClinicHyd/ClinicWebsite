import Link from "next/link";
import { Phone } from "lucide-react";
import { DoctorPortrait, type FrameSizes } from "@/components/ui/DoctorPortrait";
import { DoctorsBackdrop } from "@/components/pages/doctors/DoctorsBackdrop";
import { SITE_NAME, onlineConsultPhone, onlineConsultTelPhone } from "@/lib/site-data";
import {
  BREADCRUMBS,
  CONSULTING_DOCTOR,
  DOCTOR_ALT,
  DOCTOR_NAME,
  FEE_NOTE,
  HEADER,
} from "@/lib/pages/online-consultation-content";
import { WhatsAppBookButton } from "./WhatsAppBookButton";
import styles from "./OnlineConsultHeader.module.css";

/* ------------------------------------------------------------------
   Online consultation -- page header (dark band, the /doctors header
   recipe). Copy left: breadcrumb, eyebrow, the page's only h1, lede,
   WhatsApp (primary) and call (secondary) actions, fee note. Right: the
   consulting doctor's card -- photo, name, "BDS · Cosmetic Dental
   Surgeon", "12+ years" and the hospital, read from clinical-team.ts.
   ------------------------------------------------------------------ */

const PORTRAIT_FRAME: FrameSizes = [
  ["(max-width: 767px)", "116px"],
  [null, "340px"],
];

export function OnlineConsultHeader() {
  return (
    <section className={styles.header} aria-labelledby="online-consult-title">
      <DoctorsBackdrop withFilter />

      <div className={styles.inner}>
        <div className={styles.copy}>
          <nav className={`${styles.crumbs} ${styles.in0}`} aria-label="Breadcrumb">
            <ol className={styles.crumbList}>
              {BREADCRUMBS.map((item, index) => {
                const last = index === BREADCRUMBS.length - 1;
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
            {HEADER.eyebrow}
          </p>
          <h1 id="online-consult-title" className={`${styles.headline} ${styles.in2}`}>
            {HEADER.titleLine} <em className={styles.accent}>{HEADER.titleAccent}</em>
          </h1>
          <p className={`${styles.lede} ${styles.in3}`}>{HEADER.lede}</p>

          <div className={`${styles.actions} ${styles.in4}`}>
            <WhatsAppBookButton testId="link-online-consult-whatsapp-header" />
            <a
              className={`button button-ghost ${styles.call}`}
              href={onlineConsultTelPhone}
              data-testid="link-online-consult-call-header"
            >
              <Phone size={16} aria-hidden="true" />
              Call {onlineConsultPhone}
            </a>
          </div>
          <p className={`${styles.note} ${styles.in4}`}>{FEE_NOTE}</p>
        </div>

        <figure className={`${styles.doctor} ${styles.inCard}`}>
          <DoctorPortrait
            member={CONSULTING_DOCTOR}
            frame={PORTRAIT_FRAME}
            alt={DOCTOR_ALT}
            className={styles.portrait}
            eager
          />
          <figcaption className={styles.doctorText}>
            <span className={styles.doctorKicker}>Consulting doctor</span>
            <strong className={styles.doctorName}>{DOCTOR_NAME}</strong>
            {CONSULTING_DOCTOR.detailLines.map((line) => (
              <span key={line} className={styles.doctorDetail}>
                {line}
              </span>
            ))}
            <span className={styles.doctorDetail}>{SITE_NAME}</span>
          </figcaption>
        </figure>
      </div>
    </section>
  );
}
