import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { publishedAreaSlugs, visibleAreaSlugs } from "@/lib/area-data";
import { breadcrumbJsonLd } from "@/lib/structured-data";
import { AreasHubView } from "@/components/areas/AreasHubView";

const title = "Areas We Serve in Hyderabad | Neodent Dental Hospital";
const description =
  "Find which Neodent clinic serves your part of Hyderabad, with opening hours, addresses and directions for our Nampally and Mehdipatnam clinics.";

/* Indexable only once at least one area has passed the publish gate;
   until then /areas is a true 404 in production. */
export function generateMetadata(): Metadata {
  const indexable = publishedAreaSlugs().length > 0;
  return {
    title: { absolute: title },
    description,
    alternates: { canonical: "/areas" },
    robots: indexable ? { index: true, follow: true } : { index: false, follow: false },
  };
}

export default function AreasHubPage() {
  const visible = visibleAreaSlugs();
  if (visible.length === 0) notFound();

  const crumbs = [
    { name: "Home", path: "/" },
    { name: "Areas", path: "/areas" },
  ];

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(breadcrumbJsonLd(crumbs)).replace(/</g, "\\u003c"),
        }}
      />
      <AreasHubView slugs={visible} />
    </>
  );
}
