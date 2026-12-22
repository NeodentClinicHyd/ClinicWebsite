import { clinicLocations, type ClinicLocationSlug } from "@/lib/clinic-data";
import type { FeaturedTreatmentId } from "@/lib/featured-treatment-catalog";

/* ------------------------------------------------------------------
   Area pages (/areas/[slug]).

   An area page is NOT a clinic. It tells a patient in a named locality
   which real Neodent clinic to use, how to reach it, and when it is open.
   Every area record points at a real entry in `clinicLocations`
   (`primaryClinicSlug`). Branch facts (address, phones, hours, images)
   are never copied here; they are read from lib/clinic-data.ts.

   PUBLISH GATE (docs/seo/NEODENT_LOCAL_SEO_GROWTH_STRATEGY_2026.md, 16.5)
   A record becomes a URL, a sitemap entry and an internal link only when
   every gate in `areaPublishIssues()` passes. Until then:
     - `next dev` renders it with a draft banner, noindex, and a list of
       what is still missing, so the page can be reviewed.
     - `next build` / production does not generate it at all (true 404).

   Nothing in `directions` may be written from imagination. Routes, travel
   times, landmarks, parking and transit details come from the clinic and
   are dated by `factsVerifiedOn`.
   ------------------------------------------------------------------ */

export const areaSlugs = [
  "abids",
  "himayat-nagar",
  "malakpet",
  "basheer-bagh",
  "banjara-hills",
  "santosh-nagar",
  "afzalgunj",
] as const;
export type AreaSlug = (typeof areaSlugs)[number];

export type AreaFaq = { question: string; answer: string };

export type AreaFact = { label: string; detail: string };

export type AreaDirections = {
  /** Where the route starts, named as locals say it. */
  startingPoint?: string;
  /** Step-by-step route to the primary clinic, supplied by the clinic. */
  route: string[];
  /** What the patient sees on arrival: side of road, entrance, floors. */
  finalApproach?: string;
  /** Measured travel times; the date is `travelTimesMeasuredOn`. */
  travelTimes: { label: string; value: string }[];
  /** ISO date (YYYY-MM-DD) the travel times were measured. */
  travelTimesMeasuredOn?: string;
  /** Real landmarks a local resident would use. */
  landmarks: { name: string; detail: string }[];
  /** Metro, bus, train, auto/cab: one entry per mode. */
  publicTransport?: AreaFact[];
  /** Car, two-wheeler, busy times. */
  parking?: AreaFact[];
  /** Step-free access and drop-off. */
  accessibility?: AreaFact[];
};

/** Route to the secondary clinic for patients who need its hours. */
export type AreaEveningRoute = { route: string; distance: string; time: string };

export type AreaLocalInfo = {
  /** Treatments patients from this area most often come in for. */
  commonTreatments: string[];
  /** One sentence on who comes from this area. */
  patientNote: string;
  languages: string[];
};

export type AreaPage = {
  slug: AreaSlug;
  areaName: string;
  primaryClinicSlug: ClinicLocationSlug;
  /** Named once on the page, for the hours that the primary clinic does not cover. */
  secondaryClinicSlug?: ClinicLocationSlug;
  seo: { title: string; description: string };
  h1: string;
  heroLede: string;
  localIntro: { title: string; paragraphs: string[] };
  directions: AreaDirections;
  /** Shown with the secondary clinic in "Which clinic should you visit". */
  eveningRoute?: AreaEveningRoute;
  localInfo?: AreaLocalInfo;
  /** Index into NAMPALLY_SPACES_IMAGES for the hero photo card. */
  heroPhoto: number;
  /** Indexes into NAMPALLY_SPACES_IMAGES for the photo band; each area shows a different set. */
  galleryPick: number[];
  treatmentIds: readonly FeaturedTreatmentId[];
  faqs: AreaFaq[];
  relatedAreaSlugs: AreaSlug[];
  /** Flip to true only after the clinic has supplied and signed off the facts. */
  published: boolean;
  /** ISO date (YYYY-MM-DD) the clinic's route and landmark facts were verified. */
  factsVerifiedOn?: string;
  /** ISO date (YYYY-MM-DD) of owner sign-off, mirrored in docs/internal-pages/areas-<slug>/OWNERSHIP.md. */
  signedOffOn?: string;
};

const allTreatmentIds = [
  "dental-implants",
  "root-canal-treatment",
  "braces-orthodontics",
  "smile-design",
  "composite-build-up",
  "full-mouth-rehabilitation",
  "scaling-polishing",
] as const satisfies readonly FeaturedTreatmentId[];

/* Facts about the Nampally entrance itself. They are the same whichever
   area the patient comes from, so they are written once. Supplied and
   verified by the clinic on 2026-12-10. */
const nampallyFinalApproach =
  "Coming from Chapel Road, the clinic is on the left side of Chirag Ali Lane, inside the Medwin Hospital Complex, under Metro Pillar #A1270. A ground-level street-front entrance opens into reception, and an internal staircase leads to the consultation and treatment floor.";

const nampallyParking: AreaFact[] = [
  {
    label: "Cars",
    detail:
      "Paid visitor parking inside the Raghav Ratna Towers / Medwin Hospital Complex compound, plus a few street-side slots on Chirag Ali Lane.",
  },
  {
    label: "Two-wheelers",
    detail: "Parking bays along the Raghav Ratna Towers / Chirag Ali Lane frontage.",
  },
  {
    label: "Busy times",
    detail:
      "Street-side parking fills up fastest between 11:30 AM and 2:30 PM on weekdays, because of Medwin Hospital outpatient traffic.",
  },
];

const nampallyAccessibility: AreaFact[] = [
  {
    label: "Step-free access",
    detail:
      "The street entrance and reception are at ground level, but treatment rooms are up an internal staircase. Elderly patients and wheelchair users should call +91 90305 98081 before arriving so the team can arrange ground-level assistance.",
  },
  {
    label: "Drop-off",
    detail:
      "Autos and cars can pull up at the clinic entrance on Chirag Ali Lane without crossing a road divider.",
  },
];

const neodentLanguages = ["Telugu", "Urdu", "Hindi", "English"];

