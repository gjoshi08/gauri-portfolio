import type { CaseStudy, Img } from "./types";

/**
 * FIELD INVESTIGATION D · Threads vs Bluesky
 * Source: "comparative UX.pdf" (User Experience Analysis, M.Des IUxD, DAU, Nov 2025).
 * "Law applied" tallies were read from the tick / cross on each of the 32 law pages.
 */

const D = "/case-files/threads-bluesky/";
const page = (name: string, alt: string): Img => ({ src: `${D}${name}.webp`, alt, w: 1462, h: 1034 });

export const threadsBluesky: CaseStudy = {
  slug: "threads-vs-bluesky",
  opened: "Nov 2025",
  record: {
    subject: "Two platforms built to replace X (Twitter)",
    photo: { src: "/images/archive/ux-analysis.webp", alt: "Threads and Bluesky screens side by side", w: 582, h: 455, caption: "Exhibit D · Threads and Bluesky, side by side" },
    fields: [
      { label: "Investigator", value: "Gauri Joshi" },
      { label: "Course", value: "M.Des IUxD, DAU" },
      { label: "Guided by", value: "Dr. Anupam Rana" },
      { label: "Method", value: "32 principles, 4 frameworks, user reviews" },
    ],
    summary:
      "Threads and Bluesky both launched in 2023 as alternatives to X. This field investigation put the two apps side by side, screen by screen, against Fogg's Behavior Model, Nir Eyal's Hook Model, the Laws of UX and Jakob Nielsen's ten usability heuristics, then closed with what users themselves were saying.",
    history: [
      { module: "Subject A", title: "Threads", detail: "Meta · July 2023 · Instagram login" },
      { module: "Subject B", title: "Bluesky", detail: "Decentralised · AT Protocol · 2023" },
    ],
  },
  parts: [
    /* ============================================================ PART I */
    {
      id: "subjects",
      numeral: "I",
      module: "The Subjects",
      title: "Two Answers to the Same Question",
      note: "Both set out as alternatives to X. One leans on familiarity, the other on openness and control.",
      docs: [
        {
          id: "profiles",
          tab: "Subject Profiles",
          code: "SUB-D",
          title: "Subject Profiles",
          subtitle: "Who they are and what they promise",
          blocks: [
            {
              kind: "findings",
              head: ["Subject", "Profile"],
              rows: [
                { label: "Threads", finding: "Microblogging by Meta, launched July 2023 with Instagram login and follower sync. Reached 100M users in 5 days, then saw activity fall by 80% after launch." },
                { label: "Experience", finding: "Clean Instagram-style UI and a familiar layout. Fewer features mean low cognitive load." },
                { label: "Bluesky", finding: "Decentralised microblogging from Twitter co-founder Jack Dorsey, built on the AT Protocol with independent servers and custom moderation." },
                { label: "Experience", finding: "Chronological feed and high user control, but slightly more effort for new users to understand federation." },
              ],
            },
            {
              kind: "box",
              title: "Parameters of the investigation",
              numbered: true,
              items: [
                "Fogg's Behavior Model: time, money, physical effort, brain cycles, social deviance, non-routine",
                "Nir Eyal's Hook Model: trigger, action, variable reward, investment",
                "Laws of UX: common region, Parkinson's, serial position, proximity, Jakob's, Fitts's, Hick's and more",
                "Jakob Nielsen's 10 usability heuristics",
                "Customer feedback analysis",
              ],
            },
          ],
        },
      ],
    },

    /* ============================================================ PART II */
    {
      id: "comparison",
      numeral: "II",
      module: "The Comparison",
      title: "Law by Law",
      note: "Every principle examined on annotated screens from both apps, ending in a verdict: law applied, or not.",
      docs: [
        {
          id: "evidence",
          tab: "Evidence",
          code: "EVD-D",
          title: "Evidence Sheets",
          subtitle: "Three of the thirty two",
          blocks: [
            {
              kind: "plates",
              items: [
                { ...page("law-time", "Fogg's law, time: Threads one-step Instagram login against Bluesky's three-step sign up"), caption: "Fogg's time. One-step Instagram login against a three-step sign-up." },
                { ...page("law-fitts", "Fitts's law: Threads post button at the bottom right against Bluesky's at the top right"), caption: "Fitts's law. A thumb-reach post button against one at the top right." },
              ],
            },
            {
              kind: "plates",
              items: [{ ...page("law-zeigarnik", "Zeigarnik effect: Bluesky's setup progress ring asking users to follow 10 accounts"), caption: "Zeigarnik effect. The one law Bluesky applied and Threads did not." }],
            },
          ],
        },
        {
          id: "scorecard",
          tab: "Scorecard",
          code: "SCR-D",
          title: "Scorecard",
          subtitle: "Principles applied, as marked in the study",
          blocks: [
            {
              kind: "tally",
              items: [
                { value: "31 / 32", label: "Threads" },
                { value: "14 / 32", label: "Bluesky" },
              ],
            },
            {
              kind: "findings",
              head: ["Framework", "Threads · Bluesky"],
              rows: [
                { label: "Fogg's elements", finding: "6 of 6 · 1 of 6. Bluesky matched only on money: both are free." },
                { label: "Hook model", finding: "5 of 5 · 3 of 5." },
                { label: "Laws of UX", finding: "10 of 11 · 3 of 11." },
                { label: "Nielsen's heuristics", finding: "10 of 10 · 7 of 10. Bluesky's new icons cost it consistency and recognition." },
              ],
            },
            {
              kind: "box",
              title: "Pattern",
              body: "Threads wins mostly through familiarity: Instagram's login, icons and layout carry over, so there is less to learn. Bluesky introduces new icons and placements users must learn through exploration.",
            },
          ],
        },
        {
          id: "verdict",
          tab: "Final Verdict",
          code: "CLS-D",
          title: "Final Verdict",
          subtitle: "What users said",
          stamp: "Case Closed",
          blocks: [
            {
              kind: "tally",
              items: [
                { value: "4.5 ★", label: "Threads overall rating" },
                { value: "3.5 ★", label: "Bluesky overall rating" },
              ],
            },
            {
              kind: "findings",
              head: ["Subject", "Conclusion"],
              rows: [
                { label: "Threads", finding: "Users appreciate its smooth interface, easy Instagram connection and clutter-free experience. Minor frustrations such as feed refreshing exist, but overall it is found reliable." },
                { label: "Bluesky", finding: "Users praise its concept and community, but frequent loading issues, slow performance and glitches make the experience inconsistent. The platform is still evolving." },
              ],
            },
          ],
        },
      ],
    },
  ],
  archive: [{ label: "Read the full study (PDF)", url: "/case-studies/comparative%20UX.pdf" }],
};
