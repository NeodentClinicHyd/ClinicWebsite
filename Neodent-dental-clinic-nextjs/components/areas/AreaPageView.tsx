import Image from "next/image";
import Link from "next/link";
import {
  Accessibility,
  ArrowRight,
  Building2,
  ChevronDown,
  Clock,
  MapPin,
  MapPinned,
  MessageCircle,
  Phone,
  SquareParking,
  Star,
  Stethoscope,
  TrainFront,
  UsersRound,
} from "lucide-react";
import { Reveal } from "@/components/motion/Reveal";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { BranchBackdrop } from "@/components/pages/clinic-mehdipatnam/BranchBackdrop";
import pageStyles from "@/components/pages/clinic-mehdipatnam/BranchPage.module.css";
import heroStyles from "@/components/clinic/branch/BranchHero.module.css";
import { branchContent } from "@/components/clinic/branch/branch-content";
import { ClinicalLeadership } from "@/components/sections/ClinicalLeadership";
import { ContactNextStep } from "@/components/sections/ContactNextStep";
import { Expertise } from "@/components/sections/Expertise";
import { PatientStories } from "@/components/sections/PatientStories";
import { allTreatmentsHref, treatments as homeTreatments } from "@/components/sections/expertise-data";
import { AppButton } from "@/components/ui/AppButton";
import {
  areaPages,
  areaPublishIssues,
  isAreaPublished,
  visibleAreaSlugs,
  type AreaPage,
} from "@/lib/area-data";
import { clinicLocations } from "@/lib/clinic-data";
import { enquiryClinicOptions } from "@/lib/enquiry-schema";
import { areaPhotos } from "@/lib/pages/clinic-content";
import { founder, legacyStats, whatsappPhone, whatsappUrl } from "@/lib/site-data";
import styles from "./AreaPageView.module.css";
import { CollapseOnMobile } from "./CollapseOnMobile";

/* ------------------------------------------------------------------
   /areas/[slug] page body.

   Visual system follows /clinic/[slug]: the hero reuses BranchHero's
   stylesheet (copy left, photo card right, Manrope headline with a red
   italic serif accent), and the bands alternate ivory / sand / dark with
   plain two-line headings (no eyebrow labels), the same section padding (--clinic-pad-y) and the
   shared dark "Book a consultation" section at the end.

   Band order: dark hero -> ivory intro -> sand directions -> ivory
   clinic choice -> home "What can we help you with?" (dark, real
   before/after cases, opens on the Nampally implant case) -> home
   leadership cards (both doctors) -> home patient reviews -> dark
   photographs -> ivory FAQ -> sand "Explore" link hub -> dark booking
   -> footer.

   Opening hours appear only in the hero card and the clinic choice
   section. Every branch fact (address, phone, hours, rating, photos) is
   read from lib/clinic-data.ts via the area's primaryClinicSlug; local
   facts come from `area.directions`. The page links to the treatment
   pages and never re-explains a procedure (strategy document, 16.2).
   ------------------------------------------------------------------ */

/** "a, b and c" */
function listText(items: readonly string[]): string {
  if (items.length <= 1) return items.join("");
  return `${items.slice(0, -1).join(", ")} and ${items[items.length - 1]}`;
}

/** "2026-12-10" -> "10 December 2026", formatted in UTC so server and client agree. */
function formatDate(iso: string): string {
  return new Date(`${iso}T00:00:00Z`).toLocaleDateString("en-IN", {
    day: "numeric",
    month: "long",
    year: "numeric",
    timeZone: "UTC",
  });
}

/** Section heading in the site's two-line style: ink lead, red italic accent. */
function Title({
  id,
  lead,
  accent,
  dark = false,
}: {
  id: string;
  lead: string;
  accent: string;
  dark?: boolean;
}) {
  return (
    <h2 id={id} className={`${styles.title} ${dark ? styles.titleDark : ""}`}>
      <span className={styles.titleLead}>{lead}</span>{" "}
      <span className={styles.titleAccent}>{accent}</span>
    </h2>
  );
}

