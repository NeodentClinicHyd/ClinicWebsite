import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { MobileCtaButtons } from "@/components/ui/MobileCtaButtons";
import {
  onlineConsultPhone,
  onlineConsultTelPhone,
  onlineConsultWhatsappUrl,
} from "@/lib/site-data";
import { OnlineConsultHeader } from "./OnlineConsultHeader";
import {
  OnlineConsultClosing,
  OnlineConsultConcerns,
  OnlineConsultFacts,
  OnlineConsultFaq,
  OnlineConsultScope,
  OnlineConsultSteps,
  OnlineConsultVisit,
} from "./OnlineConsultSections";
import styles from "./OnlineConsultPage.module.css";

/* ------------------------------------------------------------------
   /online-dental-consultation page wrapper (server component, like
   DoctorsPageView). Navbar transparent over the dark header, the page
   sections, the sitewide Footer, then the mobile bar with WhatsApp
   pointed at the online-consultation chat. Metadata and JSON-LD stay
   in app/online-dental-consultation/page.tsx.
   ------------------------------------------------------------------ */

export function OnlineConsultPageView() {
  return (
    <div className={`site ${styles.page}`} style={{ overflowX: "clip", overflowY: "visible" }}>
      <Navbar overHero />
      <main>
        <OnlineConsultHeader />
        <OnlineConsultFacts />
        <OnlineConsultConcerns />
        <OnlineConsultScope />
        <OnlineConsultSteps />
        <OnlineConsultFaq />
        <OnlineConsultVisit />
        <OnlineConsultClosing />
      </main>
      <Footer callPhone={onlineConsultPhone} callTel={onlineConsultTelPhone} />
      <div className="mobile-bar">
        <MobileCtaButtons
          whatsappHref={onlineConsultWhatsappUrl}
          callHref={onlineConsultTelPhone}
        />
      </div>
    </div>
  );
}
