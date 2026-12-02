import type { CaseStudy } from "./types";

/**
 * CASE 005 · TWO WHEELER DASHBOARD — open investigation.
 * Only the record is on file. Nothing here is invented: the documents
 * will be added as the research and design work is completed.
 */
export const twoWheelerDashboard: CaseStudy = {
  slug: "two-wheeler-dashboard",
  opened: "2026",
  record: {
    subject: "What a rider needs to understand at a glance",
    fields: [
      { label: "Investigator", value: "Gauri Joshi" },
      { label: "Role", value: "Interaction & Product Designer" },
      { label: "Domain", value: "Automotive HMI, instrument cluster" },
      { label: "Date opened", value: "2026" },
    ],
    summary:
      "An open investigation into the instrument cluster of a two wheeler. Research and design are in progress, and this file grows as the work does.",
  },
  parts: [
    {
      id: "open",
      numeral: "I",
      module: "Ongoing",
      title: "Investigation in progress",
      note: "Documents are filed here as the work develops.",
      docs: [
        {
          id: "pending",
          tab: "Status",
          code: "OPN-005",
          title: "Status Report",
          blocks: [
            {
              kind: "box",
              title: "Line of inquiry",
              body: "What does a rider need to understand in a single glance, and how should the dashboard present it?",
            },
            {
              kind: "pending",
              title: "Evidence pending",
              body: "Research findings, sketches, screens and testing will be filed here as the investigation progresses.",
            },
          ],
        },
      ],
    },
  ],
};
