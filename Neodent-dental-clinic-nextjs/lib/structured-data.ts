import { SITE_NAME, SITE_URL } from "@/lib/site-data";
import { clinicLocations } from "@/lib/clinic-data";
import { areaClinicSlugs, areaPages, publishedAreaSlugs } from "@/lib/area-data";

/**
 * JSON-LD structured data for the site, built entirely from verified
 * data already established in lib/site-data.ts (phones, addresses,
 * hours). Nothing here is fabricated:
 *
 * - No review/rating schema (Google's review-snippet requirements for
 *   AggregateRating/Review markup cannot be safely satisfied here --
 *   the on-page Google rating is a third-party figure, not
 *   first-party collected reviews).
 * - No sameAs (no verified social profile URLs exist in the project).
 * - No awards/certifications/patient-count claims in structured data,
 *   even though some appear as page copy, since this schema layer is
 *   scoped to identity + location facts only.
 *
 * Both Mehdipatnam and Nampally are represented as distinct schema.org
 * Dentist entities (a specialization of MedicalBusiness/LocalBusiness)
 * so search engines can associate Neodent with two real, separate
 * physical locations rather than one generic business.
 *
 * `openingHours` uses the schema.org day-range + 24h time format
 * (e.g. "Mo-Sa 16:00-20:00"). Both branches close Sundays, per the
 * site's own "Sunday holiday" note (see QuestionsContact.tsx).
 */

const organizationId = `${SITE_URL}/#organization`;

export const organizationJsonLd = {
  "@context": "https://schema.org",
  "@type": "MedicalOrganization",
  "@id": organizationId,
  name: SITE_NAME,
  url: SITE_URL,
  logo: `${SITE_URL}/assets/Neodent%20dental%20hospital%20hyderabad%20logo.jpeg`,
  foundingDate: "1994",
  /* The founder's Person entity lives on his profile page
     (app/doctors/dr-siraj-ur-rahman/page.tsx); referenced by @id. */
  founder: { "@id": `${SITE_URL}/doctors/dr-siraj-ur-rahman/#person` },
  /* Instagram is the verified profile URL already rendered in the
     footer. The footer Facebook URL is a /photos deep link - add it
     here only after the client confirms the canonical profile URL. */
  sameAs: ["https://www.instagram.com/neodent.dental/"],
};

function locationJsonLd(
  clinic: (typeof clinicLocations)[keyof typeof clinicLocations],
) {
  const url = `${SITE_URL}/clinic/${clinic.slug}`;
  /* Localities with a published area page that routes to this clinic,
     as primary or as an associated second clinic (areaClinicSlugs).
     Empty until an area passes the publish gate. */
  const areaServed = publishedAreaSlugs()
    .map((slug) => areaPages[slug])
    .filter((area) => areaClinicSlugs(area).includes(clinic.slug))
    .map((area) => ({ "@type": "Place", name: `${area.areaName}, Hyderabad` }));

  return {
    "@context": "https://schema.org",
    "@type": "Dentist",
    "@id": `${url}#clinic`,
    name: SITE_NAME,
    parentOrganization: { "@id": organizationId },
    url,
    telephone: clinic.tel.replace("tel:", ""),
    address: {
      "@type": "PostalAddress",
      ...clinic.structuredAddress,
    },
    openingHours: clinic.schemaOpeningHours,
    hasMap: clinic.directions,
    ...(areaServed.length > 0 ? { areaServed } : {}),
    image: [
      new URL(clinic.primaryImage.src, SITE_URL).toString(),
      new URL(clinic.secondaryImage.src, SITE_URL).toString(),
    ],
  };
}

export const mehdipatnamJsonLd = locationJsonLd(clinicLocations.mehdipatnam);
export const nampallyJsonLd = locationJsonLd(clinicLocations.nampally);

export const websiteJsonLd = {
  "@context": "https://schema.org",
  "@type": "WebSite",
  "@id": `${SITE_URL}/#website`,
  name: SITE_NAME,
  url: SITE_URL,
};

/**
 * BreadcrumbList for a page. `path` values are site-relative ("/" for
 * the home page); each `item` is an absolute URL built from SITE_URL.
 */
export function breadcrumbJsonLd(items: { name: string; path: string }[]) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((entry, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: entry.name,
      item: entry.path === "/" ? SITE_URL : `${SITE_URL}${entry.path}`,
    })),
  };
}

/** All site-wide JSON-LD blocks, rendered once from the root layout. */
export const siteJsonLd = [
  organizationJsonLd,
  mehdipatnamJsonLd,
  nampallyJsonLd,
  websiteJsonLd,
];
