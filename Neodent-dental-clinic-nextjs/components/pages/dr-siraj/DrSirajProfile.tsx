import { ProfileIndex } from "./ProfileIndex";
import { PhilosophyCard } from "./PhilosophyCard";
import { Biography } from "./Biography";
import { ClinicalFocus } from "./ClinicalFocus";
import { FullScope } from "./FullScope";
import { PublicTalks } from "./PublicTalks";
import { Teaching } from "./Teaching";
import { PressArchive } from "./PressArchive";
import { PhotoWall } from "./PhotoWall";
import { Locations } from "./Locations";
import { ClosingCta } from "./ClosingCta";

/* ------------------------------------------------------------------
   Dr. Mohd. Siraj Ur Rahman -- the sections of the profile below the
   header, in order. Same structure and band rhythm as the Dr. Miftah
   profile, keeping only the sections the site has real content for (no
   patient reviews or publications are attributed to him):
   profile index (light), philosophy seam card, biography (light),
   clinical focus (dark), full scope (light), public talks (dark),
   qualifications and teaching (light), recognition (dark), photographs
   (dark), where to find him (light), closing block (dark).
   ------------------------------------------------------------------ */

export function DrSirajProfile() {
  return (
    <>
      <ProfileIndex />
      <PhilosophyCard />
      <Biography />
      <ClinicalFocus />
      <FullScope />
      <PublicTalks />
      <Teaching />
      <PressArchive />
      <PhotoWall />
      <Locations />
      <ClosingCta />
    </>
  );
}