export const areaPages: Record<AreaSlug, AreaPage> = {
  abids: {
    slug: "abids",
    areaName: "Abids",
    primaryClinicSlug: "nampally",
    secondaryClinicSlug: "mehdipatnam",
    seo: {
      title: "Dental Hospital Near Abids, Hyderabad | Neodent",
      description:
        "Dental hospital near Abids: Neodent Nampally, 850 m from Abids GPO. Root canal, implants, full mouth rehab, braces. Mon-Sat 10:30 AM-5 PM. +91 90305 98081.",
    },
    h1: "Dental Hospital Near Abids, Hyderabad",
    heroLede:
      "Neodent's Nampally clinic is about 850 metres from Abids GPO, a short walk or a few minutes by auto. Here is how to get there, where to park and which clinic suits your timing.",
    localIntro: {
      title: "Why patients from Abids choose Neodent.",
      paragraphs: [
        "If you live or work around Abids, the Neodent clinic to contact first is our Nampally clinic. To avoid a wasted journey, it is worth saying plainly that the clinic is in Nampally, not in Abids. You will find it inside the Medwin Hospital Complex, in Raghav Ratna Towers on Chirag Ali Lane, and the full address is given on this page.",
        "Nampally works as a daytime clinic, which suits people who can step out during working hours. From Abids GPO it is a 10-minute walk along Chapel Road, or a few minutes by auto, so it is a practical choice for a check-up, a toothache that needs attention or the first visit of a longer treatment plan.",
        "Neodent has been treating patients in Hyderabad since 1994, and the Nampally team can advise you on implants, root canal treatment, braces, smile design, composite build-ups, scaling and full mouth rehabilitation. If you can only come in the evening, our Mehdipatnam clinic opens later in the day, as explained further down this page.",
      ],
    },
    directions: {
      startingPoint: "Abids GPO Circle (General Post Office junction)",
      route: [
        "From Abids GPO Circle, head west onto Chapel Road towards Nampally.",
        "Continue straight past the Hotel Royalton commercial stretch for about 450 metres.",
        "Turn onto Chirag Ali Lane towards the Medwin Hospital Complex.",
        "Go about 250 metres down Chirag Ali Lane to Metro Pillar #A1270, outside Raghav Ratna Towers and the Medwin Hospital Complex.",
      ],
      finalApproach: nampallyFinalApproach,
      travelTimes: [
        { label: "Car or auto", value: "about 5–8 min at 11 AM, 12–18 min at 6 PM (about 850 m)" },
        { label: "Two-wheeler", value: "about 4–6 min at 11 AM, 8–12 min at 6 PM" },
        { label: "Walking", value: "about 10–12 min via Chapel Road and Chirag Ali Lane" },
      ],
      travelTimesMeasuredOn: "2026-12-10",
      landmarks: [
        {
          name: "Abids GPO Circle",
          detail: "The starting junction, about 800 metres east of the clinic. Take Chapel Road west from here.",
        },
        {
          name: "Raghav Ratna Towers",
          detail: "The commercial complex right next to the Neodent entrance on Chirag Ali Lane.",
        },
        {
          name: "Medwin Hospital Complex and Metro Pillar #A1270",
          detail: "The clinic is inside the Medwin Hospital Complex, directly under Pillar #A1270.",
        },
      ],
      publicTransport: [
        {
          label: "Metro",
          detail:
            "Nampally Metro Station (Red Line) is about 230 m from the clinic, a 3-minute walk from Exit Gate C towards Chapel Road. Gandhi Bhavan Metro Station is about 330 m (5 minutes' walk) from Abids GPO.",
        },
        {
          label: "Bus",
          detail:
            "TSRTC routes 8A, 217, 218 and 127K stop at the Abids GPO and Gandhi Bhavan bus stops, a 5–9 minute walk from Chirag Ali Lane.",
        },
        {
          label: "Auto or cab",
          detail: "Drivers know \"Medwin Hospital, Chirag Ali Lane\" without further directions.",
        },
      ],
      parking: nampallyParking,
      accessibility: nampallyAccessibility,
    },
    eveningRoute: {
      route: "Nampally Station Road → Lakdikapul → Masab Tank flyover → Humayun Nagar",
      distance: "about 5.5 km",
      time: "about 18–25 min by auto or two-wheeler",
    },
    localInfo: {
      commonTreatments: [
        "root canal treatment",
        "dental implants",
        "crowns and bridges",
        "scaling and polishing",
        "composite fillings",
      ],
      patientNote:
        "Patients walk in or are referred from the residential and commercial streets around Abids every day.",
      languages: neodentLanguages,
    },
    heroPhoto: 1,
    galleryPick: [0, 3, 5],
    treatmentIds: allTreatmentIds,
    faqs: [
      {
        question: "Can I walk to Neodent Nampally from Abids GPO?",
        answer:
          "Yes. It is about an 850-metre walk (10–12 minutes) west along Chapel Road and into Chirag Ali Lane, ending at the Medwin Hospital Complex by Metro Pillar #A1270.",
      },
      {
        question: "Is it faster to take an auto or the Metro from Abids?",
        answer:
          "An auto or two-wheeler is usually faster. It takes 5–8 minutes in daytime traffic, which is quicker than walking to Gandhi Bhavan Metro Station to ride a single stop.",
      },
      {
        question: "Where should I park if I drive from Abids for a late-morning appointment?",
        answer:
          "Use the paid visitor parking inside the Raghav Ratna Towers / Medwin Hospital compound, or arrive before 11:30 AM to find a street-side bay on Chirag Ali Lane.",
      },
      {
        question: "Is the Neodent clinic located in Abids?",
        answer:
          "No. The clinic that serves patients from Abids is in Nampally, inside the Medwin Hospital Complex at Raghav Ratna Towers, Chirag Ali Lane. The page above gives the full address and a map link.",
      },
      {
        question: "Can I visit the Nampally clinic on a Sunday?",
        answer:
          "No. Both Neodent clinics are open Monday to Saturday and closed on Sundays. The opening hours for each clinic are at the top of this page and in the clinic comparison.",
      },
      {
        question: "What should I do if I can only come after work in the evening?",
        answer:
          "The Nampally clinic closes at 5:00 PM. For a later appointment, Neodent's Mehdipatnam clinic is open from 4:00 PM to 8:00 PM, Monday to Saturday. Call ahead to confirm availability before you travel.",
      },
      {
        question: "How do I book an appointment from Abids?",
        answer:
          "Call the Nampally clinic on +91 90305 98081, or message Neodent on WhatsApp at +91 81437 01230. You can also send an enquiry from the contact page.",
      },
      {
        question: "Which dental treatments are available near Abids?",
        answer:
          "Patients from Abids are seen at Neodent's Nampally clinic, about 850 metres from Abids GPO. The clinic offers root canal treatment, dental implants, full mouth rehabilitation, braces and orthodontics, smile design and cosmetic dentistry, composite build-up, and scaling and polishing. Each treatment has its own page on this site.",
      },
    ],
    relatedAreaSlugs: ["himayat-nagar", "malakpet", "basheer-bagh", "afzalgunj"],
    published: true,
    factsVerifiedOn: "2026-12-10",
    signedOffOn: "2026-12-10",
  },

  "himayat-nagar": {
    slug: "himayat-nagar",
    areaName: "Himayat Nagar",
    primaryClinicSlug: "nampally",
    secondaryClinicSlug: "mehdipatnam",
    seo: {
      title: "Dental Hospital Near Himayat Nagar, Hyderabad | Neodent",
      description:
        "Dental hospital near Himayat Nagar: Neodent Nampally, 2.8 km away. Root canal, implants, full mouth rehab, braces. Mon-Sat 10:30 AM-5 PM. +91 90305 98081.",
    },
    h1: "Dental Hospital Near Himayat Nagar, Hyderabad",
    heroLede:
      "Patients from Himayat Nagar can book at Neodent's Nampally clinic, about 2.8 km away via Basheerbagh. Here is the route, the buses that run there and how to reach the team.",
    localIntro: {
      title: "Dental care for patients from Himayat Nagar.",
      paragraphs: [
        "Choosing a dentist is easier when you know exactly where to go and when the doors are open. For patients in Himayat Nagar, Neodent recommends the Nampally clinic. It is located in the Medwin Hospital Complex, Raghav Ratna Towers, Chirag Ali Lane, Mahesh Nagar Colony, and it is the only Neodent clinic that is open through the middle of the day.",
        "The clinic is about 2.8 km from Himayat Nagar Main Road, straight down Basheerbagh past LB Stadium, and TSRTC bus 236 covers most of the way. If you are unsure whether your concern needs an urgent visit or a planned appointment, the quickest route is to call or send a WhatsApp message first. Tell the team what is bothering you, and they can suggest a suitable time to come in.",
        "Neodent's founding clinic opened in Hyderabad in 1994, and the same standards of specialist-led care apply at Nampally. Treatments you can ask about include dental implants, root canal treatment, braces and orthodontics, smile design, composite build-up, scaling and polishing, and full mouth rehabilitation. Each has its own page on this website with detailed information.",
      ],
    },
    directions: {
      startingPoint: "Himayat Nagar Main Road, near Liberty Junction and the Telugu Academy",
      route: [
        "From Himayat Nagar Main Road, head south towards Liberty Junction.",
        "Continue straight onto Basheerbagh Main Road, past LB Stadium and Nizam College.",
        "Go straight across Gunfoundry Junction to Abids GPO Circle.",
        "Turn right onto Chapel Road and continue into Chirag Ali Lane to the Medwin Hospital Complex (Metro Pillar #A1270).",
      ],
      finalApproach: nampallyFinalApproach,
      travelTimes: [
        { label: "Car or auto", value: "about 12–16 min at 11 AM, 22–30 min at 6 PM (about 2.8 km)" },
        { label: "Two-wheeler", value: "about 9–12 min at 11 AM, 15–20 min at 6 PM" },
        { label: "Bus and walk", value: "about 20–25 min off-peak, 28–35 min at peak times" },
      ],
      travelTimesMeasuredOn: "2026-12-10",
      landmarks: [
        {
          name: "Liberty Junction and LB Stadium",
          detail: "You pass these as you leave Himayat Nagar onto Basheerbagh Main Road.",
        },
        {
          name: "Nizam College and Gunfoundry Junction",
          detail: "Halfway along the Basheerbagh stretch. Go straight on towards Abids.",
        },
        {
          name: "Abids GPO Circle",
          detail: "Turn right here onto Chapel Road towards Chirag Ali Lane.",
        },
        {
          name: "Medwin Hospital Complex and Metro Pillar #A1270",
          detail: "The clinic is inside the Medwin Hospital Complex on Chirag Ali Lane.",
        },
      ],
      publicTransport: [
        {
          label: "Bus",
          detail:
            "TSRTC route 236 runs from Himayat Nagar via Liberty and Basheerbagh to Abids and Nampally. Routes 40N, 57S and 113M/216 also stop at Abids or Nampally. Each leaves a 5–7 minute walk to Chirag Ali Lane.",
        },
        {
          label: "Metro",
          detail:
            "Himayat Nagar Main Road has no Red Line station. Nampally Metro Station is about 230 m (3 minutes' walk) from the clinic, but a direct auto or bus via Basheerbagh is usually faster.",
        },
        {
          label: "Auto or cab",
          detail: "Ask for \"Medwin Hospital, Chirag Ali Lane, via Basheerbagh and Abids\".",
        },
      ],
      parking: nampallyParking,
      accessibility: nampallyAccessibility,
    },
    eveningRoute: {
      route: "Liberty Junction → Lakdikapul → Masab Tank flyover → Humayun Nagar",
      distance: "about 6.8 km",
      time: "about 22–30 min by auto or car",
    },
    localInfo: {
      commonTreatments: [
        "dental implants",
        "braces and orthodontics",
        "smile design",
        "root canal treatment",
        "full mouth rehabilitation",
      ],
      patientNote:
        "Families, students and office-goers from Himayat Nagar and Liberty visit the clinic regularly.",
      languages: neodentLanguages,
    },
    heroPhoto: 2,
    galleryPick: [3, 4, 6],
    treatmentIds: allTreatmentIds,
    faqs: [
      {
        question: "Which route avoids afternoon traffic between Himayat Nagar and Neodent Nampally?",
        answer:
          "Old MLA Quarters Road → Hyderguda → King Koti → Abids GPO usually moves faster during school and office rush hours than the main Basheerbagh and Gunfoundry stretch.",
      },
      {
        question: "Is there a direct TSRTC bus from Himayat Nagar to the Nampally clinic?",
        answer:
          "Yes. TSRTC bus 236 runs from Himayat Nagar through Liberty and Basheerbagh to Abids and Nampally. From the stop it is a 5–7 minute walk down Chirag Ali Lane.",
      },
      {
        question: "If I finish work in Himayat Nagar after 4:30 PM, which clinic should I visit?",
        answer:
          "Nampally closes at 5:00 PM, so book an evening slot at the Mehdipatnam clinic instead. It is open 4:00 PM to 8:00 PM and is about 22–30 minutes away via Lakdikapul and Masab Tank.",
      },
      {
        question: "Which Neodent clinic should I contact from Himayat Nagar?",
        answer:
          "Start with the Nampally clinic, which is the clinic this page is written for. Its address is Medwin Hospital Complex, Raghav Ratna Towers, Chirag Ali Lane, Nampally. Call before you set out so the team can confirm a time.",
      },
      {
        question: "Can I send a message instead of calling?",
        answer:
          "Yes. Neodent has a WhatsApp number, +91 81437 01230, and a general enquiry line on +91 92463 48485. You can also use the enquiry form on the contact page.",
      },
      {
        question: "Is there an evening option if the Nampally hours do not suit me?",
        answer:
          "Yes. Neodent's Mehdipatnam clinic is open Monday to Saturday from 4:00 PM to 8:00 PM, so it covers the evening hours after Nampally closes at 5:00 PM.",
      },
      {
        question: "Which dental treatments are available near Himayat Nagar?",
        answer:
          "Patients from Himayat Nagar are seen at Neodent's Nampally clinic, about 2.8 km away via Basheerbagh. The clinic offers root canal treatment, dental implants, full mouth rehabilitation, braces and orthodontics, smile design and cosmetic dentistry, composite build-up, and scaling and polishing. Each treatment has its own page on this site.",
      },
    ],
    relatedAreaSlugs: ["abids", "malakpet", "basheer-bagh", "banjara-hills"],
    published: true,
    factsVerifiedOn: "2026-12-10",
    signedOffOn: "2026-12-10",
  },

  malakpet: {
    slug: "malakpet",
    areaName: "Malakpet",
    primaryClinicSlug: "nampally",
    secondaryClinicSlug: "mehdipatnam",
    seo: {
      title: "Dental Hospital Near Malakpet, Hyderabad | Neodent",
      description:
        "Dental hospital near Malakpet: Neodent Nampally, 4 Metro stops away. Root canal, implants, full mouth rehab, braces. Mon-Sat 10:30 AM-5 PM. +91 90305 98081.",
    },
    h1: "Dental Hospital Near Malakpet, Hyderabad",
    heroLede:
      "If you are in Malakpet and looking for a dental hospital, Neodent's Nampally clinic is the branch to contact, four stops away on the Metro Red Line. Here are the route, the address and the treatments you can ask about.",
    localIntro: {
      title: "A dental hospital for patients from Malakpet.",
      paragraphs: [
        "Neodent does not have a clinic in Malakpet, and we would rather say so than let you search for one. Patients from Malakpet come to our Nampally clinic, which is inside the Medwin Hospital Complex at Raghav Ratna Towers, on Chirag Ali Lane in Mahesh Nagar Colony. This page sets out what you need to know before making the trip.",
        "The quickest way there is the Metro: four stops on the Red Line from Malakpet to Nampally, then a three-minute walk. Nampally is a daytime clinic, so it suits patients who can visit during the day. Anyone who needs an evening slot can look at Neodent's Mehdipatnam clinic instead, described further down this page.",
        "Whether you need a routine scaling, a root canal, an implant consultation or a longer plan such as braces or full mouth rehabilitation, the first step is the same: speak to the clinic, describe your concern and confirm an appointment time. The team at Nampally will tell you what to expect, and you can read more about each treatment on its own page before you come.",
      ],
    },
    directions: {
      startingPoint: "Malakpet X Roads, by Malakpet Metro and railway station",
      route: [
        "From Malakpet X Roads, head north-west on NH-65 (Malakpet–Chaderghat Main Road) towards Chaderghat.",
        "Cross the Musi River on Chaderghat Bridge and continue straight onto Koti / Bank Street.",
        "Follow the main road straight from Koti to Abids GPO Circle.",
        "Continue west from Abids GPO onto Chapel Road and turn into Chirag Ali Lane to the Medwin Hospital Complex (Metro Pillar #A1270).",
      ],
      finalApproach: nampallyFinalApproach,
      travelTimes: [
        {
          label: "Metro (Red Line)",
          value: "about 12–15 min door to door at any time of day (7–10 min ride, 4 stops, then a 3-minute walk)",
        },
        { label: "Car or auto", value: "about 15–20 min at 11 AM, 28–38 min at 6 PM (about 4.8 km)" },
        { label: "Two-wheeler", value: "about 12–15 min at 11 AM, 20–26 min at 6 PM" },
      ],
      travelTimesMeasuredOn: "2026-12-10",
      landmarks: [
        {
          name: "Chaderghat Bridge and junction",
          detail: "The Musi River crossing, about 2 km north-west of Malakpet on the road to Koti.",
        },
        {
          name: "Koti Women's College and Bank Street",
          detail: "The commercial stretch that leads straight into Abids GPO.",
        },
        {
          name: "Abids GPO Circle",
          detail: "Go straight across, heading west onto Chapel Road towards Chirag Ali Lane.",
        },
        {
          name: "Medwin Hospital Complex and Metro Pillar #A1270",
          detail: "The clinic is inside the Medwin Hospital Complex on Chirag Ali Lane.",
        },
      ],
      publicTransport: [
        {
          label: "Metro (fastest)",
          detail:
            "Board the Red Line at Malakpet Metro Station, Platform 2, towards Miyapur. Ride 4 stops with no change (MG Bus Station, Osmania Medical College, Gandhi Bhavan, Nampally), leave Nampally Metro Station by Gate C and walk about 230 m to the Medwin Hospital Complex.",
        },
        {
          label: "Bus",
          detail: "TSRTC routes 158, 225A/D and 225L run from Malakpet via Chaderghat and Koti to Abids and Nampally.",
        },
        {
          label: "MMTS train",
          detail:
            "MMTS trains run from Malakpet to Hyderabad Deccan (Nampally) station, about 430 m (6 minutes' walk) from the clinic. Trains are less frequent than the Metro, which runs every 2–5 minutes at peak times and about every 10 minutes otherwise.",
        },
        {
          label: "Auto or cab",
          detail: "Drivers know \"Medwin Hospital, Chirag Ali Lane, via Chaderghat, Koti and Abids\".",
        },
      ],
      parking: nampallyParking,
      accessibility: nampallyAccessibility,
    },
    eveningRoute: {
      route: "Malakpet → Afzalgunj / MJ Market → Nampally → Masab Tank → Humayun Nagar",
      distance: "about 9.5 km",
      time: "about 30–40 min by auto or car",
    },
    localInfo: {
      commonTreatments: [
        "dental implants",
        "full mouth rehabilitation",
        "complete and partial dentures",
        "root canal treatment",
        "extractions",
      ],
      patientNote:
        "Many regular patients travel along the Red Line corridor from Malakpet and Dilsukhnagar.",
      languages: neodentLanguages,
    },
    heroPhoto: 0,
    galleryPick: [1, 4, 5],
    treatmentIds: allTreatmentIds,
    faqs: [
      {
        question: "What is the fastest way to reach Neodent Nampally from Malakpet?",
        answer:
          "Take the Hyderabad Metro Red Line from Malakpet to Nampally. It is 4 stops with no line change (7–10 minutes), followed by a walk of about 230 metres to the Medwin Hospital Complex.",
      },
      {
        question: "Is the MMTS train from Malakpet to Nampally practical for dental appointments?",
        answer:
          "Hyderabad Deccan (Nampally) station is only about 430 metres from the clinic, but MMTS trains leave less often. The Metro Red Line runs every few minutes and drops you closer.",
      },
      {
        question: "Should senior citizens coming from Malakpet take an auto instead of the Metro?",
        answer:
          "Yes, if they would rather avoid the station. A direct auto via Chaderghat, Koti and Abids takes about 15–20 minutes in the late morning and stops right outside the Chirag Ali Lane entrance.",
      },
      {
        question: "Does Neodent have a clinic in Malakpet?",
        answer:
          "No. Neodent has two clinics, in Nampally and in Mehdipatnam. Patients from Malakpet are served by the Nampally clinic, four stops away on the Metro Red Line.",
      },
      {
        question: "What is the address of the clinic for Malakpet patients?",
        answer:
          "Medwin Hospital Complex, Pillar #A1270, Raghav Ratna Towers, Chirag Ali Lane, Mahesh Nagar Colony, Nampally, Hyderabad, Telangana 500001. A map link is given on this page.",
      },
      {
        question: "Which phone number should I use to book from Malakpet?",
        answer:
          "Call the Nampally clinic on +91 90305 98081. Neodent also has a general enquiry line on +91 92463 48485 and a WhatsApp number, +91 81437 01230.",
      },
      {
        question: "Does the clinic ever work on Sundays?",
        answer:
          "No. Sunday is the weekly holiday at both Neodent clinics. Please check the opening hours on this page before travelling.",
      },
      {
        question: "Which dental treatments are available near Malakpet?",
        answer:
          "Patients from Malakpet are seen at Neodent's Nampally clinic, about 4.8 km away by road or four stops on the Metro Red Line. The clinic offers root canal treatment, dental implants, full mouth rehabilitation, braces and orthodontics, smile design and cosmetic dentistry, composite build-up, and scaling and polishing. Each treatment has its own page on this site.",
      },
    ],
    relatedAreaSlugs: ["abids", "himayat-nagar", "santosh-nagar", "afzalgunj"],
    published: true,
    factsVerifiedOn: "2026-12-10",
    signedOffOn: "2026-12-10",
  },

  "basheer-bagh": {
    slug: "basheer-bagh",
    areaName: "Basheer Bagh",
    primaryClinicSlug: "nampally",
    secondaryClinicSlug: "mehdipatnam",
    seo: {
      title: "Dental Hospital Near Basheer Bagh, Hyderabad | Neodent",
      description:
        "Dental hospital near Basheer Bagh: Neodent Nampally, 2 km away. Root canal, implants, full mouth rehab, braces. Mon-Sat 10:30 AM-5 PM. +91 90305 98081.",
    },
    h1: "Dental Hospital Near Basheer Bagh, Hyderabad",
    heroLede:
      "Neodent's Nampally clinic is about 2 km from Basheer Bagh, a ten-minute drive through Abids outside peak hours. Here are the route, the landmarks to watch for and the hours to plan around.",
    localIntro: {
      title: "A short drive from Basheer Bagh.",
      paragraphs: [
        "Basheer Bagh (often written Basheerbagh) has no Neodent clinic of its own. The nearest one is our Nampally clinic, roughly 2 km to the south, inside the Medwin Hospital Complex at Raghav Ratna Towers on Chirag Ali Lane. We would rather tell you that now than have you look for a signboard on Basheer Bagh Road.",
        "Many people in and around Basheer Bagh spend the working day in the offices, colleges and institutions of the area. The Nampally clinic is open from 10:30 AM to 5:00 PM, Monday to Saturday, which fits a late-morning appointment or a longer break from work. Outside the busiest hours the drive takes about ten minutes, so a review or a scaling visit does not cost you half a day.",
        "The Nampally team treats patients who need dental implants, root canal treatment, braces, smile design, composite build-ups, scaling and full mouth rehabilitation, and the practice has been seeing families in Hyderabad since 1994. Describe your concern when you call and the team will tell you how soon to come in and what to bring with you.",
      ],
    },
    directions: {
      startingPoint: "Basheer Bagh Circle, on Basheerbagh Main Road",
      route: [
        "From Basheer Bagh Circle, head south on Basheerbagh Main Road past Nizam College.",
        "Continue through Gunfoundry Junction towards Abids.",
        "At Abids GPO Circle, turn right onto Chapel Road.",
        "Turn onto Chirag Ali Lane and go about 250 metres to Metro Pillar #A1270, outside Raghav Ratna Towers and the Medwin Hospital Complex.",
      ],
      finalApproach: nampallyFinalApproach,
      travelTimes: [
        { label: "Car or auto", value: "about 8–12 min at 11 AM, 15–22 min at 6 PM (about 2 km)" },
        { label: "Two-wheeler", value: "about 6–9 min at 11 AM, 12–16 min at 6 PM" },
        { label: "Bus and walk", value: "about 15–20 min off-peak, 25–30 min at peak times" },
      ],
      landmarks: [
        {
          name: "Basheer Bagh Circle",
          detail: "The starting junction on Basheerbagh Main Road. Head towards Abids from here.",
        },
        {
          name: "Nizam College",
          detail: "On the Basheerbagh stretch, shortly after you leave the circle. Keep going straight.",
        },
        {
          name: "Abids GPO Circle",
          detail: "Turn right here onto Chapel Road for the last 850 metres.",
        },
        {
          name: "Medwin Hospital Complex and Metro Pillar #A1270",
          detail: "The clinic is inside the Medwin Hospital Complex on Chirag Ali Lane.",
        },
      ],
      publicTransport: [
        {
          label: "Bus",
          detail:
            "TSRTC route 236 runs along Basheerbagh to Abids and Nampally. From the Abids stop it is a 5–9 minute walk to Chirag Ali Lane.",
        },
        {
          label: "Metro",
          detail:
            "Basheer Bagh has no Metro station of its own. The nearest Red Line station is Assembly, one stop before Nampally, and Nampally Metro Station is about 230 m from the clinic. An auto from Basheer Bagh straight to the clinic is usually quicker than walking to a station first.",
        },
        {
          label: "Auto or cab",
          detail: "Ask for \"Medwin Hospital, Chirag Ali Lane, via Abids\".",
        },
      ],
      parking: nampallyParking,
      accessibility: nampallyAccessibility,
    },
    eveningRoute: {
      route: "Basheer Bagh → Lakdikapul → Masab Tank flyover → Humayun Nagar",
      distance: "about 6.5 km",
      time: "about 22–30 min by auto or car",
    },
    localInfo: {
      commonTreatments: [
        "scaling and polishing",
        "root canal treatment",
        "composite fillings",
        "smile design",
        "dental implants",
      ],
      patientNote:
        "Office-goers and college staff from the Basheer Bagh area often book a daytime slot at the Nampally clinic.",
      languages: neodentLanguages,
    },
    heroPhoto: 4,
    galleryPick: [0, 2, 5],
    treatmentIds: allTreatmentIds,
    faqs: [
      {
        question: "How far is Neodent Nampally from Basheer Bagh Circle?",
        answer:
          "About 2 km by road through Gunfoundry Junction and Abids GPO Circle. Outside rush hour the drive takes 8–12 minutes by car or auto.",
      },
      {
        question: "Can I book a lunch-time appointment from Basheer Bagh?",
        answer:
          "Yes. The Nampally clinic is open from 10:30 AM to 5:00 PM, Monday to Saturday, so a visit in the late morning or early afternoon is possible. Call +91 90305 98081 to agree a time.",
      },
      {
        question: "Is there a bus from Basheer Bagh towards the Nampally clinic?",
        answer:
          "TSRTC route 236 runs along Basheerbagh to Abids and Nampally. Get down near Abids GPO and walk 850 metres along Chapel Road and Chirag Ali Lane, or take an auto for the last stretch.",
      },
      {
        question: "Is there a Neodent clinic on Basheer Bagh Road?",
        answer:
          "No. Neodent has two clinics, in Nampally and Mehdipatnam. The Nampally clinic is the nearest to Basheer Bagh, and the map link on this page shows the entrance.",
      },
      {
        question: "What if I finish work in Basheer Bagh after 5:00 PM?",
        answer:
          "Nampally closes at 5:00 PM. The Mehdipatnam clinic is open from 4:00 PM to 8:00 PM, Monday to Saturday, and is about 22–30 minutes away by auto or car. Call ahead to confirm a slot.",
      },
      {
        question: "Where do I park when I arrive from Basheer Bagh?",
        answer:
          "Paid visitor parking is available inside the Raghav Ratna Towers and Medwin Hospital compound. Street slots on Chirag Ali Lane fill up between 11:30 AM and 2:30 PM on weekdays.",
      },
      {
        question: "Which dental treatments are available near Basheer Bagh?",
        answer:
          "Patients from Basheer Bagh are seen at Neodent's Nampally clinic, about 2 km away. The clinic offers root canal treatment, dental implants, full mouth rehabilitation, braces and orthodontics, smile design and cosmetic dentistry, composite build-up, and scaling and polishing. Each treatment has its own page on this site.",
      },
    ],
    relatedAreaSlugs: ["abids", "himayat-nagar", "banjara-hills", "afzalgunj"],
    published: true,
    factsVerifiedOn: "2026-12-19",
    signedOffOn: "2026-12-19",
  },

  "banjara-hills": {
    slug: "banjara-hills",
    areaName: "Banjara Hills",
    primaryClinicSlug: "nampally",
    secondaryClinicSlug: "mehdipatnam",
    seo: {
      title: "Dental Hospital Near Banjara Hills, Hyderabad | Neodent",
      description:
        "Dental hospital near Banjara Hills: Neodent Nampally, 5.5 km away. Root canal, implants, smile design, braces. Mon-Sat 10:30 AM-5 PM. +91 90305 98081.",
    },
    h1: "Dental Hospital Near Banjara Hills, Hyderabad",
    heroLede:
      "From Banjara Hills, Neodent's Nampally clinic is about 5.5 km away via Khairatabad and Lakdikapul. Here is how to get there, which Metro stations help and when the Mehdipatnam clinic is the better choice.",
    localIntro: {
      title: "Reaching Neodent from Banjara Hills.",
      paragraphs: [
        "Banjara Hills is a large locality, and the journey to Neodent depends on where in it you start. Neodent does not have a clinic in Banjara Hills. The Nampally clinic, in the Medwin Hospital Complex at Raghav Ratna Towers on Chirag Ali Lane, is the one we suggest first, and the distances on this page are measured from Road No. 1 near the Taj Krishna.",
        "The road to Nampally runs east through Khairatabad and Lakdikapul, and it carries heavy traffic in the morning and evening. If you can plan a visit between mid-morning and early afternoon, the trip is far easier. The Metro Red Line is a sensible alternative: Khairatabad is three stops from Nampally, and the station exit is a short walk from the clinic.",
        "Much of Banjara Hills is nearer to our Mehdipatnam clinic, about 4 km from Road No. 1, which opens from 4:00 PM to 8:00 PM and suits anyone who works until the evening. Call either clinic with your area and the time you are free, and the team will say which one is more convenient. Both offer implants, root canal treatment, braces, smile design, composite build-ups, scaling and full mouth rehabilitation.",
      ],
    },
    directions: {
      startingPoint: "Banjara Hills Road No. 1, near the Taj Krishna",
      route: [
        "From Banjara Hills Road No. 1, head east to Khairatabad Junction.",
        "Continue past Khairatabad to Lakdikapul.",
        "From Lakdikapul, go past the Telangana Assembly and follow Nampally Station Road towards Nampally.",
        "Join Chapel Road and turn onto Chirag Ali Lane, then go about 250 metres to Metro Pillar #A1270, outside Raghav Ratna Towers and the Medwin Hospital Complex.",
      ],
      finalApproach: nampallyFinalApproach,
      travelTimes: [
        { label: "Car or auto", value: "about 15–22 min at 11 AM, 28–40 min at 6 PM (about 5.5 km)" },
        { label: "Two-wheeler", value: "about 13–18 min at 11 AM, 22–30 min at 6 PM" },
        { label: "Metro (Red Line)", value: "about 25–35 min including the auto ride to Irrum Manzil or Khairatabad station" },
      ],
      landmarks: [
        {
          name: "Khairatabad Junction",
          detail: "The first big junction east of Banjara Hills Road No. 1. Keep going east.",
        },
        {
          name: "Lakdikapul",
          detail: "Roughly halfway. The road slows down here at busy hours.",
        },
        {
          name: "Telangana Assembly and Nampally Station Road",
          detail: "Pass the Assembly and follow Nampally Station Road for the final stretch to Chapel Road.",
        },
        {
          name: "Medwin Hospital Complex and Metro Pillar #A1270",
          detail: "The clinic is inside the Medwin Hospital Complex on Chirag Ali Lane.",
        },
      ],
      publicTransport: [
        {
          label: "Metro",
          detail:
            "Banjara Hills has no Red Line station of its own. The nearest are Irrum Manzil and Khairatabad, a short auto ride from Road No. 1. Board towards LB Nagar and ride to Nampally (4 stops from Irrum Manzil, 3 from Khairatabad), leave Nampally Metro Station by Gate C and walk about 230 m to the Medwin Hospital Complex.",
        },
        {
          label: "Bus",
          detail:
            "TSRTC buses run from the Banjara Hills and Khairatabad side towards Nampally and Abids. Ask the conductor for the Nampally Station Road stop.",
        },
        {
          label: "Auto or cab",
          detail: "Drivers know \"Medwin Hospital, Chirag Ali Lane, Nampally\".",
        },
      ],
      parking: nampallyParking,
      accessibility: nampallyAccessibility,
    },
    eveningRoute: {
      route: "Banjara Hills Road No. 1 → Masab Tank → Humayun Nagar",
      distance: "about 4 km",
      time: "about 12–20 min by auto or car",
    },
    localInfo: {
      commonTreatments: [
        "smile design",
        "dental implants",
        "braces and orthodontics",
        "composite build-up",
        "full mouth rehabilitation",
      ],
      patientNote:
        "Patients from Banjara Hills often come for planned cosmetic and implant work and choose a weekday slot away from rush hour.",
      languages: neodentLanguages,
    },
    heroPhoto: 5,
    galleryPick: [0, 3, 6],
    treatmentIds: allTreatmentIds,
    faqs: [
      {
        question: "How long does the drive from Banjara Hills to Neodent Nampally take?",
        answer:
          "From Road No. 1 it is about 5.5 km. Expect 15–22 minutes by car or auto in the late morning and 28–40 minutes around 6 PM, as Khairatabad and Lakdikapul get congested.",
      },
      {
        question: "Which Metro station should I use from Banjara Hills?",
        answer:
          "Irrum Manzil or Khairatabad on the Red Line, a short auto ride from Road No. 1. From Khairatabad, Nampally is three stops towards LB Nagar. Leave by Gate C at Nampally and walk about 230 metres to the clinic.",
      },
      {
        question: "Is Mehdipatnam closer than Nampally for me in Banjara Hills?",
        answer:
          "For most of Banjara Hills, yes. Mehdipatnam is about 4 km from Road No. 1, but it is open only from 4:00 PM to 8:00 PM. Nampally is about 5.5 km away and open from 10:30 AM to 5:00 PM. Call +91 90305 98081 and the team will help you choose.",
      },
      {
        question: "Does Neodent have a branch in Banjara Hills?",
        answer:
          "No. Neodent has two clinics, in Nampally and in Mehdipatnam, and patients from Banjara Hills visit one of them.",
      },
      {
        question: "What is the best time to travel from Banjara Hills to avoid traffic?",
        answer:
          "Between about 10:30 AM and 1:00 PM the road through Khairatabad and Lakdikapul moves best. Morning office hours and the 5–8 PM period are the slowest.",
      },
      {
        question: "Can I come for a smile design consultation from Banjara Hills?",
        answer:
          "Yes. Smile design and cosmetic dentistry are offered at the Nampally clinic. Call +91 90305 98081 or message the WhatsApp number, +91 81437 01230, to arrange a consultation.",
      },
      {
        question: "Which dental treatments are available near Banjara Hills?",
        answer:
          "Patients from Banjara Hills are seen at Neodent's Nampally clinic, about 5.5 km away. The clinic offers root canal treatment, dental implants, full mouth rehabilitation, braces and orthodontics, smile design and cosmetic dentistry, composite build-up, and scaling and polishing. Each treatment has its own page on this site.",
      },
    ],
    relatedAreaSlugs: ["himayat-nagar", "basheer-bagh", "abids"],
    published: true,
    factsVerifiedOn: "2026-12-19",
    signedOffOn: "2026-12-19",
  },

  "santosh-nagar": {
    slug: "santosh-nagar",
    areaName: "Santosh Nagar",
    primaryClinicSlug: "nampally",
    secondaryClinicSlug: "mehdipatnam",
    seo: {
      title: "Dental Hospital Near Santosh Nagar, Hyderabad | Neodent",
      description:
        "Dental hospital near Santosh Nagar: Neodent Nampally, 8.5 km away. Root canal, implants, dentures, braces. Mon-Sat 10:30 AM-5 PM. +91 90305 98081.",
    },
    h1: "Dental Hospital Near Santosh Nagar, Hyderabad",
    heroLede:
      "Neodent's Nampally clinic is about 8.5 km from Santosh Nagar, reached through Malakpet and Koti or by the Metro Red Line from Malakpet. Here are the route, the options and the hours.",
    localIntro: {
      title: "Planning the trip from Santosh Nagar.",
      paragraphs: [
        "Santosh Nagar is on the south-eastern side of the city, and we will be direct about the distance: it is about 8.5 km to our Nampally clinic. Neodent has no clinic in Santosh Nagar. The Nampally clinic, in the Medwin Hospital Complex at Raghav Ratna Towers on Chirag Ali Lane, is the closest one that is open through the day, so it is worth planning the trip rather than making it on impulse.",
        "Most patients travel along the Saidabad, Malakpet and Chaderghat corridor, where traffic eases noticeably before noon. The Metro is the steadiest option: get to Malakpet station, ride four stops on the Red Line to Nampally and walk the final few minutes. If you are bringing an older relative, an auto booked for the full journey is gentler than changing vehicles.",
        "Because the trip takes real time, it helps to combine visits. Ask the team whether your consultation, X-ray and first treatment can be arranged on one day, and whether a follow-up can be a short one. Complete and partial dentures, implants, root canal treatment and full mouth rehabilitation all involve more than one sitting, and the clinic can lay out the plan when you call.",
      ],
    },
    directions: {
      startingPoint: "Santosh Nagar, towards Saidabad",
      route: [
        "From Santosh Nagar, head north through Saidabad towards Malakpet X Roads.",
        "From Malakpet X Roads, continue north-west on NH-65 towards Chaderghat.",
        "Cross the Musi River on Chaderghat Bridge and continue onto Koti / Bank Street.",
        "Follow the main road to Abids GPO Circle, then go west onto Chapel Road and turn into Chirag Ali Lane to Metro Pillar #A1270, outside Raghav Ratna Towers and the Medwin Hospital Complex.",
      ],
      finalApproach: nampallyFinalApproach,
      travelTimes: [
        { label: "Car or auto", value: "about 22–30 min at 11 AM, 38–50 min at 6 PM (about 8.5 km)" },
        { label: "Two-wheeler", value: "about 18–24 min at 11 AM, 30–40 min at 6 PM" },
        { label: "Metro (Red Line)", value: "about 35–45 min including the auto ride to Malakpet station" },
      ],
      landmarks: [
        {
          name: "Saidabad",
          detail: "The main road north of Santosh Nagar. Follow it towards Malakpet.",
        },
        {
          name: "Malakpet X Roads and Malakpet Metro Station",
          detail: "The junction where you either join the Metro or carry on towards Chaderghat.",
        },
        {
          name: "Chaderghat Bridge",
          detail: "The Musi River crossing on the way to Koti.",
        },
        {
          name: "Abids GPO Circle",
          detail: "Go west onto Chapel Road here for the last 850 metres.",
        },
        {
          name: "Medwin Hospital Complex and Metro Pillar #A1270",
          detail: "The clinic is inside the Medwin Hospital Complex on Chirag Ali Lane.",
        },
      ],
      publicTransport: [
        {
          label: "Metro (steadiest)",
          detail:
            "Take an auto to Malakpet Metro Station, board the Red Line towards Miyapur and ride 4 stops with no change (MG Bus Station, Osmania Medical College, Gandhi Bhavan, Nampally). Leave Nampally Metro Station by Gate C and walk about 230 m to the Medwin Hospital Complex.",
        },
        {
          label: "Bus",
          detail:
            "TSRTC buses run from the Saidabad side through Malakpet and Chaderghat to Koti and Abids. Get down at Abids GPO and take an auto for the last 850 metres.",
        },
        {
          label: "Auto or cab",
          detail: "Drivers know \"Medwin Hospital, Chirag Ali Lane, via Malakpet, Koti and Abids\".",
        },
      ],
      parking: nampallyParking,
      accessibility: nampallyAccessibility,
    },
    eveningRoute: {
      route: "Santosh Nagar → Malakpet → Nampally → Masab Tank → Humayun Nagar",
      distance: "about 13 km",
      time: "about 40–55 min by auto or car",
    },
    localInfo: {
      commonTreatments: [
        "complete and partial dentures",
        "dental implants",
        "root canal treatment",
        "extractions",
        "full mouth rehabilitation",
      ],
      patientNote:
        "Patients from Santosh Nagar and the Saidabad side usually plan one longer visit and combine consultation, X-ray and treatment.",
      languages: neodentLanguages,
    },
    heroPhoto: 3,
    galleryPick: [0, 4, 2],
    treatmentIds: allTreatmentIds,
    faqs: [
      {
        question: "How far is Neodent Nampally from Santosh Nagar?",
        answer:
          "About 8.5 km by road through Saidabad, Malakpet, Chaderghat and Koti. Allow 22–30 minutes by car or auto in the late morning, and up to 50 minutes around 6 PM.",
      },
      {
        question: "Should I use the Metro from Santosh Nagar?",
        answer:
          "It is the most predictable option. Take an auto to Malakpet Metro Station, then ride the Red Line for 4 stops to Nampally. Allow 35–45 minutes in total.",
      },
      {
        question: "Does Neodent have a clinic near Santosh Nagar?",
        answer:
          "No. Neodent has two clinics, in Nampally and in Mehdipatnam. Patients from Santosh Nagar are served by the Nampally clinic.",
      },
      {
        question: "Can I fit my consultation and X-ray into one trip from Santosh Nagar?",
        answer:
          "Usually, yes. A consultation and an X-ray can often be done on the same day, and some treatments can begin straight away, which saves a second long journey. Call +91 90305 98081 before you travel so the team can plan your visit.",
      },
      {
        question: "Is there help for elderly patients travelling from Santosh Nagar?",
        answer:
          "Yes. The street entrance is at ground level, but the treatment rooms are up a staircase. Call before arriving so the team can arrange ground-level assistance, and use an auto that can stop at the Chirag Ali Lane entrance.",
      },
      {
        question: "Which Neodent clinic is open later in the day?",
        answer:
          "The Mehdipatnam clinic is open from 4:00 PM to 8:00 PM, Monday to Saturday. From Santosh Nagar it is a longer trip, about 13 km, so confirm your slot by phone first.",
      },
      {
        question: "Which dental treatments are available near Santosh Nagar?",
        answer:
          "Patients from Santosh Nagar are seen at Neodent's Nampally clinic, about 8.5 km away. The clinic offers root canal treatment, dental implants, full mouth rehabilitation, braces and orthodontics, smile design and cosmetic dentistry, composite build-up, and scaling and polishing. Each treatment has its own page on this site.",
      },
    ],
    relatedAreaSlugs: ["malakpet", "abids", "afzalgunj"],
    published: true,
    factsVerifiedOn: "2026-12-19",
    signedOffOn: "2026-12-19",
  },

  afzalgunj: {
    slug: "afzalgunj",
    areaName: "Afzalgunj",
    primaryClinicSlug: "nampally",
    secondaryClinicSlug: "mehdipatnam",
    seo: {
      title: "Dental Hospital Near Afzalgunj, Hyderabad | Neodent",
      description:
        "Dental hospital near Afzalgunj: Neodent Nampally, 3 km away. Root canal, implants, dentures, braces. Mon-Sat 10:30 AM-5 PM. +91 90305 98081.",
    },
    h1: "Dental Hospital Near Afzalgunj, Hyderabad",
    heroLede:
      "Neodent's Nampally clinic is about 3 km from Afzalgunj, a short auto ride via MJ Market and Abids, or three Metro stops from MG Bus Station. Here are the route, the landmarks and the hours.",
    localIntro: {
      title: "Dental care within reach of Afzalgunj.",
      paragraphs: [
        "If you work or trade in Afzalgunj (also written Afzal Gunj), the closest Neodent clinic is Nampally, about 3 km away. There is no Neodent clinic in Afzalgunj itself. The Nampally clinic is in the Medwin Hospital Complex at Raghav Ratna Towers on Chirag Ali Lane, and this page shows how to reach it from the Afzalgunj side of the Musi.",
        "Shops and offices in this part of the city keep long hours, and few people can leave a counter for half a day. Nampally is open from 10:30 AM to 5:00 PM, Monday to Saturday, so a quick appointment between customers is realistic. The MG Bus Station Metro stop is about a kilometre from Afzalgunj Circle, and from there it is three stops on the Red Line to Nampally, which avoids the MJ Market and Abids traffic completely.",
        "Patients here often ask about a toothache that has been left too long, replacing missing teeth, or a root canal to save a tooth. The team at Nampally can examine you, explain the options and give a clear idea of cost and number of visits before anything starts. Call ahead to find the quietest time of day, and read the treatment pages on this site if you want to prepare questions.",
      ],
    },
    directions: {
      startingPoint: "Afzalgunj Circle, near Osmania General Hospital",
      route: [
        "From Afzalgunj Circle, head north past Osmania General Hospital towards Mozamjahi Market (MJ Market).",
        "At MJ Market, continue north on the main road towards Abids.",
        "At Abids GPO Circle, go straight ahead and west onto Chapel Road.",
        "Turn onto Chirag Ali Lane and go about 250 metres to Metro Pillar #A1270, outside Raghav Ratna Towers and the Medwin Hospital Complex.",
      ],
      finalApproach: nampallyFinalApproach,
      travelTimes: [
        { label: "Car or auto", value: "about 10–15 min at 11 AM, 20–28 min at 6 PM (about 3 km)" },
        { label: "Two-wheeler", value: "about 8–12 min at 11 AM, 15–22 min at 6 PM" },
        { label: "Metro (Red Line)", value: "about 18–25 min including the walk to MG Bus Station" },
      ],
      landmarks: [
        {
          name: "Afzalgunj Circle and Osmania General Hospital",
          detail: "The starting point. Head north with the hospital on your route.",
        },
        {
          name: "Mozamjahi Market (MJ Market)",
          detail: "The landmark market junction between Afzalgunj and Abids. Keep heading north.",
        },
        {
          name: "Abids GPO Circle",
          detail: "Go straight across, heading west onto Chapel Road.",
        },
        {
          name: "Medwin Hospital Complex and Metro Pillar #A1270",
          detail: "The clinic is inside the Medwin Hospital Complex on Chirag Ali Lane.",
        },
      ],
      publicTransport: [
        {
          label: "Metro",
          detail:
            "Walk about 1 km to MG Bus Station, board the Red Line towards Miyapur and ride 3 stops (Osmania Medical College, Gandhi Bhavan, Nampally). Leave Nampally Metro Station by Gate C and walk about 230 m to the Medwin Hospital Complex.",
        },
        {
          label: "Bus",
          detail:
            "TSRTC buses from the Afzalgunj and MG Bus Station side run via MJ Market to Abids. Get down at Abids GPO and walk or take an auto along Chapel Road.",
        },
        {
          label: "Auto or cab",
          detail: "Drivers know \"Medwin Hospital, Chirag Ali Lane, via MJ Market and Abids\".",
        },
      ],
      parking: nampallyParking,
      accessibility: nampallyAccessibility,
    },
    eveningRoute: {
      route: "Afzalgunj → MJ Market → Nampally → Masab Tank → Humayun Nagar",
      distance: "about 8 km",
      time: "about 25–35 min by auto or car",
    },
    localInfo: {
      commonTreatments: [
        "root canal treatment",
        "extractions",
        "complete and partial dentures",
        "dental implants",
        "scaling and polishing",
      ],
      patientNote:
        "Traders and shop staff from around Afzalgunj and Osmania General Hospital tend to book short daytime visits.",
      languages: neodentLanguages,
    },
    heroPhoto: 6,
    galleryPick: [1, 3, 5],
    treatmentIds: allTreatmentIds,
    faqs: [
      {
        question: "How do I get from Afzalgunj to Neodent Nampally?",
        answer:
          "Go north from Afzalgunj Circle past MJ Market to Abids GPO Circle, then west on Chapel Road into Chirag Ali Lane. It is about 3 km, or 10–15 minutes by auto in the late morning.",
      },
      {
        question: "Is the Metro quicker than an auto from Afzalgunj?",
        answer:
          "At busy times, usually yes. MG Bus Station is about 1 km away and Nampally is three stops from there, so you avoid the MJ Market and Abids traffic. In quiet hours an auto is similar.",
      },
      {
        question: "Can I visit during a work break from a shop in Afzalgunj?",
        answer:
          "Yes. Nampally is open from 10:30 AM to 5:00 PM, Monday to Saturday. Call +91 90305 98081 before you leave so the team can keep your waiting time short.",
      },
      {
        question: "Is there a Neodent clinic in Afzalgunj?",
        answer:
          "No. Neodent has two clinics, in Nampally and in Mehdipatnam. Patients from Afzalgunj are served by the Nampally clinic, about 3 km away.",
      },
      {
        question: "Where can I get daytime dental help for a sudden toothache near Afzalgunj?",
        answer:
          "Call the Nampally clinic on +91 90305 98081 and describe the pain. It is about 10–15 minutes from Afzalgunj by auto, and the team will tell you whether to come in straight away or at the next available time.",
      },
      {
        question: "Is the Mehdipatnam clinic a good option from Afzalgunj in the evening?",
        answer:
          "It is open from 4:00 PM to 8:00 PM, Monday to Saturday, and is about 8 km from Afzalgunj, around 25–35 minutes by auto or car. Call to confirm a slot before travelling.",
      },
      {
        question: "Which dental treatments are available near Afzalgunj?",
        answer:
          "Patients from Afzalgunj are seen at Neodent's Nampally clinic, about 3 km away. The clinic offers root canal treatment, dental implants, full mouth rehabilitation, braces and orthodontics, smile design and cosmetic dentistry, composite build-up, and scaling and polishing. Each treatment has its own page on this site.",
      },
    ],
    relatedAreaSlugs: ["abids", "malakpet", "santosh-nagar"],
    published: true,
    factsVerifiedOn: "2026-12-19",
    signedOffOn: "2026-12-19",
  },
};

