import {
  ONLINE_CONSULT_PATH,
  SITE_NAME,
  SITE_URL,
  ESTABLISHED_YEAR,
  ctaPhone,
  onlineConsultWhatsappUrl,
  whatsappPhone,
  yearsSinceEstablished,
} from "@/lib/site-data";
import { clinicalTeam, type ClinicalTeamMember } from "@/lib/clinical-team";
import { clinicLocationSlugs } from "@/lib/clinic-data";
import {
  breadcrumbJsonLd,
  organizationJsonLd,
  websiteJsonLd,
} from "@/lib/structured-data";

/* ------------------------------------------------------------------
   /online-dental-consultation -- copy, FAQ and JSON-LD in one place, so
   the visible text and the structured data never drift apart.

   Owner brief (Dec 2026):
   - Dr. Safoora Talha, BDS, Cosmetic Dental Surgeon, gives a first-level
     consultation on a normal video call. No video app is named.
   - She examines on camera, advises and may suggest medicine. Treatment
     is never done online: she refers the patient to a branch.
   - WhatsApp (+91 8143701230) is the primary action; calls use
     +91 9246348485.
   - Fee and timings are NOT confirmed. They are "shared on WhatsApp".
     Do not add a price, duration or hours here (or in the JSON-LD)
     until the clinic confirms them.
   ------------------------------------------------------------------ */

export const PAGE_PATH = ONLINE_CONSULT_PATH;
export const PAGE_URL = `${SITE_URL}${PAGE_PATH}`;

export const META_TITLE = "Online Dental Consultation in Hyderabad | Video Call a Dentist";
export const META_DESCRIPTION =
  "Consult a dentist online by video call. Dr. Safoora Talha, BDS, Cosmetic Dental Surgeon at Neodent Dental Hospital, Hyderabad. Book on WhatsApp.";

/* Link-preview copy (WhatsApp, Facebook, Instagram, X). Shorter and
   written for a person tapping a shared link rather than a search
   result; WhatsApp cuts the description at about 80 characters. */
export const SHARE_TITLE = "Online Dental Consultation with Dr. Safoora Talha | Neodent";
export const SHARE_DESCRIPTION =
  "Talk to a dentist on a video call from home. Book on WhatsApp: +91 8143701230.";

export const BREADCRUMBS = [
  { name: "Home", path: "/" },
  { name: "Online Dental Consultation", path: PAGE_PATH },
];

/** The consulting doctor, read from lib/clinical-team.ts (never retyped). */
export const CONSULTING_DOCTOR: ClinicalTeamMember = (() => {
  const member = clinicalTeam.find((m) => m.id === "safoora");
  if (!member) throw new Error("clinical-team.ts: the safoora entry is missing");
  return member;
})();
export const DOCTOR_NAME = CONSULTING_DOCTOR.nameLines.join(" ");
export const DOCTOR_QUALIFICATION = "BDS";
export const DOCTOR_TITLE = "Cosmetic Dental Surgeon";
export const DOCTOR_ALT =
  "Dr. Safoora Talha, Cosmetic Dental Surgeon, online dental consultation at Neodent Dental Hospital";

export const FEE_NOTE = "Fee and available times are shared on WhatsApp.";

/* ---- Header -------------------------------------------------------- */
export const HEADER = {
  eyebrow: "Video consultation",
  titleLine: "Online dental consultation",
  titleAccent: "in Hyderabad.",
  lede: `Consult a dentist online from home. ${DOCTOR_NAME} examines your concern on a video call, explains what is going on and suggests medicine where it helps. If you need treatment, she tells you which Neodent branch to visit.`,
} as const;

/* ---- Fact strip under the header ----------------------------------
   The doctors-page strip. Every value is read from data: the years
   from the doctor's own "12+ years" line in clinical-team.ts, the
   branch count from clinic-data.ts, the years since 1994 from
   site-data.ts. "Video call" is the one text value. */
const DOCTOR_YEARS = (() => {
  const line = CONSULTING_DOCTOR.detailLines.find((l) => /\d+\+?\s*years/i.test(l));
  const match = line?.match(/(\d+)(\+?)/);
  if (!match) throw new Error("clinical-team.ts: the safoora entry has no years line");
  return { to: Number(match[1]), suffix: match[2] };
})();

export type OnlineConsultFact =
  | { key: string; text: string; label: string }
  | { key: string; to: number; suffix?: string; label: string };

export const FACTS: readonly OnlineConsultFact[] = [
  { key: "video", text: "Video call", label: "from home, no special app" },
  { key: "doctor", ...DOCTOR_YEARS, label: "years of experience" },
  {
    key: "branches",
    to: clinicLocationSlugs.length,
    label: "branches, Nampally and Mehdipatnam",
  },
  {
    key: "years",
    to: yearsSinceEstablished(),
    label: `years of specialist care, since ${ESTABLISHED_YEAR}`,
  },
];

