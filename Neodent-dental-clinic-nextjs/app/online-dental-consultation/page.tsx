import type { Metadata } from "next";
import { OnlineConsultPageView } from "@/components/pages/online-consultation/OnlineConsultPageView";
import {
  META_DESCRIPTION,
  META_TITLE,
  PAGE_PATH,
  SHARE_DESCRIPTION,
  SHARE_TITLE,
  onlineConsultJsonLd,
} from "@/lib/pages/online-consultation-content";
import { SITE_NAME } from "@/lib/site-data";

/* ------------------------------------------------------------------
   /online-dental-consultation -- online video consultation with
   Dr. Safoora Talha. Same construction as the treatment pages:
   metadata here, the view in components/pages/online-consultation/.

   og:image / twitter:image: this page has its own share card,
   opengraph-image.jpg and twitter-image.jpg in this folder (with .alt.txt
   files), because the link is mostly shared on WhatsApp and social media.
   Next attaches them by file convention; file-based images override the
   metadata object, so no `images` key is set below. The card is rendered
   by .audit/online-consultation/make-og.mjs; re-run it if the doctor,
   headline or phone number changes.

   JSON-LD: BreadcrumbList, MedicalWebPage, Person, Service and FAQPage,
   built in lib/pages/online-consultation-content.ts from the same
   strings the page renders. No price, hours, ratings or reviews.
   ------------------------------------------------------------------ */

export const metadata: Metadata = {
  title: { absolute: META_TITLE },
  description: META_DESCRIPTION,
  alternates: {
    canonical: PAGE_PATH,
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
  openGraph: {
    type: "website",
    locale: "en_IN",
    url: PAGE_PATH,
    siteName: SITE_NAME,
    title: SHARE_TITLE,
    description: SHARE_DESCRIPTION,
  },
  twitter: {
    card: "summary_large_image",
    title: SHARE_TITLE,
    description: SHARE_DESCRIPTION,
  },
};

export default function Page() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          /* "<" is escaped so no string in the payload can close the tag. */
          __html: JSON.stringify(onlineConsultJsonLd()).replace(/</g, "\\u003c"),
        }}
      />
      <OnlineConsultPageView />
    </>
  );
}
