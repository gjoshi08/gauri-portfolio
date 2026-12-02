import type { CaseStudy, Img } from "./types";

/**
 * CASE 004 · TRADEWISE
 * Source: Figma "TRADEWISE — Complete HCI Project": the 18 slide case study,
 * the Redesign V2 web screens and the Chrome extension (side panel) page.
 * The extension is marked "Design for review — not yet implemented" in Figma.
 * The "first sketches" sheet is a low-fidelity reconstruction drawn for this file.
 */

const D = "/case-files/tradewise/";
const img = (name: string, alt: string, w: number, h: number): Img => ({ src: `${D}${name}.webp`, alt, w, h });

export const tradewise: CaseStudy = {
  slug: "tradewise",
  opened: "Nov 2026",
  record: {
    subject: "Traders in the seconds between impulse and action",
    photo: { ...img("record", "TRADEWISE wordmark from the case study cover", 560, 560), caption: "Exhibit A · Behind every trade" },
    fields: [
      { label: "Investigator", value: "Gauri Joshi" },
      { label: "Role", value: "Interaction & Product Designer" },
      { label: "Subject", value: "Human–computer interaction design" },
      { label: "Framework", value: "Circumplex Model of Affect" },
    ],
    summary:
      "The market is fast, but human judgment is not. The problem is not access to data; it is staying deliberate when speed, uncertainty and real stakes compress the time to think. TRADEWISE is a simulated trading companion that shows how the market and the trader may be moving, compares each order with the trader's own plan, and leaves every decision with the human.",
    history: [
      { module: "Web prototype", title: "TRADEWISE", detail: "Research, Circumplex dashboard, Trade Check" },
      { module: "Extension · designed", title: "Chrome side panel", detail: "A companion beside any trading website" },
    ],
  },
  parts: [
    /* ============================================================ PART I */
    {
      id: "investigation",
      numeral: "I",
      module: "Empathise · Define",
      title: "A Trade Is Also a Human Moment",
      note: "Secondary research, an exploratory survey and the brief that shaped what the AI was allowed to do.",
      docs: [
        {
          id: "brief",
          tab: "Assignment Brief",
          code: "BRF-004",
          title: "Assignment Brief",
          subtitle: "AI for society, through a camera we already own",
          blocks: [
            {
              kind: "fields",
              items: [
                { label: "Project", value: "Individual design project" },
                { label: "Theme", value: "AI for society / social cause" },
                { label: "Framework", value: "Circumplex Model of Affect" },
                { label: "Technology", value: "Built-in cameras and sensors" },
                { label: "Tools", value: "AI tools + editing software" },
                { label: "Process", value: "Empathise, Define, Ideate, Prototype" },
              ],
            },
            {
              kind: "box",
              title: "The tension",
              body: "The problem is not access to data. It is staying deliberate when speed, uncertainty and real stakes compress the time to think.",
            },
            { kind: "hand", by: "From the whiteboard", text: "The human stays at the end of the chain." },
          ],
        },
        {
          id: "stakes",
          tab: "The Stakes",
          code: "EVD-004",
          title: "Evidence of Stakes",
          subtitle: "SEBI, September 2024 · secondary research",
          blocks: [
            {
              kind: "tally",
              items: [
                { value: "93%", label: "of individual equity F&O traders made net losses" },
                { value: "1.13 cr+", label: "individual traders, FY22–FY24" },
                { value: "≈ ₹2 lakh", label: "average loss per trader" },
              ],
            },
            {
              kind: "box",
              title: "Read this carefully",
              body: "These figures cover equity futures and options only, not all investing. They show the stakes, not a single cause.",
            },
            {
              kind: "findings",
              head: ["Finding", "What the research says"],
              rows: [
                { label: "Bias shows up in decisions", finding: "Among 379 Indian retail investors, herding, loss aversion and regret aversion were linked to investment decisions. (Chauhan et al., 2024)" },
                { label: "Falling markets raise arousal", finding: "In experiments, downturns raised measured arousal; upward moves did not. Higher arousal went with less risk taking. (Cordes, Nolte & Schneider, 2023)" },
                { label: "A face is not a feeling", finding: "Facial movements are not reliable read-outs of felt emotion, so any camera signal must stay an estimate. (Barrett et al., 2019)" },
              ],
            },
          ],
        },
        {
          id: "survey",
          tab: "Survey",
          code: "SVR-004",
          title: "Survey Report",
          subtitle: "24 people. A directional snapshot.",
          stamp: "Exploratory",
          blocks: [
            {
              kind: "fields",
              items: [
                { label: "Respondents", value: "24 · 17 have traded, 7 want to learn" },
                { label: "Collected", value: "3–16 Nov 2026 · 11 questions" },
              ],
            },
            {
              kind: "bars",
              title: "Reading, planning and recovering all had friction",
              total: 24,
              items: [
                { label: "Said yes or maybe to an AI that notices patterns", count: 21 },
                { label: "Find simple, personalised explanations useful", count: 19 },
                { label: "Found spotting suitable opportunities difficult", count: 10 },
                { label: "Found charts and indicators difficult", count: 9 },
                { label: "Always plan before entering a trade", count: 7 },
              ],
            },
            {
              kind: "bars",
              title: "Traders only",
              total: 17,
              items: [{ label: "Occasionally regretted an impulsive trade", count: 11 }],
            },
            {
              kind: "box",
              title: "Boundary note",
              body: "A small, self-selected sample. Counts are shown as counts, never as claims about all traders. No statistical testing.",
            },
          ],
        },
      ],
    },

    /* ============================================================ PART II */
    {
      id: "design",
      numeral: "II",
      module: "Ideate · Prototype",
      title: "Understand the Market. Understand Yourself.",
      note: "A simulated trading companion: not an auto-trader, not financial advice.",
      docs: [
        {
          id: "hmw",
          tab: "Design Brief",
          code: "HMW-004",
          title: "Design Brief",
          subtitle: "Without taking control away",
          blocks: [
            {
              kind: "box",
              title: "How might we",
              body: "How might we help a trader notice when their behaviour drifts from their plan, without taking control away?",
            },
            {
              kind: "steps",
              title: "Design principles · derived from the research",
              items: [
                { title: "Teach in context", body: "Build understanding before complexity." },
                { title: "Compare, don't command", body: "Show differences without blocking." },
                { title: "Keep affect secondary", body: "Uncertain signals only shape wording." },
                { title: "Close the loop", body: "Turn each session into reflection." },
              ],
            },
          ],
        },
        {
          id: "sketches",
          tab: "Sketches",
          code: "WRK-004",
          title: "Initial Sketches",
          subtitle: "Low fidelity layouts before the prototype",
          blocks: [
            {
              kind: "exhibit",
              label: "Sheet 01 · first sketches",
              image: img("sketches", "Pencil wireframes: dashboard with chart, Market × Trader and AI Observer; two circumplex maps; Trade Check with two equal buttons; Chrome side panel beside a trading website", 1600, 960),
              caption: "The chart and the trader side by side, two maps on the same axes, two equal choices, and a panel that sits beside any site.",
            },
          ],
        },
        {
          id: "system",
          tab: "How It Works",
          code: "SYS-004",
          title: "How It Works",
          subtitle: "Three inputs. One rule. You decide.",
          blocks: [
            {
              kind: "exhibit",
              label: "System diagram",
              image: img("system", "Diagram: camera, market and behaviour inputs feed an affect model, a market score and signal rules into Market × Trader plus the rule; the human decides", 1200, 675),
              caption: "Behaviour leads. The market adds context. The camera, only if switched on, changes how a note is worded, never whether it appears.",
            },
            {
              kind: "findings",
              head: ["Affect model", "Detail"],
              rows: [
                { label: "MobileNetV2", finding: "Frozen trunk from an open-source AffectNet model." },
                { label: "RAF-DB", finding: "New expression head, 10,995 training images." },
                { label: "76.6%", finding: "Test accuracy, n = 3,068, macro-F1 0.66. Webcam accuracy not yet measured." },
                { label: "In-browser", finding: "TensorFlow.js. Video never leaves the device." },
              ],
            },
          ],
        },
        {
          id: "exhibits",
          tab: "Web Prototype",
          code: "EXH-004",
          title: "Exhibits · Web Prototype",
          subtitle: "Before, during and after a trade",
          blocks: [
            {
              kind: "plates",
              items: [
                { ...img("dashboard", "Dashboard: stock chart with planned entry, stop and target, Market × Trader and the AI Observer", 1440, 800), caption: "Dashboard. The market and you, on one screen." },
                { ...img("circumplex", "Two circumplex maps: market psychology and your estimated state", 1440, 760), caption: "Two maps, the same two axes. An estimate, never a verdict." },
              ],
            },
            {
              kind: "plates",
              items: [
                { ...img("trade-check", "Trade Check: interpretation, strategy comparison and equal Pause & review and Continue buttons", 1440, 590), caption: "During · Trade Check. Pause at the point of drift." },
                { ...img("trade-history", "Trade history with check-ins, signals at entry and a post-exit reflection", 1440, 750), caption: "After · Trade History. Return to evidence, not self-judgment." },
              ],
            },
          ],
        },
        {
          id: "extension",
          tab: "Chrome Extension",
          code: "EXT-004",
          title: "Supplementary Exhibit · Chrome Extension",
          subtitle: "A calm companion beside any trading website · designed for review",
          blocks: [
            {
              kind: "exhibit",
              label: "Context",
              image: img("ext-context", "TRADEWISE side panel open beside a placeholder trading website", 1100, 640),
              caption: "TRADEWISE sits in Chrome's side panel. It cannot see, read or control the trading page. Designed from the V2 design system; not yet implemented.",
            },
            {
              kind: "screens",
              items: [
                { ...img("ext-ai-input", "Side panel: AI input when an order differs from strategy, with why it appeared", 360, 1018), title: "AI input, only with two signals", points: ["Appears only when an order differs from strategy and another behavioural signal is present"] },
                { ...img("ext-check", "Side panel: Trade Check result with strategy checks and behavioural signals", 337, 1100), title: "Check before you decide", points: ["Practice orders use virtual money", "Nothing is blocked"] },
                { ...img("ext-me", "Side panel: Me tab with trader circumplex and optional camera preview", 322, 1100), title: "Camera optional, off by default", points: ["Processed on this device", "Never recorded or uploaded"] },
              ],
            },
          ],
        },
        {
          id: "closing",
          tab: "Closing Report",
          code: "CLS-004",
          title: "Closing Report",
          subtitle: "A face is not a fact",
          stamp: "Case Closed",
          blocks: [
            {
              kind: "findings",
              head: ["The product does not claim to", "Instead"],
              rows: [
                { label: "Know how you feel", finding: "An optional, on-device estimate, with its confidence always visible." },
                { label: "Predict prices", finding: "A Circumplex-inspired reading of market sentiment and activity." },
                { label: "Recommend stocks", finding: "A comparison with the trader's own saved plan." },
                { label: "Place, block or change orders", finding: "Pause & review and Continue are equal choices." },
              ],
            },
            {
              kind: "box",
              title: "Evidence so far",
              body: "Tested: automated browser checks of consent, privacy and network. Not yet: usability with traders or webcam accuracy.",
            },
            { kind: "hand", by: "The takeaway", text: "AI provides input. The human makes the decision." },
          ],
        },
      ],
    },
  ],
};