/* ---- Section 2: common concerns ------------------------------------ */
export const CONCERNS_HEADING = {
  eyebrow: "What you can consult about",
  title: "When to consult",
  accent: "a dentist online.",
  lede: "A video consultation suits most first questions about your teeth and gums. Patients often consult us online about:",
} as const;

export const CONCERNS = [
  {
    title: "Toothache and sensitivity",
    text: "Pain when you bite, sensitivity to hot or cold, or a tooth that aches at night.",
  },
  {
    title: "Swollen or bleeding gums",
    text: "Gums that bleed when you brush, look swollen or feel sore.",
  },
  {
    title: "Mouth ulcers",
    text: "Ulcers or sore patches inside the cheeks, on the gums or on the tongue.",
  },
  {
    title: "Broken or chipped teeth",
    text: "A tooth or filling that has chipped, cracked or come loose.",
  },
  {
    title: "Wisdom tooth pain",
    text: "Pain or swelling at the back of the mouth as a wisdom tooth comes through.",
  },
  {
    title: "Bad breath",
    text: "Breath that stays unpleasant even with regular brushing.",
  },
  {
    title: "Smile and cosmetic questions",
    text: "Stained, uneven or gapped teeth, and which cosmetic options suit you.",
  },
  {
    title: "A second opinion",
    text: "Questions about a treatment plan or a diagnosis you have already been given.",
  },
] as const;

/* ---- Section 3: scope ---------------------------------------------- */
export const SCOPE_HEADING = {
  eyebrow: "What to expect",
  title: "What a video consultation",
  accent: "with a dentist covers.",
  plain: true,
  lede: "The online consultation is a first step. It helps you understand the problem and decide what to do next. Treatment always happens in the clinic.",
} as const;

export const SCOPE_ONLINE = {
  title: "On the video call",
  items: [
    `${DOCTOR_NAME} examines the area you show on camera`,
    "She explains the likely cause and your options",
    "She suggests medicine where it is appropriate",
    "She advises on care at home until you are seen",
    "She tells you whether you need to visit a branch",
  ],
} as const;

export const SCOPE_VISIT = {
  title: "Needs a visit to the clinic",
  items: [
    "Dental X-rays and an examination in the chair",
    "Fillings, root canal treatment and extractions",
    "Scaling, cleaning and gum treatment",
    "Crowns, implants, braces and smile treatments",
  ],
} as const;

export const EMERGENCY_NOTE = {
  title: "Do not wait for a video call if you have",
  text: "severe swelling of the face or jaw, a knocked-out tooth, an injury to the mouth, bleeding that will not stop, or a fever with tooth pain. Visit a Neodent branch or the nearest hospital emergency department.",
} as const;

/* ---- Section 4: steps ---------------------------------------------- */
export const STEPS_HEADING = {
  eyebrow: "How it works",
  title: "How to consult a dentist online",
  accent: "in five steps.",
} as const;

export const STEPS = [
  {
    title: "Message us on WhatsApp",
    text: `Tap the WhatsApp button and send the message that opens. You can also call ${ctaPhone}.`,
  },
  {
    title: "Describe your concern",
    text: "Tell us what is bothering you and for how long. Clear photos of the area help, but they are optional.",
  },
  {
    title: "Confirm a time and the fee",
    text: "We share the available times and the consultation fee on WhatsApp before anything is booked.",
  },
  {
    title: "Join the video call",
    text: `The consultation is a normal video call with ${DOCTOR_NAME}. Sit in good light so she can see inside your mouth clearly.`,
  },
  {
    title: "Get advice or a referral",
    text: "You get advice and, where needed, suggested medicine. If you need treatment, she tells you which branch to visit.",
  },
] as const;

/* ---- Section 5: FAQ (visible accordion and FAQPage JSON-LD) -------- */
export const FAQ_HEADING = {
  eyebrow: "Questions",
  title: "Online dentist in Hyderabad:",
  accent: "common questions.",
  plain: true,
} as const;

