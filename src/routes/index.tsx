import { createFileRoute } from "@tanstack/react-router";
import { BureauNav, BureauFooter } from "@/Components/bureau-chrome";
import { InvestigationRoom } from "@/Components/investigation-room";
import {
  InvestigatorSection,
  FieldInvestigationsSection,
  BureauDispatchSection,
  ClosingTheCaseSection,
} from "@/Components/landing-sections";

export const Route = createFileRoute("/")({
  component: Home,
});

/**
 * Landing page
 *  01 Bureau Entrance + 02 Investigation Wall  → <InvestigationRoom /> (primary project showcase)
 *  03 The Investigator                         → personnel dossier
 *  04 Field Investigations                     → supplementary explorations on an investigation map
 *  05 Bureau Dispatch                          → testimonials as a field broadcast
 *  06 Closing the Case                         → contact
 */
function Home() {
  return (
    <div className="min-h-screen texture-paper grain-fine">
      {/* SECTIONS 01–02 — keyhole entrance and evidence wall */}
      <InvestigationRoom continueTo="bureau-hq" />

      <div id="bureau-hq" aria-hidden />
      <BureauNav current="/" />

      <main>
        <InvestigatorSection />
        <FieldInvestigationsSection />
        <BureauDispatchSection />
      </main>

      <ClosingTheCaseSection />
      <BureauFooter />
    </div>
  );
}
