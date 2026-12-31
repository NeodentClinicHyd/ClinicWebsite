import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Clock, MapPin, Phone } from "lucide-react";
import { Reveal } from "@/components/motion/Reveal";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { BranchBackdrop } from "@/components/pages/clinic-mehdipatnam/BranchBackdrop";
import pageStyles from "@/components/pages/clinic-mehdipatnam/BranchPage.module.css";
import heroStyles from "@/components/clinic/branch/BranchHero.module.css";
import { branchContent } from "@/components/clinic/branch/branch-content";
import { ContactNextStep } from "@/components/sections/ContactNextStep";
import { AppButton } from "@/components/ui/AppButton";
import { areaClinicSlugs, areaPages, type AreaSlug } from "@/lib/area-data";
import { clinicLocationSlugs, clinicLocations } from "@/lib/clinic-data";
import {
  NAMPALLY_SPACES_IMAGES,
  areaPhotos,
  type SpacesGalleryImage,
} from "@/lib/pages/clinic-content";
import areaStyles from "./AreaPageView.module.css";
import styles from "./AreasHubView.module.css";

/* ------------------------------------------------------------------
   /areas hub. Same visual system as the area pages: dark hero with a
   photo card, then plain two-line headings (no eyebrow labels), area
   cards with each area's own clinic photo, the two clinics side by
   side, and the shared booking section. Every fact is read from
   lib/area-data.ts and lib/clinic-data.ts.
   ------------------------------------------------------------------ */

/** "about 5-8 min at 11 AM, ..." -> "5–8 min" */
function leadFigure(value: string): string | null {
  return value.match(/\d+\s*[-–]\s*\d+\s*min/)?.[0].replace(/\s*[-–]\s*/, "–") ?? null;
}

/** Reception counter: a neutral view of the clinic most areas use. */
const HERO_PHOTO_INDEX = 3;
/** Street frontage and clinic entrance in NAMPALLY_SPACES_IMAGES. */
const STREET_VIEWS: readonly number[] = [1, 2];

