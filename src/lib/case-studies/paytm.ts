import type { CaseStudy, Img } from "./types";

/**
 * CASE 002 · Designing Reassurance in Digital Payments
 * Source: "Paytm_Chatbot.pdf" case study (M.Des IUxD, guided by Prof. Dhaval Joshi).
 * Part I  — Discover + Define: the refund anxiety problem, HMW, scope and rules.
 * Part II — Design + Deliver: scenarios, key screens and design decisions, takeaway.
 */

const D = "/case-files/paytm/";
const img = (name: string, alt: string, w: number, h: number): Img => ({ src: `${D}${name}.webp`, alt, w, h });

export const paytm: CaseStudy = {
  slug: "paytm-chatbot",
  opened: "2026",
  record: {
    subject: "Users left unsure whether their money came back",
    photo: { ...img("robot", "The support chatbot concept, from the case study cover", 560, 580), caption: "Exhibit A · The chatbot concept" },
    fields: [
      { label: "Investigator", value: "Gauri Joshi" },
      { label: "Role", value: "UX Researcher, Interaction Designer" },
      { label: "Course", value: "M.Des IUxD" },
      { label: "Guided by", value: "Prof. Dhaval Joshi" },
    ],
    summary:
      "A refund is credited, but nobody tells the user. When they ask the chatbot, it fails to recognise the completed refund and makes them repeat the process and provide proof again. This investigation narrowed in on those high anxiety payment moments and designed a context-aware chatbot that reassures through clear next steps.",
    history: [
      { module: "Discover · Define", title: "Refund anxiety", detail: "Silent refunds and repetitive chatbot flows" },
      { module: "Design · Deliver", title: "An adaptive support chatbot", detail: "Context-aware prototype, four scenarios" },
    ],
  },
  parts: [
    /* ============================================================ PART I */
    {
      id: "problem",
      numeral: "I",
      module: "Discover · Define",
      title: "Refund Anxiety",
      note: "Observed user behaviour during refund and payment issues, then narrowed the problem to refund confirmation and repetition.",
      docs: [
        {
          id: "incident",
          tab: "Incident Report",
          code: "INC-002",
          title: "Incident Report",
          subtitle: "The refund arrived. Nobody said so.",
          blocks: [
            {
              kind: "fields",
              items: [
                { label: "Domain", value: "Digital payments, Paytm support" },
                { label: "Method", value: "Observed user behaviour during refund and payment issues" },
                { label: "Moment", value: "Refunds and failed payments" },
                { label: "Focus", value: "Refund confirmation and repetition" },
              ],
            },
            {
              kind: "findings",
              head: ["Observation", "Finding"],
              rows: [
                { label: "Silent refunds", finding: "Anxiety caused by no confirmation after money is credited." },
                { label: "Restarted flows", finding: "Frustration when the chatbot restarts the flow." },
                { label: "Proof requests", finding: "Repetition and requests for proof break trust." },
              ],
            },
            {
              kind: "box",
              title: "Problem statement",
              body: "Users feel anxious and frustrated because even after a refund is successfully credited, they are not notified. When they contact the chatbot for confirmation, it fails to recognise the completed refund and forces them to repeat the process and provide proof again.",
            },
          ],
        },
        {
          id: "brief",
          tab: "Brief & Rules",
          code: "BRF-002",
          title: "Investigation Brief",
          subtitle: "What the solution was allowed to do",
          stamp: "Approved",
          blocks: [
            {
              kind: "box",
              title: "How might we",
              body: "How might we use an adaptive chatbot system to reduce user anxiety and repetition when confirming refund status, using context-aware technology?",
            },
            {
              kind: "box",
              title: "Scope of the project",
              body: "Instead of redesigning the entire customer support system, this project focuses on high anxiety payment moments where users seek reassurance and clarity.",
            },
            {
              kind: "box",
              title: "Design rules applied",
              numbered: true,
              items: [
                "User intent before assumption",
                "Guide, don't take control",
                "Reassurance through presence",
                "Permission before system intervention",
                "System confidence determines response",
              ],
            },
            {
              kind: "columns",
              title: "Design principles",
              items: [
                { title: "Simplicity", points: ["Clear steps instead of conversation"] },
                { title: "Emotional reassurance", points: ["Acknowledging stress around money"] },
                { title: "Time saving", points: ["Reducing manual checking and repetition"] },
              ],
            },
          ],
        },
      ],
    },

    /* ============================================================ PART II */
    {
      id: "solution",
      numeral: "II",
      module: "Design · Deliver",
      title: "An Adaptive Support Chatbot",
      note: "Form swap: the chatbot adapts its behaviour to the user's context and to how confident the system is.",
      docs: [
        {
          id: "scenarios",
          tab: "Scenarios",
          code: "SCN-002",
          title: "Scenario Log",
          subtitle: "Where money is involved and feedback is unclear",
          blocks: [
            {
              kind: "findings",
              head: ["Scenario", "Purpose"],
              rows: [
                { label: "Where is my refund?", finding: "Help users locate a refund through guided navigation and system confirmation." },
                { label: "I got a refund but I can't see it", finding: "Address anxiety caused by visibility issues and delayed bank processing." },
                { label: "My payment failed / got debited", finding: "Reassure users when money is temporarily debited and reversals are in progress." },
                { label: "Something else", finding: "Let users describe issues outside predefined flows without forcing assumptions." },
              ],
            },
            {
              kind: "box",
              title: "Why these scenarios",
              body: "They are the most common points where money is involved, system feedback is unclear and user trust breaks due to repetition. Focusing on these moments lets the chatbot reduce anxiety with minimal intervention.",
            },
            {
              kind: "box",
              title: "The prototype validates",
              items: ["Refund confirmation", "Payment failure handling", "Context-aware tracking", "Reminder-based reassurance"],
            },
          ],
        },
        {
          id: "screens",
          tab: "Key Screens",
          code: "EXH-002",
          title: "Key Screens & Decisions",
          subtitle: "Each screen answers one design rule",
          blocks: [
            {
              kind: "screens",
              items: [
                { ...img("screen-intent", "Chatbot asks what the user wants to check, with four options", 384, 832), title: "User intent before system assumption", points: ["The chatbot first asks what the user wants to do", "Prevents misdiagnosis and early frustration"] },
                { ...img("screen-guide", "Chatbot gives step by step guidance to find a refund", 277, 604), title: "Guide, don't take control", points: ["Step by step guidance", "User navigates independently", "Preserves agency during financial actions"] },
                { ...img("screen-presence", "Chatbot stays docked in the corner of Balance & History", 234, 518), title: "Reassurance through presence", points: ["Support is always visible but non-intrusive", "Reduces anxiety without interrupting the task"] },
              ],
            },
            {
              kind: "screens",
              items: [
                { ...img("screen-permission", "Chatbot asks permission before highlighting a transaction", 275, 595), title: "Permission before system intervention", points: ["Explicit consent before highlighting transactions", "Builds trust and transparency"] },
                { ...img("screen-not-found", "Chatbot explains the refund is still processing and offers to track or remind", 315, 684), title: "Refund not found and next steps", points: ["System acknowledges uncertainty", "Offers clear, user-driven options: track or remind"] },
              ],
            },
          ],
        },
        {
          id: "closing",
          tab: "Closing Report",
          code: "CLS-002",
          title: "Closing Report",
          stamp: "Case Closed",
          blocks: [
            {
              kind: "findings",
              head: ["Phase", "Delivered"],
              rows: [
                { label: "Discover", finding: "Identified anxiety caused by silent refunds and repetitive chatbot flows." },
                { label: "Define", finding: "Narrowed the problem to refund confirmation and repetition." },
                { label: "Design", finding: "Explored guided, context-aware chatbot interactions." },
                { label: "Deliver", finding: "Built a prototype that reduces refund anxiety through clarity and system awareness." },
              ],
            },
            { kind: "hand", by: "Key takeaway", text: "Designing support is about reducing uncertainty, not increasing conversation." },
          ],
        },
      ],
    },
  ],
  archive: [{ label: "Full case study on Behance", url: "https://www.behance.net/gallery/243233585/Designing-Reassurance-in-Digital-Payments" }],
};
