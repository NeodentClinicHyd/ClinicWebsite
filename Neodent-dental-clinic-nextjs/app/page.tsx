import type { Metadata } from "next";
import { Home } from "@/components/Home";

const title = "Neodent Dental Hospital | Specialist Dental Care in Hyderabad";
const description =
  "Specialist-led dental care in Hyderabad since 1994 at Mehdipatnam and Nampally: prosthodontics, implants and restorative dentistry, plus online video consultations.";

export const metadata: Metadata = {
  // `absolute` bypasses the root layout's title.template
  // ("%s | Neodent Dental Hospital") since this title already spells
  // out the full brand name.
  title: { absolute: title },
  description,
  alternates: {
    canonical: "/",
  },
  openGraph: {
    title,
    description,
    url: "/",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title,
    description,
  },
};

export default function Page() {
  return <Home />;
}
