import type { Metadata } from "next";
import { DoctorProfileClientChrome } from "./DoctorProfileClientChrome";
import { SITE_NAME, SITE_URL, founder } from "@/lib/site-data";
import { featuredTreatmentTitle } from "@/lib/featured-treatment-catalog";
import { SIRAJ_NAME, SIRAJ_PATH } from "@/lib/pages/dr-siraj-content";

/* ------------------------------------------------------------------
   Doctor profile -- Dr. Mohd. Siraj Ur Rahman (/doctors/dr-siraj-ur-rahman),
   founder and director of Neodent. Same metadata pattern as
   app/doctors/dr-miftah-ur-rahman/page.tsx: absolute title, self
   canonical, og:type "profile" and a doctor-specific 1200x630 image
   (scripts/derive-og-siraj.mjs).
   ------------------------------------------------------------------ */

const title = `${SIRAJ_NAME} | Prosthodontist & Implantologist Hyderabad`;
const description =
  "Dr. Mohd. Siraj Ur Rahman, BDS, FCIP, MDS: prosthodontist and implantologist; founded Neodent Dental Hospital, Hyderabad, in 1994. Mehdipatnam, Nampally.";
const url = `${SITE_URL}${SIRAJ_PATH}`;

const ogImage = "/assets/dr-siraj/og-dr-siraj-ur-rahman-1200x630.jpg";

/* Portrait referenced by the Person entity -- spaces encoded for the
   absolute URL form schema.org/Google prefer. */
const portraitUrl = `${SITE_URL}/assets/${encodeURIComponent("Dr. Mohd. Siraj Ur Rahman - Neodent Dental Hospital Hyd.png")}`;

export const metadata: Metadata = {
  title: { absolute: title },
  description,
  alternates: {
    canonical: SIRAJ_PATH,
  },
  robots: {
    index: true,
    follow: true,
  },
  openGraph: {
    title,
    description,
    url: SIRAJ_PATH,
    siteName: SITE_NAME,
    locale: "en_IN",
    type: "profile",
    images: [
      {
        url: ogImage,
        width: 1200,
        height: 630,
        alt: "Dr. Mohd. Siraj Ur Rahman, founder and director of Neodent Dental Hospital, Hyderabad",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title,
    description,
    images: [ogImage],
  },
};

/**
 * Page-level JSON-LD: ProfilePage wrapping a Person/Physician, plus a
 * BreadcrumbList. Every value matches text visible on the page. Same
 * exclusions as the Dr. Miftah profile: NO Review / AggregateRating /
 * FAQPage / MedicalProcedure schema and NO dateModified (a date-only
 * value fails Search Console; scripts/verify-jsonld.mjs guards this).
 * The Organization entity (lib/structured-data.ts) names this person as
 * its founder by the same @id.
 */
const doctorJsonLd = [
  {
    "@context": "https://schema.org",
    "@type": "ProfilePage",
    "@id": `${url}/#profilepage`,
    url,
    mainEntity: {
      "@type": ["Person", "Physician"],
      "@id": `${url}/#person`,
      name: SIRAJ_NAME,
      jobTitle: "Prosthodontist & Implantologist",
      image: portraitUrl,
      url,
      worksFor: { "@id": `${SITE_URL}/#organization` },
      affiliation: "Osmania Government Dental College & Hospital",
      /* "Dentistry" is the schema.org MedicalSpecialty enum value;
         "Prosthodontics"/"Implantology" are not, so they stay as free
         text in knowsAbout. */
      medicalSpecialty: "Dentistry",
      knowsAbout: [
        "Prosthodontics",
        "Implantology",
        featuredTreatmentTitle("dental-implants"),
        featuredTreatmentTitle("full-mouth-rehabilitation"),
      ],
      hasCredential: founder.qualifications
        .split(" \u00b7 ")
        .map((name) => ({ "@type": "EducationalOccupationalCredential", name })),
    },
  },
  {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    "@id": `${url}/#breadcrumb`,
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Home", item: SITE_URL },
      { "@type": "ListItem", position: 2, name: "Doctors", item: `${SITE_URL}/doctors` },
      { "@type": "ListItem", position: 3, name: SIRAJ_NAME, item: url },
    ],
  },
];

export default function Page() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(doctorJsonLd) }}
      />
      <DoctorProfileClientChrome />
    </>
  );
}
