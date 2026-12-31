/* ------------------------------------------------------------------
   Dr. Mohd. Siraj Ur Rahman profile -- press archive dataset.

   The eleven clippings in public/assets/news-articles/ whose file names
   carry "Dr siraj" (seven of him alone, four with Dr. Miftah). Pixel
   sizes are read from the files. Alt text is reused verbatim from the
   About page (AboutPress / AboutCommunity); where the two About sources
   describe the same clipping differently, AboutPress wins. Clippings
   that appear only in the old ArchiveViewer keep its alt text.

   `publication` is the short label shown in the viewer caption.
   ------------------------------------------------------------------ */

import type { PressClipping } from "@/lib/miftah-press-archive";

const DIR = "/assets/news-articles/";
const file = (name: string) => DIR + encodeURIComponent(name);

export const SIRAJ_PRESS_CLIPPINGS: readonly PressClipping[] = [
  {
    src: file("Dr siraj neodent dental clinic Mehdipatnam news.jpg"),
    width: 829,
    height: 1024,
    publication: "The Siasat Daily \u00b7 Professional dental lecture",
    alt: "The Siasat Daily, Hyderabad \u2014 press coverage of a professional dental lecture given by Dr. Mohd. Siraj Ur Rahman",
  },
  {
    src: file("Dr siraj neodent dental clinic Mehdipatnam news article.jpg"),
    width: 803,
    height: 1280,
    publication: "The Siasat Daily \u00b7 Front-page dental care feature",
    alt: "The Siasat Daily \u2014 front-page feature on dental care at Neodent",
  },
  {
    src: file("Dr siraj neodent dental clinic Nampally news article.jpg"),
    width: 811,
    height: 1280,
    publication: "The Siasat Daily \u00b7 Dental awareness feature",
    alt: "The Siasat Daily \u2014 feature on dental awareness delivered by Dr. Mohd. Siraj Ur Rahman",
  },
  {
    src: file("Dr siraj neodent dental clinic Nampally news about health.jpg"),
    width: 1080,
    height: 879,
    publication: "The Siasat Daily \u00b7 Dental implant awareness camp",
    alt: "The Siasat Daily \u2014 coverage of a Neodent dental implant awareness camp",
  },
  {
    src: file("Dr siraj and dr. Miftah neodent dental clinic Nampally news.jpg"),
    width: 439,
    height: 639,
    publication: "The Siasat Daily \u00b7 Clinical team press report",
    alt: "The Siasat Daily \u2014 press report on Dr. Mohd. Siraj Ur Rahman and Dr. Md. Miftah Ur Rahman at Neodent Nampally",
  },
  {
    src: file("Dr siraj neodent dental clinic Nampally news.jpg"),
    width: 788,
    height: 1226,
    publication: "The Siasat Daily \u00b7 Front-page dental care feature",
    alt: "The Siasat Daily \u2014 front-page feature on dental care at Neodent Nampally",
  },
  {
    src: file("Dr siraj and dr. Miftah neodent dental clinic Nampally news post.jpg"),
    width: 631,
    height: 1280,
    publication: "The Siasat Daily \u00b7 Orthodontic treatment feature",
    alt: "The Siasat Daily \u2014 feature on modern orthodontic treatment involving Neodent's clinical team",
  },
  {
    src: file("Dr siraj neodent dental clinic Nampally news hyderabad.jpg"),
    width: 835,
    height: 1280,
    publication: "The Siasat Daily \u00b7 Nampally clinic report",
    alt: "The Siasat Daily \u2014 report on Neodent Nampally, Hyderabad",
  },
  {
    src: file("Dr siraj and Dr Miftah neodent dental clinic Nampally news.jpg"),
    width: 584,
    height: 1280,
    publication: "The Siasat Daily \u00b7 Clinical team coverage",
    alt: "The Siasat Daily \u2014 coverage of Neodent's clinical team at Nampally",
  },
  {
    src: file("Dr siraj neodent dental clinic Nampally news press.jpg"),
    width: 759,
    height: 1280,
    publication: "The Siasat Daily \u00b7 Nampally press coverage",
    alt: "The Siasat Daily \u2014 press coverage of Neodent's Nampally practice",
  },
  {
    src: file("Dr siraj and dr. Miftah neodent dental clinic Nampally news article.jpg"),
    width: 890,
    height: 1280,
    publication: "The Siasat Daily \u00b7 Specialist services article",
    alt: "The Siasat Daily \u2014 article on Neodent's specialist dental services at Nampally",
  },
];