export function AreasHubView({ slugs }: { slugs: readonly AreaSlug[] }) {
  const areas = slugs.map((slug) => areaPages[slug]);
  const main = clinicLocations[areas[0].primaryClinicSlug];
  const heroPhoto = NAMPALLY_SPACES_IMAGES[HERO_PHOTO_INDEX] ?? NAMPALLY_SPACES_IMAGES[0];
  const heroPortrait = heroPhoto.height > heroPhoto.width;

  /* One photo per card, never the hero's, and only one of the two Nampally
     street views (frontage and entrance look alike side by side). Each card
     uses its own primary clinic's photo set. With more areas than photos, a
     card falls back to the least-used photo that is still not the hero's,
     so repeats are spread out instead of stacking up. Photos are tracked by
     file, since the two clinics' sets share index numbers. */
  const streetViews = new Set(
    STREET_VIEWS.map((index) => NAMPALLY_SPACES_IMAGES[index]?.src).filter(Boolean),
  );
  const used = new Set<string>([heroPhoto.src]);
  const uses = new Map<string, number>();
  const cardPhoto = new Map<AreaSlug, SpacesGalleryImage>();
  for (const area of areas) {
    const set = areaPhotos(area.primaryClinicSlug);
    const fallback = set
      .filter((image) => image.src !== heroPhoto.src)
      .sort((a, b) => (uses.get(a.src) ?? 0) - (uses.get(b.src) ?? 0))[0];
    const pick =
      [area.heroPhoto, ...area.galleryPick]
        .map((index) => set[index])
        .find(
          (image) =>
            image &&
            !used.has(image.src) &&
            !(streetViews.has(image.src) && [...streetViews].some((src) => used.has(src))),
        ) ??
      fallback ??
      set[area.heroPhoto] ??
      set[0];
    used.add(pick.src);
    uses.set(pick.src, (uses.get(pick.src) ?? 0) + 1);
    cardPhoto.set(area.slug, pick);
  }

  return (
    <div className={`site ${pageStyles.page}`}>
      <Navbar overHero />
      <main>
        {/* ---- Hero (dark) ---- */}
        <section className={heroStyles.header} aria-labelledby="areas-title">
          <BranchBackdrop withFilter />
          <div className={heroStyles.inner}>
            <div className={heroStyles.copy}>
              <nav aria-label="Breadcrumb" className={`${heroStyles.crumbs} ${heroStyles.in0}`}>
                <ol>
                  <li>
                    <Link href="/">Home</Link>
                  </li>
                  <li>
                    <span aria-current="page">Areas</span>
                  </li>
                </ol>
              </nav>
              <h1 id="areas-title" className={`${heroStyles.headline} ${heroStyles.in2}`}>
                Areas we serve in <span className={heroStyles.accent}>Hyderabad</span>
              </h1>
              <p className={`${heroStyles.lede} ${heroStyles.in3}`}>
                Neodent has two clinics, in Nampally and in Mehdipatnam. Choose your area to see
                which clinic is right for you, how long the journey takes and what to look for
                on the way.
              </p>
              <div className={`${heroStyles.actions} ${heroStyles.in4}`}>
                <AppButton href={main.tel} variant="primary">
                  <Phone size={15} aria-hidden="true" /> Call {main.phone}
                  <span className={heroStyles.srOnly}> Neodent {main.name}</span>
                </AppButton>
                <a href="#areas-list" className={`button button-ghost ${heroStyles.ghost}`}>
                  <MapPin size={15} aria-hidden="true" /> Find your area
                </a>
              </div>
            </div>

            <div className={heroStyles.visual}>
              <figure
                className={`${heroStyles.figure} ${heroPortrait ? "" : heroStyles.landscape} ${heroStyles.inPhoto}`}
              >
                <div className={heroStyles.photo}>
                  <Image
                    className={heroStyles.image}
                    src={heroPhoto.src}
                    alt={heroPhoto.alt}
                    width={heroPhoto.width}
                    height={heroPhoto.height}
                    sizes={
                      heroPortrait
                        ? "(min-width: 1024px) 320px, (min-width: 768px) 360px, 92vw"
                        : "(min-width: 1024px) 480px, (min-width: 768px) 440px, 92vw"
                    }
                    preload
                  />
                </div>
                <figcaption className={`${heroStyles.caption} ${heroStyles.inCaption}`}>
                  <b>{main.name}</b>
                  <span>{heroPhoto.label}</span>
                </figcaption>
              </figure>
              <ul className={heroStyles.facts} aria-label="Clinic hours and location">
                <li className={`${heroStyles.card} ${heroStyles.inCard1}`}>
                  <Clock size={16} aria-hidden="true" className={heroStyles.cardIcon} />
                  <span className={heroStyles.cardText}>
                    <span className={heroStyles.cardLabel}>Opening hours</span>
                    <span className={heroStyles.cardValue}>
                      {main.weeklyHours} · {main.hours} · {main.weeklyClosure}
                    </span>
                  </span>
                </li>
                <li className={`${heroStyles.card} ${heroStyles.inCard2}`}>
                  <MapPin size={16} aria-hidden="true" className={heroStyles.cardIcon} />
                  <span className={heroStyles.cardText}>
                    <span className={heroStyles.cardLabel}>Location</span>
                    <span className={heroStyles.cardValue}>
                      {branchContent[main.slug].locationLine}
                    </span>
                  </span>
                </li>
              </ul>
            </div>
          </div>
        </section>

        {/* ---- Area cards (ivory) ---- */}
        <section
          id="areas-list"
          className={`${areaStyles.band} ${areaStyles.ivory} ${styles.anchor}`}
          aria-labelledby="list-title"
        >
          <div className={areaStyles.container}>
            <Reveal>
              <h2 id="list-title" className={areaStyles.title}>
                <span className={areaStyles.titleLead}>Choose</span>{" "}
                <span className={areaStyles.titleAccent}>your area.</span>
              </h2>
            </Reveal>
            <Reveal as="ul" className={styles.grid} stagger={90}>
              {areas.map((area) => {
                const photo = cardPhoto.get(area.slug) ?? NAMPALLY_SPACES_IMAGES[0];
                const clinicNames = areaClinicSlugs(area).map((slug) => clinicLocations[slug].name);
                const time = area.directions.travelTimes[0];
                const figure = time ? leadFigure(time.value) : null;
                return (
                  <li key={area.slug}>
                    <Link href={`/areas/${area.slug}`} className={styles.card}>
                      <span className={styles.media}>
                        <Image
                          src={photo.src}
                          alt=""
                          fill
                          sizes="(max-width: 767px) 92vw, (max-width: 1023px) 46vw, 380px"
                          className={styles.image}
                        />
                      </span>
                      <span className={styles.body}>
                        <h3 className={styles.cardTitle}>Dental hospital near {area.areaName}</h3>
                        <span className={styles.meta}>
                          <MapPin size={15} aria-hidden="true" />
                          {clinicNames.length > 1
                            ? `Served by our ${clinicNames.join(" and ")} clinics`
                            : `Served by our ${clinicNames[0]} clinic`}
                          {time && figure && (
                            <>
                              {" "}· {figure} by {time.label.toLowerCase()}
                            </>
                          )}
                        </span>
                        <span className={styles.text}>{area.heroLede}</span>
                        <span className={styles.more}>
                          {area.directions.parking?.length
                            ? "Route, landmarks and parking"
                            : "Route and landmarks"}{" "}
                          <ArrowRight size={15} aria-hidden="true" />
                        </span>
                      </span>
                    </Link>
                  </li>
                );
              })}
            </Reveal>
            <p className={styles.note}>
              Your area is not listed? <Link href="/contact">Contact Neodent</Link> and the team
              will tell you which clinic is easier to reach.
            </p>
          </div>
        </section>

        {/* ---- Both clinics (sand) ---- */}
        <section className={`${areaStyles.band} ${areaStyles.sand}`} aria-labelledby="clinics-title">
          <div className={areaStyles.container}>
            <Reveal>
              <h2 id="clinics-title" className={areaStyles.title}>
                <span className={areaStyles.titleLead}>Two clinics,</span>{" "}
                <span className={areaStyles.titleAccent}>one team.</span>
              </h2>
            </Reveal>
            <Reveal className={areaStyles.whichGrid} stagger={100}>
              {clinicLocationSlugs.map((slug) => {
                const branch = clinicLocations[slug];
                const served = areas.filter((area) => areaClinicSlugs(area).includes(slug));
                return (
                  <article
                    key={slug}
                    className={`${areaStyles.branch} ${slug === main.slug ? areaStyles.primary : ""}`}
                  >
                    <h3>Neodent {branch.name}</h3>
                    <p className={areaStyles.branchHours}>
                      <Clock size={15} aria-hidden="true" /> {branch.weeklyHours}, {branch.hours}.{" "}
                      {branch.weeklyClosure}.
                    </p>
                    <p className={areaStyles.branchWhere}>
                      <MapPin size={15} aria-hidden="true" />
                      <span>{branchContent[slug].locationLine}</span>
                    </p>
                    {served.length === 0 && slug !== main.slug && (
                      <p>
                        Open in the evening, for patients who cannot come in during the{" "}
                        {main.name} clinic&apos;s hours.
                      </p>
                    )}
                    {served.length > 0 && (
                      <p>
                        Recommended for{" "}
                        {served.map((area, index) => (
                          <span key={area.slug}>
                            {index > 0 && (index === served.length - 1 ? " and " : ", ")}
                            <Link href={`/areas/${area.slug}`} className={areaStyles.inlineLink}>
                              {area.areaName}
                            </Link>
                          </span>
                        ))}
                        .
                      </p>
                    )}
                    <div className={areaStyles.branchLinks}>
                      <a href={branch.tel} className={areaStyles.textLink}>
                        <Phone size={15} aria-hidden="true" /> {branch.phone}
                      </a>
                      <Link href={`/clinic/${slug}`} className={areaStyles.textLink}>
                        Clinic details <ArrowRight size={15} aria-hidden="true" />
                      </Link>
                    </div>
                  </article>
                );
              })}
            </Reveal>
          </div>
        </section>

        <ContactNextStep />
      </main>
      <Footer />
    </div>
  );
}
