export type CaseFile = {
  outcome:string;
  slug: string;
  no: string;
  title: string;
  kicker: string;
  status: "Case Closed" | "Active" | "Cold" | "Investigation in Progress";
  /** Short investigative description shown on the case file card. */
  brief?: string;
  /** Retired from the public collection; the route keeps working. */
  archived?: boolean;
  year: string;

  client: string;
  role: string;
  collaborators?: string;

  tags: string[];
  summary: string;

  problem: string;
  insight: string;
  design: string;

  website?: string;
  pdfResearch?: string;
  pdfUI?: string;
  behance?: string | {
  label: string;
  url: string;
}[];
  outcomeImage?: string;
  metrics?: {
    label: string;
    value: string;
  }[];
};

export const allCases: CaseFile[] = [
{
  slug: "saarthi",
  brief: "Why do prepared citizens still leave government offices without finishing their task? Eight field visits and seventeen interviews traced the confusion back to the system, then shaped a guide for before, during and after the visit.",
  no: "001",
  title: "Untangling Government Office Chaos",
  kicker: "Public Service UX Research",
  status: "Case Closed",
  year: "2026",

  client: "Academic Design Project",
  role: "UX Researcher & Product Designer",

  behance: [
  {
    label: "UX Research Case Study",
    url: "https://www.behance.net/gallery/245306687/Saarthi-UX-Research-Case-Study",
  },
  {
    label: "UI Design Case Study",
    url: "https://www.behance.net/gallery/250468463/SAARTHI-A-Guided-Public-Service-Experience",
  },
],

  tags: [
    "UX Research",
    "Service Design",
    "Mobile UX",
    "Accessibility",
    "Government Services",
  ],

  summary: "Citizens visiting government offices often experience repeated visits, confusing navigation, missing documents, and emotional stress. Saarthi is a hybrid digital guidance system designed to simplify the government office experience before, during, and after a visit.",

  metrics: [
    { label: "Field Visits", value: "8" },
    { label: "User Interviews", value: "17" },
    { label: "Government Offices", value: "5" },
    { label: "Major Insights", value: "8" },
  ],

  problem: "Citizens often arrive prepared with documents and urgency, yet still feel lost because they don't know where to go, whom to approach, or what to expect next.",

  insight: "The real barrier wasn't simply missing information. It was uncertainty created by fragmented systems, invisible processes, and dependence on informal guidance.",

  design: "Saarthi guides citizens before, during, and after a visit through document checklists, service navigation, and clear next steps.",

  outcome: "Saarthi transforms fragmented government services into a guided public-service journey. Instead of expecting citizens to understand complex systems, the experience reduces uncertainty, increases confidence and creates a more transparent journey before, during and after every visit.",
 
},
   {
     slug: "paytm-chatbot",
     brief: "When a payment fails, people need more than a transaction ID. An investigation into refund anxiety, and a chatbot that adapts to intent and reassures through clear next steps.",
     no: "002",
     title: "Designing Reassurance in Digital Payments",
     kicker: "Conversational UX · AI Chatbot",
     status: "Case Closed",
     year: "2026",

     client: "Academic Design Project",
     role: "UX Researcher & Interaction Designer",

     behance: "https://www.behance.net/gallery/243233585/Designing-Reassurance-in-Digital-Payments",

     tags: [
       "Conversational UX",
       "AI Chatbot",
       "Interaction Design",
       "Design Thinking",
       "Fintech",
       "User Research",
     ],

     summary: "A context-aware chatbot concept designed to reduce anxiety during payment failures and refunds by replacing repetitive conversations with clearer, more reassuring support.",

     metrics: [
  { value: "4", label: "Payment Scenarios" },
  { value: "4", label: "Prototype Flows" },
  { value: "5", label: "Design Principles" },
],

     problem: "When payments fail or refunds become difficult to track, users face uncertainty about their money. Repetitive chatbot questions and unclear transaction updates make an already stressful situation worse.",

     insight: "Payment support is not just about resolving a transaction issue. Users also need reassurance that their money is accounted for and that they understand what happens next.",

     design: "A context-aware chatbot concept that adapts to user intent, guides refund discovery, provides clearer payment-failure support, and reduces repetitive questioning.",

     outcome: "The redesigned chatbot concept replaces repetitive support conversations with context-aware guidance. By making refund information clearer and helping users understand their next steps, it aims to create a more reassuring digital payment experience.",
    
   },

  {
    slug: "birds-of-gujarat",
    brief: "How can facts about Gujarat's birds become a journey instead of a list? A scroll driven storytelling website built around visual hierarchy, motion and exploration.",
    no: "003" ,
    title: "Designing Nature Through Interactive Storytelling",
    kicker: "Information Design · Interactive Website",
    status: "Case Closed",
    year: "2026",

    client: "Academic Information Design Project",
    role: "Information Designer & UX Designer",

    website: "https://birds-of-gujarat.framer.website/",

    tags: [
      "Information Design",
      "Interaction Design",
      "Visual Storytelling",
      "Information Architecture",
      "Framer",
      "Responsive Web Design",
    ],

    summary: "An interactive storytelling website that transforms information about Gujarat's bird diversity into an engaging digital learning experience through visual hierarchy, motion and scroll-based interactions.",

    metrics: [
  { value: "50+", label: "Bird Species" },
  { value: "1", label: "Interactive Website" },
  { value: "6", label: "Design Weeks" },
],

    problem: "Educational websites can overwhelm users when large amounts of information are presented without a clear narrative or an engaging way to explore it.",

    insight: "People can engage more meaningfully with educational content when information is structured as a journey rather than presented as a static collection of facts.",

    design: "A responsive, scroll-driven website that combines information architecture, visual storytelling and motion to progressively reveal information about Gujarat's birds.",

    outcome: "The interactive storytelling approach makes the information about Gujarat's bird diversity more accessible and engaging, leading to a more meaningful learning experience.",
  },

  {
    slug: "human-factors-dining",
    archived: true,
    no: "004",
    title: "Reimagining Café Experiences Through Human Factors",
    kicker: "Human Factors · Interaction Design",
    status: "Case Closed",
    year: "2026",

    client: "Academic Group Investigation",
    role: "UX Researcher & Interaction Designer",

    collaborators: "Conducted as a group investigation with a multidisciplinary design team.",

    behance: "https://www.behance.net/gallery/256717319/In-Table-Rethinking-the-Social-Dining-Experience",

    tags: [
      "Human Factors",
      "Interaction Design",
      "User Research",
      "Ergonomics",
      "Collaborative Design",
      "Experience Design",
    ],

    summary: "A group investigation into how human factors, ergonomics and interaction design can improve café dining and support more natural, collaborative experiences at the table.",

    metrics: [
  { value: "4", label: "Research Methods" },
  { value: "1", label: "Prototype Concept" },
  { value: "6", label: "Design Weeks" },
],

    problem: "Dining interactions can become fragmented when ordering, navigating menus and coordinating decisions interrupt conversations and distract people from the shared experience.",

    insight: "Technology should support the social experience of dining rather than introduce more interruptions or replace meaningful interaction between people.",

    design: "An interactive dining concept exploring how improved table interactions, ordering flows and physical touchpoints can make shared dining more intuitive and collaborative.",

    outcome: "The interactive dining concept enhances the social aspect of dining by reducing interruptions and promoting more natural conversations between diners.",
  },

  {
    slug: "flicky",
    archived: true,
    no: "005" ,
    title: "Reimagining Wearable Interaction Through Smart Nails",
    kicker: "Future Interaction Design · Wearable Computing",
    status: "Case Closed",
    year: "2025",

    client: "Academic Group Investigation",
    role: "UX Researcher & Interaction Designer",

    collaborators: "Conducted as a group investigation with a multidisciplinary design team.",

    pdfResearch: "/case-studies/flicky.pdf",

    tags: [
      "Interaction Design",
      "Wearable Computing",
      "Future Interfaces",
      "Human Computer Interaction",
      "Speculative Design",
      "Prototyping",
    ],

    summary: "Flicky explores smart nails as a future interaction surface, investigating how subtle gestures could let people interact with digital devices without relying on conventional screens.",
    metrics: [
  { value: "6+", label: "Interaction Flows" },
  { value: "1", label: "Physical Prototype" },
  { value: "6", label: "Design Weeks" },
],

    problem: "Many wearable interfaces depend on small screens and repeated touch interactions, while managing multiple devices can add friction to everyday digital tasks.",

    insight: "Everyday objects and natural hand movements offer opportunities to explore interactions that feel more immediate and less dependent on dedicated screens.",

    design: "A speculative wearable concept that explores smart nails, gesture mapping and alternative interaction scenarios for controlling digital devices through subtle hand movements.",

    outcome: "The speculative wearable concept demonstrates how smart nails could provide a more intuitive and less intrusive way to interact with digital devices, enhancing the user experience through natural hand movements.",
  },
  {
    slug: "tradewise",
    no: "004",
    title: "TradeWise",
    kicker: "Behavioural Design · Fintech",
    status: "Case Closed",
    year: "2026",
    client: "Academic HCI Project",
    role: "Interaction & Product Designer",
    brief: "Emotions move markets, and they move traders too. An affect aware trading dashboard where AI offers insights and prompts, while the trader stays responsible for every decision.",
    tags: ["Behavioural Design", "Affective Computing", "AI Insights", "Dashboard UX", "Fintech"],
    summary: "TradeWise explores the behavioural challenges retail traders face and the relationship between emotional states and trading decisions, using the Circumplex Model of Affect, camera based affect estimation and AI assisted behavioural insights.",
    problem: "Retail traders make decisions under emotional pressure, and those emotional states shape what they choose to do.",
    insight: "Emotional state and trading behaviour are connected. Making that connection visible can prompt reflection before a decision is made.",
    design: "A dashboard experience that estimates affect through the camera and surfaces AI assisted behavioural insights and prompts. The AI never executes trades or makes financial decisions; the trader remains responsible.",
    outcome: "A simulated trading companion that compares each order with the trader's own plan, shows the market and the trader on the same Circumplex axes, and keeps every decision with the human. AI provides input; the human makes the decision.",
  },
  {
    slug: "two-wheeler-dashboard",
    no: "005",
    title: "Glance. Understand. Ride.",
    kicker: "Automotive HMI · Hero Destini 125",
    status: "Case Closed",
    year: "2026",
    client: "Academic Project, DAU",
    role: "UX / HMI Designer",
    brief: "A dashboard read in half a second, under Indian sun, in Indian traffic: the Hero Destini 125 display redesigned inside its existing housing, glass and buttons.",
    tags: ["Automotive HMI", "Interaction Design", "Glanceability", "User Research"],
    summary: "A one-glance instrument for the Hero Destini 125: speed first, fuel second, everything else only when it matters, legible in full sun.",
    problem: "Riders can't always tell what their scooter is doing. In sunlight the display washes out, and an indicator that may or may not be blinking makes them look twice.",
    insight: "Speed and fuel dominate every glance: 88.7% and 85.6% of 194 riders check them. The display has to win in sunlight first, and hands stay on the bar.",
    design: "Contour: every graphic is an offset of the original glass outline, with one layout across five states and every interaction on the existing M and S switches.",
    outcome: "5 dashboard states in one consistent layout, 2 handlebar switches for every interaction and 0 new hardware, delivered as an interactive Figma Make prototype.",
  },
  {
    slug: "threads-vs-bluesky",
    archived: true,
    no: "FI-D",
    title: "Threads vs Bluesky",
    kicker: "Field Investigation · Comparative UX",
    status: "Case Closed",
    year: "2025",
    client: "Academic Project, DAU",
    role: "UX Researcher",
    brief: "Two microblogging platforms launched in 2023, examined side by side through Fogg's model, the Hook model, the Laws of UX and Nielsen's heuristics.",
    tags: ["Comparative UX", "Behavioural Design", "Laws of UX", "Usability Heuristics"],
    summary: "A user experience analysis of Threads and Bluesky across 32 principles from four frameworks, closed with an analysis of customer feedback.",
    problem: "Two platforms set out to replace X (Twitter). Which one makes the experience easier to start, learn and return to?",
    insight: "Threads borrows Instagram's familiar patterns and login; Bluesky trades familiarity for openness and user control.",
    design: "Each principle compared with annotated screenshots from both apps and a verdict on whether the law is applied.",
    outcome: "Threads applied 31 of 32 principles and Bluesky 14 of 32. Overall ratings: Threads 4.5, Bluesky 3.5.",
  },
];

/** The public collection: five case files, in order. */
export const cases: CaseFile[] = allCases
  .filter((c) => !c.archived)
  .sort((a, b) => a.no.localeCompare(b.no));

export const getCase = (slug: string) => allCases.find((c) => c.slug === slug);
