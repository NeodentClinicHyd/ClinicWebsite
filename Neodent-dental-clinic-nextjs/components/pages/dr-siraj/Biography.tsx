import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { Reveal } from "@/components/motion/Reveal";
import { EditorialHighlight } from "@/components/ui/EditorialHighlight";
import { yearsSinceEstablished } from "@/lib/site-data";
import { SIRAJ_BIO_MEDIA } from "@/lib/pages/dr-siraj-content";
import styles from "./Biography.module.css";

/* ------------------------------------------------------------------
   Biography (fork of the Dr. Miftah biography). Light band.
   The two visible paragraphs are the About page's founder lede and its
   founding story (AboutFounder, AboutPractice); the remaining
   AboutFounder paragraphs sit in one native <details>, full text in
   the server HTML. Two quiet highlights only. Every treatment and
   clinic named links to its page (rule R4).

   Media: the treatment photograph with Dr. Miftah (the patient's face
   is pixelated in the file) and the director's office as the inset.
   Under 1024 px the two become a swipe row (CSS only).
   ------------------------------------------------------------------ */

export function Biography() {
  const { main, inset } = SIRAJ_BIO_MEDIA;
  return (
    <section className={styles.section} aria-labelledby="siraj-bio-title">
      <div className={styles.container}>
        <div className={styles.grid}>
          <div className={styles.copy}>
            <Reveal as="p" className={styles.eyebrow}>
              BIOGRAPHY
            </Reveal>
            <Reveal as="h2" id="siraj-bio-title" className={styles.title} delay={80}>
              A career built on specialist care.
            </Reveal>
            <Reveal className={styles.body} stagger={80}>
              <p className={styles.lede}>
                Dr. Mohd. Siraj Ur Rahman is the founder and director of Neodent
                Dental Hospital. He established the practice in Hyderabad in 1994
                and has led its clinical direction for more than three decades,
                building Neodent around the disciplines of dentistry,
                prosthodontics and implantology.
              </p>
              <p>
                Neodent was founded in 1994 in{" "}
                <Link href="/clinic/mehdipatnam" className={styles.inlineLink}>
                  Mehdipatnam
                </Link>
                , Hyderabad, at a time when{" "}
                <EditorialHighlight tone="quiet">specialist-led dental care</EditorialHighlight>{" "}
                of this kind was still uncommon in the city. Dr. Mohd. Siraj Ur
                Rahman established the practice around dentistry, prosthodontics
                and implantology, disciplines that would come to define Neodent&rsquo;s
                approach for the following three decades.
              </p>
              <details className={styles.more}>
                <summary className={styles.summary}>
                  More about his practice and teaching
                </summary>
                <div className={styles.moreBody}>
                  <p>
                    A dental surgeon by training, with BDS and MDS (Chennai)
                    qualifications and FCIP, his specialisation lies in
                    prosthodontics and implantology &mdash; the reconstruction and
                    replacement of teeth, and the surgical placement of{" "}
                    <Link href="/treatments/dental-implants" className={styles.inlineLink}>
                      dental implants
                    </Link>
                    . That specialist grounding has informed Neodent&rsquo;s clinical
                    approach since its earliest years.
                  </p>
                  <p>
                    Alongside his clinical practice, Dr. Mohd. Siraj Ur Rahman
                    holds the position of Professor at Osmania Government Dental
                    College &amp; Hospital, Hyderabad, bringing an academic
                    dimension to his work that complements decades of hands-on
                    treatment. Teaching and clinical practice have run in parallel
                    throughout his career, each informing the other.
                  </p>
                  <p>
                    With {yearsSinceEstablished()}+ years of experience in
                    dentistry, Dr. Mohd. Siraj Ur Rahman&rsquo;s clinical philosophy
                    has always placed{" "}
                    <EditorialHighlight tone="quiet">
                      the patient conversation ahead of the procedure
                    </EditorialHighlight>{" "}
                    &mdash; understanding the concern before proposing the
                    treatment. That approach, established at Neodent&rsquo;s
                    founding, continues to guide the practice today.
                  </p>
                  <p>
                    As Director, Dr. Mohd. Siraj Ur Rahman continues to oversee
                    Neodent&rsquo;s two Hyderabad locations,{" "}
                    <Link href="/clinic/mehdipatnam" className={styles.inlineLink}>
                      Mehdipatnam
                    </Link>{" "}
                    and{" "}
                    <Link href="/clinic/nampally" className={styles.inlineLink}>
                      Nampally
                    </Link>
                    , while remaining directly involved in clinical work &mdash; a
                    continuity that patients returning to Neodent over many years
                    have come to recognise.
                  </p>
                </div>
              </details>
            </Reveal>
            <Link href="/treatments" className={styles.cta}>
              See the treatments he performs{" "}
              <ArrowRight size={15} aria-hidden="true" />
            </Link>
          </div>

          <Reveal as="ul" className={styles.media} stagger={150} data-swipe>
            <li className={styles.plate}>
              <figure className={styles.figure}>
                <div className={styles.frame}>
                  <Image
                    src={main.src}
                    alt={main.alt}
                    fill
                    sizes="(max-width: 1023px) 80vw, 420px"
                    className={styles.image}
                    style={{ objectPosition: "26% 40%" }}
                  />
                  <span className={styles.tag}>In the treatment room</span>
                </div>
                <figcaption className={styles.caption}>
                  <b>Dr. Mohd. Siraj Ur Rahman</b>
                  <span>
                    With Dr. Md. Miftah Ur Rahman &middot; Neodent Dental Hospital, Hyderabad
                  </span>
                </figcaption>
              </figure>
            </li>
            <li className={styles.inset}>
              <figure className={styles.figure}>
                <div className={styles.insetFrame}>
                  <Image
                    src={inset.src}
                    alt={inset.alt}
                    fill
                    sizes="(max-width: 1023px) 80vw, 240px"
                    className={styles.image}
                    style={{ objectPosition: "50% 42%" }}
                  />
                </div>
                <figcaption className={styles.caption}>
                  <span>Director&rsquo;s office &middot; Mehdipatnam</span>
                </figcaption>
              </figure>
            </li>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