/* ------------------------------ publish gate ------------------------------ */

const MIN_INTRO_WORDS = 150;
const MAX_INTRO_OVERLAP = 0.3;
const MIN_FAQS = 3;
const MIN_LANDMARKS = 2;
const SHINGLE = 5;

function words(text: string): string[] {
  return text
    .toLowerCase()
    .replace(/[^a-z0-9\s]/g, " ")
    .split(/\s+/)
    .filter(Boolean);
}

function shingles(text: string): Set<string> {
  const w = words(text);
  const out = new Set<string>();
  for (let i = 0; i + SHINGLE <= w.length; i += 1) {
    out.add(w.slice(i, i + SHINGLE).join(" "));
  }
  return out;
}

function introText(area: AreaPage): string {
  return area.localIntro.paragraphs.join(" ");
}

/** Share of `a`'s 5-word phrases that also appear in `b` (0 to 1). */
export function introOverlap(a: AreaPage, b: AreaPage): number {
  const sa = shingles(introText(a));
  if (sa.size === 0) return 0;
  const sb = shingles(introText(b));
  let shared = 0;
  for (const s of sa) if (sb.has(s)) shared += 1;
  return shared / sa.size;
}

const normalise = (s: string) => s.trim().toLowerCase().replace(/\s+/g, " ");

