import Image from "next/image";
import Link from "next/link";
import { Reveal } from "@/components/motion/Reveal";
import { ESTABLISHED_YEAR, founder } from "@/lib/site-data";
import { SIRAJ_REPUBLIC_DAY } from "@/lib/pages/dr-siraj-content";
import { SectionHead } from "./SectionHead";
import styles from "./Teaching.module.css";

/* ------------------------------------------------------------------
   Qualifications and teaching (fork of the Dr. Miftah academic band's
   layout). Light band.
   Left: the Republic Day address at Government Dental College and
   Hospital, Hyderabad, shown whole (its burned-in subtitles are part of
   the picture, so it is never cropped), then the teaching card.
   Right: the qualifications as a plain list, read from `founder`.
   Text is AboutFounder's and AboutCommunity's, unchanged in substance.
   ------------------------------------------------------------------ */

const CREDENTIALS = [
  ...founder.qualifications.split(" \u00b7 ").map((name) => ({
    kicker: "Qualification",
    title: name,
    line:
      name.startsWith("MDS")
        ? "Prosthodontics"
        : name === "BDS"
          ? "Dental surgery"
          : "Fellowship",
  })),
  {
    kicker: "Practice",
    title: `Founded Neodent, ${ESTABLISHED_YEAR}`,
    line: "Mehdipatnam, Hyderabad",
  },
];

export function Teaching() {
  return (
    <section className={styles.section} aria-labelledby="siraj-teaching-title">
      <div className={styles.container}>
        <SectionHead
          eyebrow="QUALIFICATIONS & TEACHING"
          id="siraj-teaching-title"
          title="Teaching and practice, in parallel."
          lede="Teaching and clinical practice have run in parallel throughout his career, each informing the other."
        />

        <div className={styles.grid}>
          <Reveal className={styles.teaching}>
            <figure className={styles.plate}>
              <div className={styles.frame}>
                <Image
                  src={SIRAJ_REPUBLIC_DAY.src}
                  alt={SIRAJ_REPUBLIC_DAY.alt}
                  fill
                  sizes="(max-width: 1023px) 92vw, 460px"
                  className={styles.image}
                />
              </div>
              <figcaption className={styles.plateCaption}>
                <b>{SIRAJ_REPUBLIC_DAY.caption}</b> &middot; {SIRAJ_REPUBLIC_DAY.source}
              </figcaption>
            </figure>
            <div className={styles.teachingBlock}>
              <h3 className={styles.subhead}>Teaching</h3>
              <p className={styles.role}>
                {founder.academicTitle}
                <span>{founder.academicInstitution}</span>
              </p>
              <p className={styles.body}>
                Alongside his clinical practice, he holds the position of Professor at
                Osmania Government Dental College &amp; Hospital, Hyderabad, bringing an
                academic dimension to his work that complements decades of hands-on
                treatment. On the occasion of the 73rd Republic Day, he addressed a
                gathering at Government Dental College and Hospital, Hyderabad.
              </p>
            </div>
          </Reveal>

          <div className={styles.publications}>
            <Reveal className={styles.pubHead}>
              <h3 className={styles.subhead}>Qualifications</h3>
            </Reveal>
            <Reveal as="ul" className={styles.pubList} stagger={80}>
              {CREDENTIALS.map((item) => (
                <li className={styles.credential} key={item.title}>
                  <span className={styles.pubMeta}>{item.kicker}</span>
                  <span className={styles.pubTitle}>{item.title}</span>
                  <span className={styles.credentialLine}>{item.line}</span>
                </li>
              ))}
            </Reveal>
            <p className={styles.note}>
              His specialist training is in prosthodontics and implantology. Read how
              Neodent approaches{" "}
              <Link href="/treatments/dental-implants" className={styles.inlineLink}>
                dental implants
              </Link>{" "}
              and{" "}
              <Link href="/treatments/full-mouth-rehabilitation" className={styles.inlineLink}>
                full mouth rehabilitation
              </Link>
              .
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
