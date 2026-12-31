/* ------------------------------------------------------------------
   Content for the Dr. Mohd. Siraj Ur Rahman profile
   (/doctors/dr-siraj-ur-rahman). Page-only data; nothing here is
   shared with another route.

   Every fact comes from text already published on the site:
   lib/site-data.ts (`founder`, ESTABLISHED_YEAR) and the About page
   (AboutFounder, AboutPractice, AboutCommunity, AboutPress). Years of
   experience are always calculated from 1994 (yearsSinceEstablished),
   never typed. The name is the owner-approved spelling only
   (master reference, doctors table).
   ------------------------------------------------------------------ */

import { ESTABLISHED_YEAR, founder, mehdipatnamDirectorOfficeImage } from "@/lib/site-data";

export const SIRAJ_NAME = founder.name; // "Dr. Mohd. Siraj Ur Rahman"
export const SIRAJ_SHORT_NAME = founder.shortName; // "Dr. Siraj"
export const SIRAJ_PATH = "/doctors/dr-siraj-ur-rahman";

/* Philosophy statement: Neodent's voice, not a quotation (no quote marks,
   no <cite>). Wording from AboutFounder: "his clinical philosophy has
   always placed the patient conversation ahead of the procedure". */
export const SIRAJ_PHILOSOPHY = {
  label: `Clinical philosophy \u00b7 Since ${ESTABLISHED_YEAR}`,
  lead: "The patient conversation",
  accent: "comes before the procedure.",
} as const;

export const SIRAJ_BREADCRUMBS = [
  { name: "Home", path: "/" },
  { name: "Doctors", path: "/doctors" },
  { name: SIRAJ_NAME, path: SIRAJ_PATH },
] as const;

/* Header portrait: the transparent studio cut-out used by the home hero
   (714 x 623). It is never shown wider than its own pixel width. */
export const SIRAJ_HEADER_PORTRAIT = {
  src: "/assets/Dr. Mohd. Siraj Ur Rahman - Neodent Dental Hospital Hyd.png",
  width: 714,
  height: 623,
  alt: founder.imageAlt,
} as const;

/* Republic Day address (AboutCommunity; alt and caption unchanged). The
   subtitle text burned into the frame is part of the picture, so it is
   shown whole, never cropped. */
export const SIRAJ_REPUBLIC_DAY = {
  src: "/assets/Dr Md Siraj addressing the gathering at govt dental collage and hospital hyderabd.jpg",
  width: 1279,
  height: 722,
  alt: "Dr. Mohd. Siraj Ur Rahman addressing the gathering at Government Dental College and Hospital, Hyderabad, on the occasion of the 73rd Republic Day",
  caption: "Republic Day address",
  source: "Govt. Dental College & Hospital, Hyderabad",
} as const;

/* ------------------------------------------------------------------
   Photograph wall. Real files only; `alt` is also the visible caption.
   The two photographs from Dr. Miftah's set (photo 4 and 5) carry the
   alt text they already have on his page. No award is named.
   ------------------------------------------------------------------ */
const MIFTAH_SET = "/assets/dr-miftah/";
const miftahPhoto = (n: number) =>
  MIFTAH_SET + encodeURIComponent(`Dr. Md. Miftah Ur Rahman - Neodent Dental Hospital - photo${n}.jpeg`);

export const SIRAJ_PHOTOS = [
  {
    n: 1,
    src: "/assets/" + encodeURIComponent("Dr Siraj and Dr. Miftah Neodent dental clinic - during treatment.webp"),
    width: 1280,
    height: 960,
    alt: "Dr. Mohd. Siraj Ur Rahman and Dr. Md. Miftah Ur Rahman during treatment at Neodent Dental Clinic",
  },
  {
    n: 2,
    src: miftahPhoto(5),
    width: 4032,
    height: 3024,
    alt: "Dr. Md. Miftah Ur Rahman with Dr. Mohd. Siraj Ur Rahman at Neodent Dental Hospital Mehdipatnam",
  },
  {
    n: 3,
    src: "/assets/dr-siraj-tv-interview.jpg",
    width: 1277,
    height: 712,
    alt: "Dr. Mohd. Siraj Ur Rahman during a News18 Urdu television interview",
  },
  {
    n: 4,
    src: "/assets/" + encodeURIComponent(
      "Dr Md Siraj addressing the gathering at govt dental collage and hospital hyderabd.jpg",
    ),
    width: 1279,
    height: 722,
    alt: SIRAJ_REPUBLIC_DAY.alt,
  },
  {
    n: 5,
    src: miftahPhoto(4),
    width: 4032,
    height: 3024,
    alt: "Dr. Md. Miftah Ur Rahman with Dr. Mohd. Siraj Ur Rahman and Dr. Muti Ur Rahman at Neodent Dental Hospital Mehdipatnam",
  },
  {
    n: 6,
    src: mehdipatnamDirectorOfficeImage
      .split("/")
      .map((part, i, all) => (i === all.length - 1 ? encodeURIComponent(part) : part))
      .join("/"),
    width: 3024,
    height: 4032,
    alt: "Neodent Dental Hospital Mehdipatnam \u2014 the director's consultation office",
  },
  {
    n: 7,
    src: "/assets/neodent-awards-recognition.jpg",
    width: 1280,
    height: 1707,
    alt: "Certificates, mementos and awards received by Neodent Dental Hospital, on display at the hospital",
  },
] as const;

/* Biography media (the two-image plate): the treatment photograph (the
   patient's face is already pixelated in the file), with the director's
   office as the inset. Photograph 2 is kept for the wall only: a poster
   with a ranking claim ("Top Doctor") hangs behind the doctors in it. */
const photoN = (n: number) => SIRAJ_PHOTOS.find((p) => p.n === n)!;
export const SIRAJ_BIO_MEDIA = {
  main: photoN(1),
  inset: photoN(6),
} as const;
