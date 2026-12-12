import type { CaseStudy, Img } from "./types";

/**
 * CASE 005 · GLANCE. UNDERSTAND. RIDE. — Hero Destini 125 dashboard
 * Sources: "Hero_Destini_125.pdf" case study (12 pages), the Figma file
 * "Hero Destini 125 — Refined v2 screens" (v6 Contour, five states) and the
 * published Figma Make prototype.
 */

const D = "/case-files/two-wheeler-dashboard/";
const img = (name: string, alt: string, w: number, h: number): Img => ({ src: `${D}${name}.webp`, alt, w, h });
const PROTOTYPE = "https://search-device-01979595.figma.site";

export const twoWheelerDashboard: CaseStudy = {
  slug: "two-wheeler-dashboard",
  opened: "2026",
  record: {
    subject: "Riders who can't tell, at a glance, what their scooter is doing",
    photo: { ...img("record", "The Destini 125 instrument cluster in evening traffic", 960, 683), caption: "Exhibit A · The cluster, in traffic" },
    fields: [
      { label: "Investigator", value: "Gauri Joshi" },
      { label: "Programme", value: "M.Des, Interaction & UX Design, DAU" },
      { label: "Guide", value: "Dr. Anupam Rana" },
      { label: "Vehicle", value: "Hero Destini 125" },
    ],
    summary:
      "A dashboard has to be read in half a second, under Indian sun, in Indian traffic. This investigation redesigned the Destini 125 display inside its existing housing, glass and M / S buttons, so a rider understands its state in one glance: speed first, fuel second, everything else only when it matters.",
    history: [
      { module: "Research", title: "194 riders, one persona", detail: "Questionnaire, empathy map, storyboard" },
      { module: "Design", title: "Contour", detail: "Five layouts tested, one kept, five states" },
    ],
  },
  parts: [
    /* ============================================================ PART I */
    {
      id: "rider",
      numeral: "I",
      module: "Research · Define",
      title: "Understanding the Rider",
      note: "What riders actually check, where they ride, and the one unclear signal that started it all.",
      docs: [
        {
          id: "challenge",
          tab: "The Challenge",
          code: "INC-005",
          title: "Incident Report",
          subtitle: "A dashboard read in half a second, under Indian sun, in Indian traffic.",
          blocks: [
            {
              kind: "findings",
              head: ["Problem", "Finding"],
              rows: [
                { label: "Information overload", finding: "The original semi-digital cluster splits attention across many small, equal-weight elements. Riders have to hunt for what matters." },
                { label: "Poor readability", finding: "LCD contrast collapses in direct sunlight and glare, exactly when most riders are on the road." },
                { label: "Distraction", finding: "Every extra glance away from the road is a risk. An indicator that may or may not be blinking makes riders look twice." },
              ],
            },
            {
              kind: "box",
              title: "Goal",
              body: "Redesign the Destini 125 display, inside its existing housing, glass and M / S buttons, so a rider understands its state in one glance.",
            },
            { kind: "hand", by: "Meera, primary persona", text: "Sometimes I am not even sure if my indicator's on." },
          ],
        },
        {
          id: "survey",
          tab: "Survey",
          code: "SVR-005",
          title: "Survey Report",
          subtitle: "194 two-wheeler riders answered the questionnaire",
          blocks: [
            {
              kind: "tally",
              items: [
                { value: "194", label: "riders surveyed" },
                { value: "69.6%", label: "ride every day" },
                { value: "63.9%", label: "have 5+ years of riding experience" },
              ],
            },
            {
              kind: "bars",
              title: "What riders check while riding",
              total: 100,
              n: 194,
              percent: true,
              items: [
                { label: "Speed", count: 88.7 },
                { label: "Fuel", count: 85.6 },
                { label: "Navigation", count: 42.3 },
                { label: "Range", count: 40.7 },
                { label: "Time", count: 36.6 },
              ],
            },
            {
              kind: "bars",
              title: "Where they ride",
              total: 100,
              n: 194,
              percent: true,
              items: [
                { label: "Harsh sunlight", count: 55.2 },
                { label: "Rain", count: 50.5 },
                { label: "Night", count: 19.6 },
              ],
            },
            {
              kind: "bars",
              title: "How they want to control it",
              total: 100,
              n: 194,
              percent: true,
              items: [
                { label: "Buttons + touch", count: 48.5 },
                { label: "Buttons only", count: 33.5 },
                { label: "Touch only", count: 26.3 },
                { label: "Voice", count: 16.5 },
              ],
            },
            {
              kind: "box",
              title: "Insight",
              body: "Speed and fuel dominate every glance. The display has to win in sunlight first, and rider hands stay on the bar. Riders asked for simplicity (62.4%), trustworthiness (44.3%) and a minimalist display (33.0%).",
            },
          ],
        },
        {
          id: "persona",
          tab: "The Rider",
          code: "PER-005",
          title: "Subject Profile",
          subtitle: "Built from the questionnaire's “Minimalist Commuter” segment (~30–35% of respondents)",
          blocks: [
            {
              kind: "fields",
              items: [
                { label: "Name", value: "Meera Khanna, 34" },
                { label: "Occupation", value: "Primary school teacher, Pune" },
                { label: "Rides", value: "Hero Destini 125 · 8 years of riding" },
                { label: "Habit", value: "Relies on the analog speed dial; skips Bluetooth features while riding" },
              ],
            },
            {
              kind: "statements",
              items: [
                { quote: "I can't always see the display properly in sunlight.", label: "Says" },
                { quote: "I don't need fancy tech, I just want it to be clear and reliable.", label: "Says" },
                { quote: "One unclear signal can put me in real danger.", label: "Thinks" },
                { quote: "I need to trust what I see, not guess it.", label: "Thinks" },
              ],
            },
          ],
        },
        {
          id: "opportunity",
          tab: "The Opportunity",
          code: "HMW-005",
          title: "The Blink That Wasn't",
          subtitle: "One unclear indicator: a small display problem with real consequences",
          stamp: "Reviewed",
          blocks: [
            {
              kind: "exhibit",
              label: "Storyboard",
              image: img("storyboard", "Pencil storyboard: Meera signals at a turn, the indicator blink isn't visible in the morning sun, and a near miss follows", 900, 585),
              caption: "Meera signals at a turn. In the morning sun there is no visible blink, other riders miss it, and a near miss follows.",
            },
            {
              kind: "box",
              title: "How might we",
              numbered: true,
              items: [
                "Visibility: make the indicator status instantly recognisable, even in peripheral vision?",
                "Attention: help riders stay focused on the road without constantly checking the dashboard?",
                "Confidence: build rider confidence by removing uncertainty about what the scooter is doing?",
              ],
            },
            {
              kind: "box",
              title: "Opportunity",
              body: "Turn the existing display into a one-glance instrument: speed first, fuel second, everything else only when it matters, legible in full sun.",
            },
          ],
        },
      ],
    },

    /* ============================================================ PART II */
    {
      id: "contour",
      numeral: "II",
      module: "Ideate · Prototype",
      title: "Contour",
      note: "Back to paper, five layouts, one that fits the glass, and one layout across five states.",
      docs: [
        {
          id: "sketches",
          tab: "Sketchbook",
          code: "WRK-005",
          title: "Back to Paper",
          subtitle: "Critiquing the first coursework prototype before touching Figma again",
          blocks: [
            {
              kind: "exhibit",
              label: "Sketchbook pp. 06–07",
              image: img("sketchbook-critique", "Sketchbook spread critiquing the v1 prototype and sketching four ways to lay out the glass", 1693, 1072),
              caption: "Critique of v1, and four ways to lay out the glass.",
            },
            {
              kind: "findings",
              head: ["Removed from v1", "Why"],
              rows: [
                { label: "Touch panel + voice", finding: "Hands leave the bar while riding. Removed." },
                { label: "Seven small boxes", finding: "Seven boxes meant seven glances. Fuel was a tiny icon, yet 85.6% check it." },
                { label: "Navigation as big as speed", finding: "The hierarchy was flat. Speed must lead." },
                { label: "Manual brightness slider", finding: "Replaced by an automatic, ambient-light response." },
              ],
            },
            {
              kind: "exhibit",
              label: "Sketchbook pp. 08–09",
              image: img("sketchbook-contour", "Sketchbook spread drawing the Contour layout from the glass outline, then one layout across five states", 1666, 1072),
              caption: "Drawing the Contour layout from the glass, then one layout across five states.",
            },
          ],
        },
        {
          id: "iteration",
          tab: "Iteration",
          code: "ITR-005",
          title: "Five Layouts. One That Fits the Glass.",
          blocks: [
            {
              kind: "findings",
              head: ["Layout", "Verdict"],
              rows: [
                { label: "v1 · Coursework prototype", finding: "Touch panel, voice assistant, seven equal boxes. Rich, but asks for too many glances." },
                { label: "A · Three-zone grid", finding: "Clear, but flat: it ignored the curved glass and left the edges empty." },
                { label: "B · Circular cockpit", finding: "A round dial inside a wide glass: dead corners, and it felt too safe." },
                { label: "C · Light blades", finding: "Bold, but the light strokes cut through the numbers and read badly." },
                { label: "D · Contour ✓", finding: "Every graphic is an offset of the original glass outline. Kept." },
              ],
            },
            {
              kind: "steps",
              title: "Rules the interface follows",
              items: [
                { title: "One glance, one answer", body: "Speed sits large in the centre. Everything else is secondary." },
                { title: "Speed › fuel › context", body: "The two values riders check most get the two strongest positions." },
                { title: "Red means critical", body: "Caution is amber; service reminders stay neutral." },
                { title: "Follow the glass", body: "Speed band, side gauges and dividers are offsets of the glass outline." },
                { title: "Hands on the bar", body: "All interaction uses the existing M and S switches." },
              ],
            },
            {
              kind: "fields",
              items: [
                { label: "Typeface", value: "Saira SemiCondensed, tabular digits; speed about 15 mm tall" },
                { label: "Colour", value: "Normal #1FD2FF · Caution #FFB020 · Critical #FF3B30" },
              ],
            },
          ],
        },
        {
          id: "final",
          tab: "Final Interface",
          code: "EXH-005",
          title: "Exhibits · Contour",
          subtitle: "Inside the original housing: same glass, same M / S switches",
          blocks: [
            {
              kind: "exhibit",
              label: "Normal riding",
              image: img("final-normal", "Contour dashboard in the Destini 125 housing: speed band, 42 km/h, fuel 72%, trip 23.4 km, tell-tales and M / S switches", 1400, 884),
              caption: "Speed band on the arched top edge, fuel and trip gauges leaning with the glass, tell-tales in their own row.",
            },
            {
              kind: "exhibit",
              label: "One layout, five states",
              image: img("five-states", "The same layout in five states: normal, navigation, low fuel, caution and critical", 1920, 722),
              caption: "Normal, navigation, low fuel, caution and critical. M switches trip and navigation; S acts on the current message.",
            },
            {
              kind: "link",
              label: "Open the live prototype",
              url: PROTOTYPE,
              note: "Interactive Figma Make prototype with simulated ignition, sensors and phone navigation.",
            },
          ],
        },
        {
          id: "closing",
          tab: "Closing Report",
          code: "CLS-005",
          title: "Read It Once. Keep Riding.",
          stamp: "Case Closed",
          blocks: [
            {
              kind: "tally",
              items: [
                { value: "5", label: "dashboard states in one consistent layout" },
                { value: "2", label: "handlebar switches run every interaction" },
                { value: "0", label: "new hardware: housing, glass and buttons unchanged" },
              ],
            },
            {
              kind: "findings",
              head: ["Lesson", "What happened"],
              rows: [
                { label: "The form is the brief", finding: "Designing inside a fixed housing pushed me away from generic cockpit layouts. Drawing every element from the glass outline gave the strongest result." },
                { label: "Research set the hierarchy", finding: "Speed and fuel led because 194 riders said so, which made it easier to cut features I liked, such as voice and touch." },
                { label: "Iteration needed honesty", finding: "Two directions looked exciting and failed on legibility. Rejecting them early saved the final design." },
              ],
            },
            {
              kind: "box",
              title: "Not yet tested",
              items: [
                "No usability testing with riders yet; the design rests on survey data and the persona.",
                "Not tested on a real scooter or in direct sunlight; brightness, sensors and navigation are simulated.",
                "Tell-tales follow ISO 6727 / AIS 126 references; compliance not verified.",
              ],
            },
            {
              kind: "box",
              title: "Next",
              items: [
                "Glance-time and legibility tests with commuters, in daylight, on a physical screen mock-up.",
                "A redundant indicator cue (light + tone).",
                "Check the 15 mm digits and the red threshold against real riding speeds.",
              ],
            },
          ],
        },
      ],
    },
  ],
  archive: [
    { label: "Live prototype (Figma Make)", url: PROTOTYPE },
    { label: "Figma screens", url: "https://www.figma.com/design/XGWq8LAns1pyXebfmyqWR6/Hero-Destini-125---Glance.-Understand.-Ride.--Refined-v2-screens-?node-id=12-132" },
  ],
};
