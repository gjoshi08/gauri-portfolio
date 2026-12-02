import type { CaseStudy, Img } from "./types";

/**
 * CASE 003 · Birds of Gujarat
 * Sources: the live Framer site (birds-of-gujarat.framer.website), its walkthrough
 * recording, and the project summary already in the portfolio.
 * The "first sketches" sheet is a low-fidelity reconstruction drawn for this file.
 */

const D = "/case-files/birds/";
const shot = (name: string, alt: string): Img => ({ src: `${D}${name}.webp`, alt, w: 1400, h: 669 });

export const birds: CaseStudy = {
  slug: "birds-of-gujarat",
  opened: "2026",
  record: {
    subject: "Gujarat's birds, scattered across lists and datasets",
    photo: { src: `${D}record.webp`, alt: "Illustrated flamingo from the website's opening section", w: 620, h: 616, caption: "Exhibit A · The flamingo, opening scene" },
    fields: [
      { label: "Investigator", value: "Gauri Joshi" },
      { label: "Role", value: "Information Designer, UX Designer" },
      { label: "Course", value: "M.Des IUxD" },
      { label: "Guided by", value: "Prof. Anupam Rana" },
    ],
    summary:
      "Educational websites overwhelm people when large amounts of information arrive without a narrative. This investigation brought together ecological, observational and migratory data on Gujarat's birds, then turned it into a scroll driven story built in Framer with illustrations drawn in Procreate.",
    history: [
      { module: "Data research", title: "Understanding bird data", detail: "Sources, structure and the dataset" },
      { module: "Design · Build", title: "Where Birds Find Their Way", detail: "Sketches, illustrations, Framer website" },
    ],
  },
  parts: [
    /* ============================================================ PART I */
    {
      id: "data",
      numeral: "I",
      module: "Data Research",
      title: "Understanding Bird Data in Gujarat",
      note: "Ecological, observational and migratory data brought together to understand bird diversity across Gujarat.",
      docs: [
        {
          id: "sources",
          tab: "Source Register",
          code: "SRC-003",
          title: "Source Register",
          subtitle: "Where the evidence came from",
          blocks: [
            {
              kind: "findings",
              head: ["Source", "Used for"],
              rows: [
                { label: "eBird", finding: "Large scale bird observation data and real time sighting records. The primary source." },
                { label: "Birds of Gujarat", finding: "Species collection and regional insights." },
                { label: "Avibase", finding: "Global bird checklist database." },
                { label: "Bird Count India", finding: "Migration data and birding resources." },
                { label: "Own research PDF", finding: "Field guides and research publications on Gujarat bird distribution." },
              ],
            },
            {
              kind: "fields",
              items: [
                { label: "Illustrations", value: "Procreate" },
                { label: "Website", value: "Designed and developed in Framer" },
              ],
            },
          ],
        },
        {
          id: "dataset",
          tab: "Data Structure",
          code: "DAT-003",
          title: "Building the Dataset",
          subtitle: "Organised by more than a bird's name",
          stamp: "Verified",
          blocks: [
            {
              kind: "findings",
              head: ["Lens", "What it records"],
              rows: [
                { label: "Habitats", finding: "Where birds are found: wetlands, forests, grasslands, coastal regions." },
                { label: "Regions", finding: "District wise distribution across Gujarat." },
                { label: "Behaviour", finding: "Migration and seasonal movement." },
                { label: "Status", finding: "Resident, Winter Visitor, Vagrant, Migratory Breeder." },
                { label: "Conservation", finding: "LC, NT, VU, EN, CR." },
              ],
            },
            {
              kind: "tally",
              items: [
                { value: "60–65%", label: "of commonly observed birds use wetlands" },
                { value: "35–40%", label: "use grasslands" },
              ],
            },
            {
              kind: "box",
              title: "Finding",
              body: "Gujarat has many habitats, but wetlands and grasslands support the highest number of visible bird species. They offer food, space and seasonal change that attract both resident and migratory birds.",
            },
          ],
        },
      ],
    },

    /* ============================================================ PART II */
    {
      id: "story",
      numeral: "II",
      module: "Design · Build",
      title: "Where Birds Find Their Way",
      note: "The data told as a journey instead of a list: one scroll, each section a different way into the same birds.",
      docs: [
        {
          id: "sketches",
          tab: "Sketches",
          code: "WRK-003",
          title: "Initial Sketches",
          subtitle: "Low fidelity layouts for the scroll",
          blocks: [
            {
              kind: "exhibit",
              label: "Sheet 01 · first sketches",
              image: { src: `${D}sketches.webp`, alt: "Pencil wireframes of six website sections: hero, habitats, nest of feathers, migration map, identify a bird and bird card", w: 1600, h: 960 },
              caption: "Six sections planned as one continuous scroll, each opening the same data from a different angle.",
            },
            {
              kind: "steps",
              title: "What each section does",
              items: [
                { title: "Habitats", body: "Hover over a terrain to read its bird story." },
                { title: "The nest", body: "Each feather is a species. Filter by wetlands or grasslands." },
                { title: "Migration", body: "Intensity across Gujarat, month by month." },
                { title: "Identify", body: "Shape, size, beak, habitat, plumage, flight and sounds." },
              ],
            },
          ],
        },
        {
          id: "exhibits",
          tab: "Exhibits",
          code: "EXH-003",
          title: "Exhibits",
          subtitle: "Stills from the website",
          blocks: [
            {
              kind: "plates",
              items: [
                { ...shot("hero", "Opening section with an illustrated flamingo and the line Where Birds Find Their Way"), caption: "Where Birds Find Their Way. The opening hook." },
                { ...shot("habitats", "Illustrated terrain with wetlands and grasslands labels"), caption: "Explore Gujarat through its habitats. Hover a terrain." },
              ],
            },
            {
              kind: "plates",
              items: [
                { ...shot("nest", "A nest woven from feathers with habitat filters"), caption: "The nest. Each feather represents a bird species." },
                { ...shot("bird-card", "Dalmatian Pelican card with scientific name, location, population and status"), caption: "A feather opens its bird: the Dalmatian Pelican card." },
              ],
            },
            {
              kind: "plates",
              items: [
                { ...shot("migration", "Map of migration intensity with seasonal ranges"), caption: "Mapping migration intensity across the seasons." },
                { ...shot("identify", "How to identify a bird with seven clues"), caption: "How to identify a bird: seven clues to click through." },
              ],
            },
          ],
        },
        {
          id: "closing",
          tab: "Closing Report",
          code: "CLS-003",
          title: "Closing Report",
          stamp: "Case Closed",
          blocks: [
            {
              kind: "findings",
              head: ["Record", "Entry"],
              rows: [
                { label: "Problem", finding: "Educational websites overwhelm users when large amounts of information arrive without a clear narrative or an engaging way to explore it." },
                { label: "Insight", finding: "People engage more meaningfully when information is structured as a journey rather than a static collection of facts." },
                { label: "Design", finding: "A responsive, scroll driven website combining information architecture, visual storytelling and motion." },
                { label: "Outcome", finding: "Information about Gujarat's bird diversity becomes more accessible and engaging to explore." },
              ],
            },
            { kind: "hand", by: "From the site", text: "Gujarat isn't just a place, it's a stopover, a home, and a journey." },
          ],
        },
      ],
    },
  ],
  archive: [{ label: "Visit the live website", url: "https://birds-of-gujarat.framer.website/" }],
};
