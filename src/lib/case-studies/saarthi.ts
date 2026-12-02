import type { CaseStudy, Img } from "./types";

/**
 * CASE 001 · From Confusion to Clarity → Saarthi
 * Part I  — Design Research module: field research report and research case study.
 * Part II — User Interface Design module: UI case study and the survey responses.
 * The working sketches sheet was drawn for this file from the final screens.
 */

const D = "/case-files/saarthi/";
const img = (name: string, alt: string, w: number, h: number): Img => ({ src: `${D}${name}.webp`, alt, w, h });

export const saarthi: CaseStudy = {
  slug: "saarthi",
  opened: "23 Jan 2026",
  record: {
    subject: "Citizens lost inside public service offices",
    photo: { ...img("field-entrance", "Main entrance of Sahyog Sankul, Gandhinagar", 1000, 750), caption: "Exhibit A · Sahyog Sankul, 23 Jan 2026" },
    fields: [
      { label: "Investigator", value: "Gauri Joshi" },
      { label: "Role", value: "Design Researcher, UI Designer" },
      { label: "Field site", value: "Gandhinagar, Gujarat" },
      { label: "Date opened", value: "23 Jan 2026" },
    ],
    summary:
      "Citizens arrive with documents and urgency, yet leave without finishing their task. A design research study traced the confusion to the system. The next module turned those findings into Saarthi, a guide through public services.",
    history: [
      { module: "Module I · Design Research", title: "From Confusion to Clarity", detail: "3 weeks of field research" },
      { module: "Module II · User Interface Design", title: "Saarthi", detail: "Survey, design and prototype" },
    ],
  },
  parts: [
    /* ============================================================ PART I */
    {
      id: "research",
      numeral: "I",
      module: "Design Research",
      title: "From Confusion to Clarity",
      note: "A contextual study of government offices. Research only: the outcome was a direction, not an interface.",
      docs: [
        {
          id: "field-report",
          tab: "Field Report",
          code: "FIR-001",
          title: "Field Investigation Report",
          subtitle: "Why do prepared citizens keep coming back?",
          blocks: [
            {
              kind: "fields",
              items: [
                { label: "Duration", value: "3 weeks" },
                { label: "Guided by", value: "Jalp Lakhia" },
                { label: "Sites", value: "Sahyog Sankul, Aadhaar Seva Kendra, Udyog Bhavan, Post Office, Passport Seva Kendra" },
                { label: "Methods", value: "Ethnographic observation, contextual interviews, assisted questioning, literature review" },
              ],
            },
            {
              kind: "tally",
              items: [
                { value: "8", label: "Field visits" },
                { value: "17", label: "Contextual interviews" },
                { value: "5", label: "Service centres" },
              ],
            },
            {
              kind: "photos",
              items: [
                { ...img("field-key-plan", "Key map of blocks A, B and C", 1000, 811), caption: "Key map shows blocks, not services" },
                { ...img("field-directory-board", "Central directory board", 600, 800), caption: "Directory organised by department" },
                { ...img("field-no-guard", "Entrance without guidance", 750, 1000), caption: "Entrance with no help desk" },
                { ...img("field-signposts", "Directional signposts", 600, 800), caption: "Text heavy signposts" },
              ],
            },
            {
              kind: "findings",
              head: ["Observation", "Finding"],
              rows: [
                { label: "Entry", finding: "No help desk or fixed guide. People stood idle, scanned the space or phoned someone." },
                { label: "Wayfinding", finding: "Maps showed blocks A, B and C, not which service sat where. Signage mostly in the local language." },
                { label: "Documents", finding: "Prepared visitors were still sent back. One reported 10 to 15 visits for a single task." },
                { label: "Time", finding: "Everyone rushed to finish before lunch. Office hours clashed with working hours." },
                { label: "Support", finding: "Agents, guards and word of mouth filled the gap, even for people comfortable online." },
              ],
            },
            {
              kind: "statements",
              items: [
                { quote: "Will my work get done today?", label: "Anxiety" },
                { quote: "I don't know who to ask anymore.", label: "Helplessness" },
                { quote: "They told me to come again.", label: "Frustration" },
                { quote: "Am I at the right counter?", label: "Uncertainty" },
              ],
            },
          ],
        },
        {
          id: "findings",
          tab: "Findings",
          code: "FDI-001",
          title: "Findings & Impression",
          stamp: "Reviewed",
          blocks: [
            {
              kind: "findings",
              head: ["Evidence", "Result"],
              rows: [
                { label: "Repeat visits", finding: "70%+ of users had made repeat visits" },
                { label: "Entry guidance", finding: "4 of 5 offices had no structured entry guidance" },
                { label: "Dependency", finding: "50% relied on guards or agents" },
                { label: "Time pressure", finding: "90% showed lunch hour rush behaviour" },
              ],
            },
            {
              kind: "box",
              title: "Key insights",
              numbered: true,
              items: [
                "Confusion is systemic, not user generated.",
                "Repeat visits have become normal.",
                "The first minutes at the entrance define the whole experience.",
                "Digital services exist but are unusable for many.",
                "Informal systems fill the gaps left by formal ones.",
              ],
            },
            {
              kind: "box",
              title: "Problem statement",
              body: "Citizens visiting government offices experience repeated visits, unclear navigation and emotional stress due to a lack of entry level guidance, task based information and service transparency.",
            },
            { kind: "hand", text: "They came prepared. The system assumed they already knew the way.", by: "Investigator's comment" },
            {
              kind: "columns",
              title: "Recommended action",
              items: [
                { title: "Before the visit", points: ["Document checklist", "Eligibility and processing time"] },
                { title: "During the visit", points: ["Task based navigation", "Desk and nearby facilities"] },
                { title: "After the visit", points: ["Status and next steps", "Reason if refused"] },
              ],
            },
          ],
        },
      ],
    },

    /* ============================================================ PART II */
    {
      id: "ui",
      numeral: "II",
      module: "User Interface Design",
      title: "Saarthi",
      note: "The research direction, designed. Saarthi: your guide through public services.",
      docs: [
        {
          id: "witness",
          tab: "Witness Account",
          code: "WIT-002",
          title: "Witness Account",
          subtitle: "A day in Riya's life",
          blocks: [
            {
              kind: "exhibit",
              wide: true,
              label: "Scenario",
              image: img("ui-riya-day", "Storyboard: Riya needs a sonography, searches online, calls several centres, visits in person and has to reschedule", 1400, 497),
              caption: "Riya takes half a day off for a sonography. Five steps later, she has to reschedule and come back another day.",
            },
            {
              kind: "findings",
              head: ["Problem", "What it causes"],
              rows: [
                { label: "Unclear process", finding: "Users do not know what to do next or which steps to follow." },
                { label: "Scattered information", finding: "Centres, documents, costs and availability are hard to find." },
                { label: "Wasted time", finding: "Multiple calls, visits and rescheduling lead to frustration and delays." },
              ],
            },
          ],
        },
        {
          id: "survey",
          tab: "Survey",
          code: "SVR-002",
          title: "Survey Report",
          subtitle: "Understanding public service challenges",
          blocks: [
            {
              kind: "fields",
              items: [
                { label: "Respondents", value: "25, aged 18 to 50+" },
                { label: "Interviews", value: "4 to 5 users across age groups" },
                { label: "Observations", value: "5+ centres, real user interactions" },
                { label: "Places", value: "Banks, hospitals, public service centres, government offices" },
              ],
            },
            {
              kind: "bars",
              title: "What respondents told us",
              total: 25,
              items: [
                { label: "Uncertain waiting time", count: 22 },
                { label: "No proper document checklist", count: 19 },
                { label: "Visited more than once for the same work", count: 18 },
                { label: "Had to ask multiple people for directions", count: 17 },
                { label: "Get information by asking people on site", count: 16 },
                { label: "No clear help or guidance on entering", count: 15 },
              ],
            },
            {
              kind: "box",
              title: "Key insights",
              numbered: true,
              items: [
                "Users do not know where to start: there is no clear entry point.",
                "Document requirements are unclear, which leads to repeated visits.",
                "Navigation depends on asking others and word of mouth.",
                "Staff availability is uncertain, which causes delays and frustration.",
              ],
            },
          ],
        },
        {
          id: "sketches",
          tab: "Sketches",
          code: "WRK-002",
          title: "Working Sketches",
          blocks: [
            {
              kind: "exhibit",
              wide: true,
              image: img("ui-sketches", "Pencil sketches of three Saarthi screens: scan or enter, home with quick actions, and step by step process", 1560, 840),
              caption: "Scan or enter, choose the task, then one step at a time.",
            },
            {
              kind: "steps",
              title: "Design direction",
              items: [
                { title: "Step by step guidance", body: "Guide users at every stage instead of leaving them to figure things out." },
                { title: "Pre visit clarity", body: "Show documents, cost and requirements before arrival." },
                { title: "Real time assistance", body: "Navigation, queue updates and staff availability." },
                { title: "Task based experience", body: "Focus on what the user wants to do, not on departments." },
              ],
            },
          ],
        },
        {
          id: "exhibits",
          tab: "Exhibits",
          code: "EXH-002",
          title: "Exhibits",
          subtitle: "Starting the journey",
          blocks: [
            {
              kind: "exhibit",
              wide: true,
              label: "Exhibit 1 · Scan, home, process",
              image: img("ui-journey", "Three Saarthi screens: scanning the centre QR, the home screen and the sonography process steps", 1200, 745),
              caption: "Scan the centre QR or pick a task. Saarthi identifies the context and shows what to do next.",
            },
            {
              kind: "pair",
              items: [
                { ...img("ui-hero", "Saarthi home: Hi Riya, quick actions and ongoing tasks", 620, 1190), caption: "Exhibit 2 · Quick actions and ongoing tasks" },
                { ...img("ui-task-complete", "Task completed screen with saved records", 420, 828), caption: "Exhibit 3 · Task completed, records saved" },
              ],
            },
          ],
        },
        {
          id: "closing",
          tab: "Closing Report",
          code: "CLS-001",
          title: "Closing Report",
          stamp: "Case Closed",
          blocks: [
            {
              kind: "findings",
              head: ["Outcome", "How"],
              rows: [
                { label: "Saves time", finding: "Clear steps, real time updates and guidance at every step." },
                { label: "Builds confidence", finding: "Users know what to do, where to go and what to expect." },
                { label: "Fewer repeat visits", finding: "Pre visit clarity and document readiness reduce unnecessary trips." },
                { label: "More dignity", finding: "Less dependency on others; users navigate services on their own." },
              ],
            },
            {
              kind: "box",
              title: "Investigator's reflection",
              body: "I began by assuming confusion came from people being unprepared. The field proved otherwise: even citizens with every document could not finish in one visit. Designing Saarthi meant designing for certainty, not speed.",
            },
          ],
        },
      ],
    },
  ],
  archive: [
    { label: "Research case study on Behance", url: "https://www.behance.net/gallery/245306687/Saarthi-UX-Research-Case-Study" },
    { label: "UI case study on Behance", url: "https://www.behance.net/gallery/250468463/SAARTHI-A-Guided-Public-Service-Experience" },
  ],
};
