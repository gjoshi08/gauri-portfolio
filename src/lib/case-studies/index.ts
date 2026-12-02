import type { CaseStudy } from "./types";
import { saarthi } from "./saarthi";
import { paytm } from "./paytm";
import { birds } from "./birds";
import { tradewise } from "./tradewise";
import { threadsBluesky } from "./threads-bluesky";
import { twoWheelerDashboard } from "./two-wheeler-dashboard";

export * from "./types";

/** Case files that have moved to the full dossier format. */
const STUDIES: Record<string, CaseStudy> = {
  [saarthi.slug]: saarthi,
  [paytm.slug]: paytm,
  [birds.slug]: birds,
  [tradewise.slug]: tradewise,
  [threadsBluesky.slug]: threadsBluesky,
  [twoWheelerDashboard.slug]: twoWheelerDashboard,
};

export const getStudy = (slug: string): CaseStudy | undefined => STUDIES[slug];
