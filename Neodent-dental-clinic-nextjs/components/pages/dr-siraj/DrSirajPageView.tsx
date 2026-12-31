import { MobileCtaButtons } from "@/components/ui/MobileCtaButtons";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { DrSirajHeader } from "./DrSirajHeader";
import { DrSirajProfile } from "./DrSirajProfile";
import styles from "./DrSirajPage.module.css";

/* ------------------------------------------------------------------
   /doctors/dr-siraj-ur-rahman page wrapper: the same chrome as the
   Dr. Miftah profile (Navbar transparent over the dark header, the
   page's sections, the sitewide Footer and the mobile call bar).
   Metadata and JSON-LD stay in app/doctors/dr-siraj-ur-rahman/page.tsx.
   ------------------------------------------------------------------ */

export function DrSirajPageView() {
  return (
    <div
      className={`site ${styles.page}`}
      /* The global .site clips with overflow: hidden, which makes it a scroll
         container and stops scroll-driven animation from following the page.
         "clip" keeps the same clipping without it (same override as /about,
         /doctors and the Dr. Miftah profile). */
      style={{ overflowX: "clip", overflowY: "visible" }}
    >
      <Navbar overHero />
      <main>
        <DrSirajHeader />
        <DrSirajProfile />
      </main>
      <Footer />
      <div className="mobile-bar">
        <MobileCtaButtons />
      </div>
    </div>
  );
}