/** First "5-8 min" style figure in a travel-time value, for the stat tiles. */
function leadFigure(value: string): string {
  return value.match(/\d+\s*[-–]\s*\d+\s*min/)?.[0].replace(/\s*[-–]\s*/, "–") ?? value;
}

/** The rest of a travel-time value once its lead figure is shown large. */
function figureDetail(value: string): string {
  const rest = value.replace(/^about\s+\d+\s*[-–]\s*\d+\s*min\s*,?\s*/, "");
  return rest ? rest.charAt(0).toUpperCase() + rest.slice(1) : value;
}

/** expertise-data index of the dental implants card (Nampally case). */
const IMPLANTS_INDEX = Math.max(
  0,
  homeTreatments.findIndex((t) => t.href === "/treatments/dental-implants"),
);

export function AreaPageView({ area }: { area: AreaPage }) {
  const clinic = clinicLocations[area.primaryClinicSlug];
  const secondary = area.secondaryClinicSlug
    ? clinicLocations[area.secondaryClinicSlug]
    : undefined;
  const issues = areaPublishIssues(area);
  const draft = !isAreaPublished(area.slug);
  const d = area.directions;
  const hasRoute = d.route.length > 0;
  /* Public transport, parking and access cards actually shown. Pages
     without parking or access details (the Mehdipatnam areas) have fewer,
     and the grid adapts so no empty columns are left. */
  const factGroupCount = [d.publicTransport, d.parking, d.accessibility].filter(
    (facts) => facts && facts.length > 0,
  ).length;

  const photos = areaPhotos(area.primaryClinicSlug);
  const heroPhoto = photos[area.heroPhoto] ?? photos[0];
  const heroPortrait = heroPhoto.height > heroPhoto.width;
  const gallery = area.galleryPick
    .map((index) => photos[index])
    .filter((image): image is (typeof photos)[number] => Boolean(image));

  /* The H1 text stays exactly `area.h1`; only the area name is styled. */
  const nameAt = area.h1.indexOf(area.areaName);
  const h1Before = nameAt >= 0 ? area.h1.slice(0, nameAt).trimEnd() : area.h1;
  const h1After = nameAt >= 0 ? area.h1.slice(nameAt + area.areaName.length) : "";
  /* Keep "," glued to the area name so it never wraps onto its own line. */
  const h1Punct = h1After.match(/^[,.:;]/)?.[0] ?? "";
  const h1Rest = h1After.slice(h1Punct.length);

  const relatedAreas = area.relatedAreaSlugs
    .filter((slug) => visibleAreaSlugs().includes(slug))
    .map((slug) => areaPages[slug]);

  const listedClinician = clinic.doctors[0];

  /* Onward links: every treatment page, both clinics, the doctors, the
     other area pages and contact. Labels are page names, not new claims. */
  const exploreGroups = [
    {
      heading: "Treatments",
      Icon: Stethoscope,
      links: [
        ...homeTreatments.map((t) => ({ href: t.href, label: t.title })),
        { href: allTreatmentsHref, label: "All treatments" },
      ],
    },
    {
      heading: "Clinics",
      Icon: Building2,
      links: [
        ...[clinic, ...(secondary ? [secondary] : [])].map((branch) => ({
          href: `/clinic/${branch.slug}`,
          label: `Neodent ${branch.name}`,
        })),
        { href: "/clinic", label: "Compare our clinics" },
        { href: "/contact", label: "Contact and enquiries" },
      ],
    },
    {
      heading: "Doctors and Neodent",
      Icon: UsersRound,
      links: [
        { href: "/doctors/dr-siraj-ur-rahman", label: founder.name },
        ...(listedClinician ? [{ href: listedClinician.href, label: listedClinician.name }] : []),
        { href: "/doctors", label: "Our doctors" },
        { href: "/about", label: `About Neodent, since ${legacyStats.established}` },
      ],
    },
    {
      heading: "Areas we serve",
      Icon: MapPinned,
      links: [
        ...relatedAreas.map((related) => ({
          href: `/areas/${related.slug}`,
          label: `Dental hospital near ${related.areaName}`,
        })),
        { href: "/areas", label: "All areas" },
      ],
    },
  ];

  /* Intro heading: the area name onwards is the red italic accent. */
  const introAt = area.localIntro.title.indexOf(area.areaName);
  const introLead = introAt > 0 ? area.localIntro.title.slice(0, introAt).trimEnd() : "";
  const introAccent = introAt > 0 ? area.localIntro.title.slice(introAt) : area.localIntro.title;
  const bookingClinic = enquiryClinicOptions.find((option) => option === clinic.name);

  return (
    <div className={`site ${pageStyles.page}`}>
      <Navbar overHero />
      <main>
        {/* ---- Hero (dark): copy left, photo card right ---- */}
        <section className={heroStyles.header} aria-labelledby="area-title">
          <BranchBackdrop withFilter />
          <div className={heroStyles.inner}>
            <div className={heroStyles.copy}>
              <nav aria-label="Breadcrumb" className={`${heroStyles.crumbs} ${heroStyles.in0}`}>
                <ol>
                  <li>
                    <Link href="/">Home</Link>
                  </li>
                  <li>
                    <Link href="/areas">Areas</Link>
                  </li>
                  <li>
                    <span aria-current="page">{area.areaName}</span>
                  </li>
                </ol>
              </nav>
              <h1 id="area-title" className={`${heroStyles.headline} ${heroStyles.in2}`}>
                {h1Before}
                {nameAt >= 0 && (
                  <>
                    {" "}
                    <span className={styles.accentLine}>
                      <span className={styles.noWrap}>
                        <span className={heroStyles.accent}>{area.areaName}</span>
                        {h1Punct}
                      </span>
                      {h1Rest}
                    </span>
                  </>
                )}
              </h1>
              <p className={`${heroStyles.lede} ${heroStyles.in3}`}>{area.heroLede}</p>
              <div className={`${heroStyles.actions} ${heroStyles.in4}`}>
                <AppButton href={clinic.tel} variant="primary">
                  <Phone size={15} aria-hidden="true" /> Call {clinic.phone}
                  <span className={heroStyles.srOnly}> Neodent {clinic.name}</span>
                </AppButton>
                <a
                  href={clinic.directions}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={`button button-ghost ${heroStyles.ghost}`}
                >
                  <MapPin size={15} aria-hidden="true" /> Get directions
                  <span className={heroStyles.srOnly}>
                    {" "}
                    to Neodent {clinic.name} (opens in a new tab)
                  </span>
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
                  <b>{clinic.name}</b>
                  <span>{heroPhoto.label}</span>
                </figcaption>
              </figure>
              <ul className={heroStyles.facts} aria-label="Clinic hours and location">
                <li className={`${heroStyles.card} ${heroStyles.inCard1}`}>
                  <Clock size={16} aria-hidden="true" className={heroStyles.cardIcon} />
                  <span className={heroStyles.cardText}>
                    <span className={heroStyles.cardLabel}>Opening hours</span>
                    <span className={heroStyles.cardValue}>
                      {clinic.weeklyHours} · {clinic.hours} · {clinic.weeklyClosure}
                    </span>
                  </span>
                </li>
                <li className={`${heroStyles.card} ${heroStyles.inCard2}`}>
                  <MapPin size={16} aria-hidden="true" className={heroStyles.cardIcon} />
                  <span className={heroStyles.cardText}>
                    <span className={heroStyles.cardLabel}>Location</span>
                    <span className={heroStyles.cardValue}>
                      {branchContent[clinic.slug].locationLine}
                    </span>
                  </span>
                </li>
              </ul>
            </div>
          </div>
        </section>

        {draft && (
          <aside className={styles.draft} role="note" aria-label="Draft status">
            <strong>Draft preview (visible in development only).</strong> This page is not
            published, is not in the sitemap, and returns 404 in production until every item
            below is resolved:
            <ul>
              {issues.map((issue) => (
                <li key={issue}>{issue}</li>
              ))}
            </ul>
          </aside>
        )}

        {/* ---- Intro + clinic card (ivory) ---- */}
        <section className={`${styles.band} ${styles.ivory}`} aria-labelledby="intro-title">
          <div className={styles.introGrid}>
            <Reveal className={styles.prose}>
              <Title id="intro-title" lead={introLead} accent={introAccent} />
              {area.localIntro.paragraphs.map((paragraph) => (
                <p key={paragraph}>{paragraph}</p>
              ))}
            </Reveal>

            <Reveal className={styles.cardCol} delay={120}>
              <aside className={styles.card} aria-labelledby="visit-title">
                <h3 id="visit-title" className={styles.cardTitle}>
                  Our {clinic.name} clinic
                </h3>
                <dl className={styles.facts}>
                  <div>
                    <dt>Address</dt>
                    <dd>
                      <address>{clinic.address}</address>
                    </dd>
                  </div>
                  <div>
                    <dt>Phone</dt>
                    <dd>
                      <a href={clinic.tel}>{clinic.phone}</a>
                    </dd>
                  </div>
                  <div>
                    <dt>Google rating</dt>
                    <dd>
                      <span className={styles.rating}>
                        <Star size={15} aria-hidden="true" className={styles.star} />
                        <span>
                          <strong>{clinic.rating.score}</strong> / 5 from {clinic.rating.count}{" "}
                          Google reviews
                        </span>
                      </span>
                      <span className={styles.ratingNote}>{clinic.ratingNote}</span>
                    </dd>
                  </div>
                  {area.localInfo && (
                    <div>
                      <dt>Languages spoken</dt>
                      <dd>{listText(area.localInfo.languages)}</dd>
                    </div>
                  )}
                </dl>
                <a
                  href={clinic.directions}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={styles.cardCta}
                >
                  <MapPin size={15} aria-hidden="true" /> Get directions
                  <span className={styles.srOnly}> to Neodent {clinic.name} (opens in a new tab)</span>
                </a>
              </aside>
            </Reveal>
          </div>
        </section>

        {/* ---- Directions (sand) ---- */}
        <section className={`${styles.band} ${styles.sand}`} aria-labelledby="directions-title">
          <div className={styles.container}>
            <Reveal>
              <Title
                id="directions-title"
                lead={`Getting to our ${clinic.name} clinic`}
                accent={`from ${area.areaName}.`}
              />
            </Reveal>
            {hasRoute ? (
              <>
                {d.travelTimes.length > 0 && (
                  <Reveal as="ul" className={styles.stats} stagger={80} aria-label="Travel times">
                    {d.travelTimes.map((time) => (
                      <li key={time.label} className={styles.stat}>
                        <span className={styles.statFigure}>{leadFigure(time.value)}</span>
                        <span className={styles.statLabel}>{time.label}</span>
                        <span className={styles.statDetail}>{figureDetail(time.value)}</span>
                      </li>
                    ))}
                  </Reveal>
                )}
                {d.travelTimesMeasuredOn && (
                  <p className={styles.note}>
                    Travel times measured on{" "}
                    <time dateTime={d.travelTimesMeasuredOn}>
                      {formatDate(d.travelTimesMeasuredOn)}
                    </time>
                    . Traffic varies, so allow extra time.
                  </p>
                )}

                <div className={styles.directionsGrid}>
                  <Reveal>
                    <h3 className={styles.subtitle}>Route</h3>
                    {d.startingPoint && (
                      <p className={styles.start}>
                        <strong>Starting point:</strong> {d.startingPoint}
                      </p>
                    )}
                    <ol className={styles.steps}>
                      {d.route.map((step) => (
                        <li key={step}>{step}</li>
                      ))}
                    </ol>
                    {d.finalApproach && (
                      <div className={styles.arrive}>
                        <MapPin size={18} aria-hidden="true" className={styles.arriveIcon} />
                        <p>
                          <strong>When you arrive.</strong> {d.finalApproach}
                        </p>
                      </div>
                    )}
                  </Reveal>
                  <Reveal delay={120}>
                    <h3 className={styles.subtitle}>Landmarks to look for</h3>
                    <ul className={styles.landmarks}>
                      {d.landmarks.map((landmark) => (
                        <li key={landmark.name}>
                          <span>
                            <strong>{landmark.name}</strong>
                            <span>{landmark.detail}</span>
                          </span>
                        </li>
                      ))}
                    </ul>
                  </Reveal>
                </div>

                <div
                  className={`${styles.factGrid} ${
                    factGroupCount === 1 ? styles.factGridSingle : factGroupCount === 2 ? styles.factGridPair : ""
                  }`}
                >
                  <CollapseOnMobile />
                  {(
                    [
                      ["Public transport", d.publicTransport, TrainFront],
                      ["Parking", d.parking, SquareParking],
                      ["Access and drop-off", d.accessibility, Accessibility],
                    ] as const
                  ).map(([heading, facts, Icon]) =>
                    facts && facts.length > 0 ? (
                      <details
                        key={heading}
                        className={styles.factGroup}
                        open
                        data-collapse-mobile=""
                      >
                        <summary className={styles.factSummary}>
                          <span className={styles.factIcon} aria-hidden="true">
                            <Icon size={18} />
                          </span>
                          <h3 className={styles.subtitle}>{heading}</h3>
                          <ChevronDown size={18} aria-hidden="true" className={styles.chevron} />
                        </summary>
                        <dl className={styles.factList}>
                          {facts.map((fact) => (
                            <div key={fact.label}>
                              <dt>{fact.label}</dt>
                              <dd>{fact.detail}</dd>
                            </div>
                          ))}
                        </dl>
                      </details>
                    ) : null,
                  )}
                </div>
              </>
            ) : (
              <p className={styles.pending}>
                Route, travel times and landmarks from {area.areaName} are waiting for details
                from the clinic. Use the map link meanwhile.
              </p>
            )}
            <p className={styles.linkRow}>
              <a
                href={clinic.directions}
                target="_blank"
                rel="noopener noreferrer"
                className={styles.textLink}
              >
                Open {clinic.name} clinic in Google Maps{" "}
                <ArrowRight size={15} aria-hidden="true" />
                <span className={styles.srOnly}> (opens in a new tab)</span>
              </a>
            </p>
          </div>
        </section>

        {/* ---- Which clinic (ivory) ---- */}
        {secondary && (
          <section className={`${styles.band} ${styles.ivory}`} aria-labelledby="which-title">
            <div className={styles.container}>
              <Reveal>
                <Title id="which-title" lead="Which clinic to visit," accent="and when." />
              </Reveal>
              <Reveal
                className={`${styles.whichGrid} ${area.secondaryDirections ? styles.whichGridTop : ""}`}
                stagger={100}
              >
                {[clinic, secondary].map((branch) => {
                  const isPrimary = branch.slug === clinic.slug;
                  return (
                    <article
                      key={branch.slug}
                      className={`${styles.branch} ${isPrimary ? styles.primary : ""}`}
                    >
                      <h3>Neodent {branch.name}</h3>
                      <p className={styles.branchHours}>
                        <Clock size={15} aria-hidden="true" /> {branch.weeklyHours},{" "}
                        {branch.hours}. {branch.weeklyClosure}.
                      </p>
                      <p>
                        {isPrimary
                          ? `Our recommended clinic for patients from ${area.areaName}.`
                          : `Choose this clinic if the ${clinic.name} hours do not suit you.`}
                      </p>
                      <p className={styles.branchWhere}>
                        <MapPin size={15} aria-hidden="true" />
                        <span>
                          {isPrimary
                            ? branchContent[branch.slug].locationLine
                            : area.eveningRoute
                              ? `From ${area.areaName}: ${area.eveningRoute.route} (${area.eveningRoute.distance}, ${area.eveningRoute.time}).`
                              : branchContent[branch.slug].locationLine}
                        </span>
                      </p>
                      {isPrimary && d.travelTimes[0] && (
                        <p className={styles.branchWhere}>
                          <Clock size={15} aria-hidden="true" />
                          <span>
                            From {area.areaName}: {d.travelTimes[0].label.toLowerCase()},{" "}
                            {d.travelTimes[0].value}.
                          </span>
                        </p>
                      )}
                      {!isPrimary && area.secondaryDirections && (
                        <div className={styles.secondaryRoute}>
                          <h4 className={styles.subtitle}>
                            Route to {branch.name} from {area.areaName}
                          </h4>
                          {area.secondaryDirections.startingPoint && (
                            <p className={styles.start}>
                              <strong>Starting point:</strong>{" "}
                              {area.secondaryDirections.startingPoint}
                            </p>
                          )}
                          <ol className={styles.steps}>
                            {area.secondaryDirections.route.map((step) => (
                              <li key={step}>{step}</li>
                            ))}
                          </ol>
                          {area.secondaryDirections.travelTimes.length > 0 && (
                            <ul className={styles.times} aria-label={`Travel times to ${branch.name}`}>
                              {area.secondaryDirections.travelTimes.map((time) => (
                                <li key={time.label}>
                                  <strong>{time.label}:</strong> {time.value}
                                </li>
                              ))}
                            </ul>
                          )}
                          <h4 className={styles.subtitle}>Landmarks on the way</h4>
                          <ul className={styles.landmarks}>
                            {area.secondaryDirections.landmarks.map((landmark) => (
                              <li key={landmark.name}>
                                <strong>{landmark.name}.</strong> {landmark.detail}
                              </li>
                            ))}
                          </ul>
                        </div>
                      )}
                      <div className={styles.branchLinks}>
                        <a href={branch.tel} className={styles.textLink}>
                          <Phone size={15} aria-hidden="true" /> {branch.phone}
                        </a>
                        <Link href={`/clinic/${branch.slug}`} className={styles.textLink}>
                          Clinic details <ArrowRight size={15} aria-hidden="true" />
                        </Link>
                      </div>
                    </article>
                  );
                })}
              </Reveal>
            </div>
          </section>
        )}

        {/* ---- Treatments with real before/after cases (home section, dark).
             The dental implants card opens first: its case was treated at
             the Nampally clinic (file names in expertise-data). ---- */}
        <Expertise
          initialIndex={IMPLANTS_INDEX}
          title={{ lead: "Dental treatments", accent: `near ${area.areaName}.` }}
          intro={
            <>
              Neodent has treated {legacyStats.patientsTreated} patients across Hyderabad since{" "}
              {legacyStats.established}.{" "}
              {area.localInfo && (
                <>
                  {area.localInfo.patientNote} They most often come in for{" "}
                  {listText(area.localInfo.commonTreatments)}.{" "}
                </>
              )}
              Near {area.areaName}, our {clinic.name} clinic offers{" "}
              {homeTreatments.map((t, index) => (
                <span key={t.href}>
                  {index > 0 && (index === homeTreatments.length - 1 ? " and " : ", ")}
                  <Link href={t.href} className="treatment-atlas-intro-link">
                    {t.title.replace(/ & /g, " and ").replace(/\u2011/g, "-").toLowerCase()}
                  </Link>
                </span>
              ))}
              . Choose a treatment to see what it involves. The upper arch implant case shown
              first was treated at our Nampally clinic, and the cards with photographs are
              real cases from our clinics.
            </>
          }
        />

        {/* ---- Both leading doctors (home section, leadership cards only) ---- */}
        <ClinicalLeadership
          leadersOnly
          title={
            <>
              The doctors behind{" "}
              <br />
              <span>your care.</span>
            </>
          }
          subtitle={`Specialist-led dental care for patients from ${area.areaName}, since ${legacyStats.established}.`}
          lede={
            listedClinician
              ? `${founder.name} founded Neodent and oversees both clinics. ${listedClinician.name} is the clinician listed for our ${clinic.name} clinic, where patients from ${area.areaName} are seen.`
              : `${founder.name} founded Neodent and oversees both clinics, including ${clinic.name}.`
          }
        />

        {/* ---- Real Google reviews and patient films (home section) ---- */}
        <PatientStories />

        {/* ---- Photographs (dark) ---- */}
        {gallery.length > 0 && (
          <section className={`${styles.band} ${styles.dark}`} aria-labelledby="photos-title">
            <div className={styles.container}>
              <Reveal>
                <Title id="photos-title" lead="What you will see" accent={`at ${clinic.name}.`} dark />
              </Reveal>
              <Reveal as="ul" className={styles.photos} stagger={90}>
                {gallery.map((image) => (
                  <li key={image.src}>
                    <figure className={styles.photoFrame}>
                      <Image
                        src={image.src}
                        alt={image.alt}
                        fill
                        sizes="(max-width: 767px) 31vw, 380px"
                        className={styles.photo}
                      />
                    </figure>
                    <span>{image.label}</span>
                  </li>
                ))}
              </Reveal>
              <p className={styles.linkRow}>
                <Link href={`/clinic/${clinic.slug}`} className={styles.textLinkLight}>
                  See every photograph of the {clinic.name} clinic{" "}
                  <ArrowRight size={15} aria-hidden="true" />
                </Link>
              </p>
            </div>
          </section>
        )}

        {/* ---- FAQ (ivory): accordion left, sticky help card right ---- */}
        <section className={`${styles.band} ${styles.ivory}`} aria-labelledby="faq-title">
          <div className={styles.container}>
            <div className={styles.faqLayout}>
              <Reveal className={styles.faqHead}>
                <Title id="faq-title" lead="Questions from patients" accent={`near ${area.areaName}.`} />
              </Reveal>
              <Reveal className={styles.faqList} stagger={50}>
                {area.faqs.map((faq, index) => (
                  <details key={faq.question} className={styles.faqItem} open={index === 0}>
                    <summary className={styles.faqSummary}>
                      <h3 className={styles.faqQuestion}>{faq.question}</h3>
                      <ChevronDown size={20} aria-hidden="true" className={styles.chevron} />
                    </summary>
                    <p className={styles.faqAnswer}>{faq.answer}</p>
                  </details>
                ))}
              </Reveal>
              <div className={styles.helpCol}>
                <Reveal delay={120}>
                  <aside className={styles.help} aria-labelledby="help-title">
                    <h3 id="help-title" className={styles.helpTitle}>
                      Still have a question?
                    </h3>
                    <p className={styles.helpText}>
                      Tell the {clinic.name} team what is bothering you and they will suggest a
                      suitable time to come in.
                    </p>
                    <div className={styles.helpActions}>
                      <AppButton href={clinic.tel} variant="primary">
                        <Phone size={15} aria-hidden="true" /> Call {clinic.phone}
                      </AppButton>
                      <a
                        href={whatsappUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className={styles.helpLink}
                      >
                        <MessageCircle size={15} aria-hidden="true" /> WhatsApp {whatsappPhone}
                        <span className={styles.srOnly}> (opens in a new tab)</span>
                      </a>
                    </div>
                  </aside>
                </Reveal>
              </div>
            </div>
          </div>
        </section>

        {/* ---- Explore (sand): links to the rest of the site ---- */}
        <section className={`${styles.band} ${styles.sand}`} aria-labelledby="explore-title">
          <div className={styles.container}>
            <Reveal>
              <Title id="explore-title" lead="Everything you need" accent="before your visit." />
            </Reveal>
            <Reveal className={styles.hub} stagger={80}>
              {exploreGroups.map((group) => (
                <nav key={group.heading} className={styles.hubCard} aria-label={group.heading}>
                  <h3 className={styles.hubTitle}>
                    <group.Icon size={18} aria-hidden="true" className={styles.hubIcon} />
                    {group.heading}
                  </h3>
                  <ul className={styles.hubList}>
                    {group.links.map((link) => (
                      <li key={link.href}>
                        <Link href={link.href} className={styles.hubLink}>
                          <span>{link.label}</span>
                          <ArrowRight size={15} aria-hidden="true" />
                        </Link>
                      </li>
                    ))}
                  </ul>
                </nav>
              ))}
            </Reveal>
          </div>
        </section>

        {/* ---- Booking (shared dark section, one clinic) ---- */}
        <ContactNextStep onlyClinic={bookingClinic} showHours={false} />
      </main>
      <Footer />
    </div>
  );
}