export const ONLINE_CONSULT_FAQ = [
  {
    question: "Can I consult a dentist online in Hyderabad?",
    answer: `Yes. Neodent Dental Hospital offers online video consultations with ${DOCTOR_NAME}, ${DOCTOR_QUALIFICATION}, ${DOCTOR_TITLE}. Book on WhatsApp at ${whatsappPhone}. You can consult from anywhere, and if you need treatment you can visit our Mehdipatnam or Nampally branch in Hyderabad.`,
  },
  {
    question: "Who will I speak to on the video call?",
    answer: `${DOCTOR_NAME}, ${DOCTOR_QUALIFICATION}, ${DOCTOR_TITLE} at Neodent Dental Hospital, with 12+ years of experience.`,
  },
  {
    question: "How does the online video consultation work?",
    answer: `Message us on WhatsApp, describe your concern and share photos if you have them. We confirm a time and the fee, and the consultation then takes place on a video call. ${DOCTOR_NAME} examines what you show on camera, explains the likely cause and advises on the next steps.`,
  },
  {
    question: "Do I need a special app for the video call?",
    answer: "No special app is needed. The consultation is a normal video call, and we share the details when your time is confirmed.",
  },
  {
    question: "Can the dentist suggest medicine online?",
    answer: `Yes, where it is appropriate. After examining your concern on video, ${DOCTOR_NAME} can suggest medicine to relieve symptoms such as pain or swelling. Some problems cannot be judged without an X-ray or an examination in the chair, and for those she will ask you to visit a branch.`,
  },
  {
    question: "What if I need treatment after the consultation?",
    answer: "Treatment is not done online. If you need a filling, root canal treatment, an extraction, a cleaning or any other procedure, you will be referred to the Neodent branch at Mehdipatnam or Nampally. You can book the visit on the same WhatsApp chat or by phone.",
  },
  {
    question: "How much does an online dental consultation cost?",
    answer: "The consultation fee and the available times are shared on WhatsApp before you book, so you know both before you confirm.",
  },
  {
    question: "When should I visit a clinic instead of consulting online?",
    answer: "Visit in person, or go to the nearest hospital emergency department, if you have severe swelling of the face or jaw, a knocked-out tooth, an injury to the mouth, bleeding that will not stop, or a fever with tooth pain. A video call cannot replace an examination in these situations.",
  },
] as const;

/* ---- Section 6: branches ------------------------------------------- */
export const VISIT_HEADING = {
  eyebrow: "Prefer to visit?",
  title: "See a dentist at our",
  accent: "Hyderabad branches.",
  lede: "If you would rather be seen in person, or you need treatment, visit Neodent Dental Hospital at Nampally or Mehdipatnam.",
} as const;

/* ---- Section 7: closing -------------------------------------------- */
export const CLOSING = {
  title: "Book your online",
  accent: "dental consultation.",
  text: `Send us a message on WhatsApp to arrange a video consultation with ${DOCTOR_NAME}.`,
} as const;

/* ---- JSON-LD -------------------------------------------------------
   BreadcrumbList, MedicalWebPage, Person (the doctor), Service (the
   online consultation) and FAQPage. No price, hours, duration, ratings
   or reviews: none of them is confirmed. */
export function onlineConsultJsonLd() {
  const personId = `${PAGE_URL}#dr-safoora-talha`;
  const serviceId = `${PAGE_URL}#service`;
  const orgRef = { "@id": organizationJsonLd["@id"] };

  return [
    breadcrumbJsonLd(BREADCRUMBS),
    {
      "@context": "https://schema.org",
      "@type": "MedicalWebPage",
      "@id": `${PAGE_URL}#webpage`,
      name: META_TITLE,
      url: PAGE_URL,
      description: META_DESCRIPTION,
      inLanguage: "en-IN",
      /* The share card in app/online-dental-consultation/. */
      primaryImageOfPage: {
        "@type": "ImageObject",
        url: `${PAGE_URL}/opengraph-image.jpg`,
        width: 1200,
        height: 630,
      },
      about: { "@id": serviceId },
      mentions: { "@id": personId },
      isPartOf: { "@id": websiteJsonLd["@id"] },
      publisher: orgRef,
    },
    {
      "@context": "https://schema.org",
      "@type": "Person",
      "@id": personId,
      name: DOCTOR_NAME,
      honorificPrefix: "Dr.",
      honorificSuffix: DOCTOR_QUALIFICATION,
      jobTitle: DOCTOR_TITLE,
      worksFor: orgRef,
      ...(CONSULTING_DOCTOR.image
        ? { image: new URL(CONSULTING_DOCTOR.image, SITE_URL).toString() }
        : {}),
      url: PAGE_URL,
    },
    {
      "@context": "https://schema.org",
      "@type": "Service",
      "@id": serviceId,
      name: "Online dental consultation by video call",
      serviceType: "Online dental consultation",
      description: `A first-level dental consultation on a video call with ${DOCTOR_NAME}, ${DOCTOR_QUALIFICATION}, ${DOCTOR_TITLE}. She examines the concern on camera, advises and may suggest medicine, and refers patients who need treatment to a Neodent branch in Hyderabad.`,
      url: PAGE_URL,
      provider: orgRef,
      brand: { "@type": "Brand", name: SITE_NAME },
      areaServed: { "@type": "City", name: "Hyderabad" },
      availableChannel: {
        "@type": "ServiceChannel",
        name: "WhatsApp",
        serviceUrl: onlineConsultWhatsappUrl,
        servicePhone: {
          "@type": "ContactPoint",
          telephone: "+91-9246348485",
          contactType: "Online dental consultation booking",
          areaServed: "IN",
        },
      },
    },
    {
      "@context": "https://schema.org",
      "@type": "FAQPage",
      "@id": `${PAGE_URL}#faq`,
      mainEntity: ONLINE_CONSULT_FAQ.map(({ question, answer }) => ({
        "@type": "Question",
        name: question,
        acceptedAnswer: { "@type": "Answer", text: answer },
      })),
    },
  ];
}