/** Gates from the strategy document (16.5). Empty array means publishable. */
export function areaPublishIssues(area: AreaPage): string[] {
  const issues: string[] = [];
  const others = areaSlugs.filter((s) => s !== area.slug).map((s) => areaPages[s]);

  if (!area.published) issues.push("1. `published` is false.");
  if (!(area.primaryClinicSlug in clinicLocations)) {
    issues.push("2. `primaryClinicSlug` does not match a real clinic.");
  }
  const d = area.directions;
  if (d.route.length === 0 || !area.factsVerifiedOn) {
    issues.push("3. Verified route is missing, or `factsVerifiedOn` is not set.");
  }
  if (d.landmarks.length < MIN_LANDMARKS) {
    issues.push(`4. Needs at least ${MIN_LANDMARKS} landmarks (has ${d.landmarks.length}).`);
  }
  const introWords = words(introText(area)).length;
  if (introWords < MIN_INTRO_WORDS) {
    issues.push(`5. Local introduction has ${introWords} words; needs ${MIN_INTRO_WORDS}.`);
  }
  for (const other of others) {
    const overlap = introOverlap(area, other);
    if (overlap >= MAX_INTRO_OVERLAP) {
      issues.push(
        `5. Introduction shares ${(overlap * 100).toFixed(0)}% of its phrasing with "${other.areaName}" (limit ${MAX_INTRO_OVERLAP * 100}%).`,
      );
    }
  }
  if (area.faqs.length < MIN_FAQS) {
    issues.push(`6. Needs at least ${MIN_FAQS} FAQs (has ${area.faqs.length}).`);
  }
  for (const faq of area.faqs) {
    const q = normalise(faq.question);
    const clash = others.find((o) => o.faqs.some((f) => normalise(f.question) === q));
    if (clash) issues.push(`6. FAQ "${faq.question}" is also used on "${clash.areaName}".`);
  }
  const title = normalise(area.seo.title);
  const description = normalise(area.seo.description);
  const siteSeo = Object.values(clinicLocations).map((c) => c.seo);
  const titleClash =
    others.some((o) => normalise(o.seo.title) === title) ||
    siteSeo.some((s) => normalise(s.title) === title);
  const descriptionClash =
    others.some((o) => normalise(o.seo.description) === description) ||
    siteSeo.some((s) => normalise(s.description) === description);
  if (!area.seo.title || !area.seo.description || titleClash || descriptionClash) {
    issues.push("7. SEO title and description must be present and unique across the site.");
  }
  if (!area.signedOffOn) {
    issues.push("8. Owner sign-off (`signedOffOn`) is not recorded.");
  }
  return issues;
}

export const isAreaSlug = (value: string): value is AreaSlug =>
  (areaSlugs as readonly string[]).includes(value);

export function getArea(slug: string): AreaPage | undefined {
  return isAreaSlug(slug) ? areaPages[slug] : undefined;
}

/** Slugs that pass every gate. These are the only ones that may be indexed or linked. */
export function publishedAreaSlugs(): AreaSlug[] {
  return areaSlugs.filter((slug) => areaPublishIssues(areaPages[slug]).length === 0);
}

/** `next dev` shows drafts for review; any other environment shows only published areas. */
export const areaDraftsVisible = process.env.NODE_ENV === "development";

export function visibleAreaSlugs(): AreaSlug[] {
  return areaDraftsVisible ? [...areaSlugs] : publishedAreaSlugs();
}

export function isAreaPublished(slug: AreaSlug): boolean {
  return publishedAreaSlugs().includes(slug);
}
