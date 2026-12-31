import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { AreaPageView } from "@/components/areas/AreaPageView";
import { SITE_URL } from "@/lib/site-data";
import { breadcrumbJsonLd, websiteJsonLd } from "@/lib/structured-data";
import { areaClinicSlugs, getArea, isAreaPublished, visibleAreaSlugs } from "@/lib/area-data";
import { clinicLocations } from "@/lib/clinic-data";

type AreaRouteProps = {
  params: Promise<{ slug: string }>;
};

/* Only areas that pass the publish gate become URLs (docs/seo strategy,
   16.5). Any other slug is a true 404. In `next dev`, drafts are
   generated too so they can be reviewed. */
export const dynamicParams = false;

export function generateStaticParams() {
  return visibleAreaSlugs().map((slug) => ({ slug }));
}

export async function generateMetadata({ params }: AreaRouteProps): Promise<Metadata> {
  const { slug } = await params;
  const area = getArea(slug);
  if (!area || !visibleAreaSlugs().includes(area.slug)) notFound();

  const clinic = clinicLocations[area.primaryClinicSlug];
  const path = `/areas/${area.slug}`;
  const image = clinic.primaryImage;
  const indexable = isAreaPublished(area.slug);

  return {
    title: { absolute: area.seo.title },
    description: area.seo.description,
    alternates: { canonical: path },
    robots: indexable ? { index: true, follow: true } : { index: false, follow: false },
    openGraph: {
      type: "website",
      locale: "en_IN",
      url: path,
      title: area.seo.title,
      description: area.seo.description,
      images: [{ url: image.src, alt: image.alt }],
    },
    twitter: {
      card: "summary_large_image",
      title: area.seo.title,
      description: area.seo.description,
      images: [{ url: image.src, alt: image.alt }],
    },
  };
}

export default async function AreaRoute({ params }: AreaRouteProps) {
  const { slug } = await params;
  const area = getArea(slug);
  if (!area || !visibleAreaSlugs().includes(area.slug)) notFound();

  const canonicalUrl = `${SITE_URL}/areas/${area.slug}`;
  /* The page is ABOUT the real clinic(s). It never defines a new Dentist or
     LocalBusiness whose address is the area (strategy document, 17.3). An
     area associated with both clinics is about both; the main entity stays
     the primary clinic. */
  const clinicEntityId = `${SITE_URL}/clinic/${area.primaryClinicSlug}#clinic`;
  const aboutIds = areaClinicSlugs(area).map((clinicSlug) => ({
    "@id": `${SITE_URL}/clinic/${clinicSlug}#clinic`,
  }));

  const jsonLd = [
    breadcrumbJsonLd([
      { name: "Home", path: "/" },
      { name: "Areas", path: "/areas" },
      { name: area.areaName, path: `/areas/${area.slug}` },
    ]),
    {
      "@context": "https://schema.org",
      "@type": "WebPage",
      "@id": `${canonicalUrl}#webpage`,
      url: canonicalUrl,
      name: area.seo.title,
      description: area.seo.description,
      inLanguage: "en-IN",
      isPartOf: { "@id": websiteJsonLd["@id"] },
      about: aboutIds.length > 1 ? aboutIds : aboutIds[0],
      mainEntity: { "@id": clinicEntityId },
    },
    {
      "@context": "https://schema.org",
      "@type": "FAQPage",
      "@id": `${canonicalUrl}#faq`,
      mainEntity: area.faqs.map((faq) => ({
        "@type": "Question",
        name: faq.question,
        acceptedAnswer: { "@type": "Answer", text: faq.answer },
      })),
    },
  ];

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c"),
        }}
      />
      <AreaPageView area={area} />
    </>
  );
}
