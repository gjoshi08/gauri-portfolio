import { Link, useNavigate } from "@tanstack/react-router";
import { motion, AnimatePresence, useReducedMotion } from "framer-motion";
import { useEffect, useRef, useState } from "react";
import { ArrowRight, ArrowUpRight, FileText, Linkedin, Mail } from "lucide-react";

const easeApple = [0.22, 1, 0.36, 1] as const;

const CONTACT = {
  email: "gaurij2302@gmail.com",
  linkedin: "https://linkedin.com/in/gaurijoshi23",
  behance: "https://behance.net/gaurijoshi7",
  resume: "/resume.pdf",
};

function Eyebrow({ no, children, light }: { no: string; children: React.ReactNode; light?: boolean }) {
  return (
    <p className={`type-typewriter text-[10px] uppercase tracking-[0.35em] ${light ? "text-gold" : "text-wax"}`}>
      Section {no} - {children}
    </p>
  );
}

/* ================================================================== */
/*  SECTION 03 — THE INVESTIGATOR                                       */
/* ================================================================== */

const DISCIPLINES = [
  {
    no: "01",
    title: "Research & Discovery",
    items: ["Research design", "Interviewing", "Journey mapping"],
  },
  {
    no: "02",
    title: "Interaction & Experience Design",
    items: ["Information architecture", "Interaction design", "Prototyping"],
  },
  {
    no: "03",
    title: "Visual & Interface Design",
    items: ["Design systems", "Figma · Framer", "Photoshop · Illustrator"],
  },
];

const RECORD = [
  ["Training", "M.Des in Intelligent User Experience Design, DAU Gandhinagar"],
  ["Field assignment", "UX Designer at Altum Infotech, designing for healthcare and AI storytelling"],
  ["Origin", "Vadodara, Gujarat, India"],
  ["Status", "Open to opportunities"],
];

export function InvestigatorSection() {
  return (
    <section id="investigator" aria-labelledby="investigator-title" className="ls-section ls-section--first mx-auto max-w-7xl px-6">
      <Eyebrow no="01">The Investigator</Eyebrow>

      <div className="mt-10 grid gap-12 md:grid-cols-[0.8fr_1.2fr] md:gap-16">
        {/* Exhibit photograph */}
        <motion.figure
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.8, ease: easeApple }}
          className="ls-exhibit relative mx-auto w-full max-w-sm self-start md:mx-0"
        >
          <span className="ls-clip" aria-hidden />
          <div className="ls-exhibit__print">
            <img
              src="/gauri-portrait.jpg"
              alt="Portrait of Gauri Joshi"
              width={600}
              height={750}
              loading="lazy"
              className="block aspect-[4/5] w-full object-cover"
            />
          </div>
          <figcaption className="type-typewriter mt-4 flex justify-between text-[10px] uppercase tracking-[0.3em] text-ink-soft">
            <span>Exhibit 01 · Subject</span>
            <span>D.I.B./001</span>
          </figcaption>
          <span className="ls-stamp" aria-hidden>Cleared</span>
        </motion.figure>

        {/* Dossier */}
        <div className="min-w-0">
          <p className="type-typewriter text-[10px] uppercase tracking-[0.35em] text-ink-soft">Personnel file</p>
          <h2 id="investigator-title" className="type-serif mt-3 text-5xl leading-[0.95] tracking-tight md:text-7xl">
            Gauri <span className="italic">Joshi</span>
          </h2>
          <p className="type-typewriter mt-4 text-xs uppercase tracking-[0.3em] text-wax">
            Interaction &amp; Product Designer
          </p>
          <p className="type-serif mt-7 max-w-xl text-xl leading-snug text-ink md:text-2xl">
            Every successful product begins by understanding people rather than assumptions.
            <span className="mt-3 block italic text-ink-soft">
              “I approach each project like an investigation, where evidence guides every design decision.”
            </span>
          </p>

          <dl className="ls-record mt-9">
            {RECORD.map(([k, v]) => (
              <div key={k} className="ls-record__row">
                <dt className="type-typewriter">{k}</dt>
                <dd>
                  {k === "Status" && <span className="ls-live" aria-hidden />}
                  {v}
                </dd>
              </div>
            ))}
          </dl>

          <Link
            to="/about"
            className="type-typewriter mt-8 inline-flex items-center gap-2 border-b border-wax pb-1 text-[11px] uppercase tracking-[0.3em] text-wax transition-colors hover:text-ink"
          >
            Open full personnel file <ArrowUpRight className="h-3.5 w-3.5" />
          </Link>
        </div>
      </div>

      {/* Areas of investigation */}
      <div className="mt-16 grid border-t border-ink/20 md:grid-cols-3">
        {DISCIPLINES.map((d, i) => (
          <motion.div
            key={d.no}
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.4 }}
            transition={{ duration: 0.6, delay: i * 0.08, ease: easeApple }}
            className={`py-7 md:px-7 ${i > 0 ? "border-t border-ink/15 md:border-l md:border-t-0" : "md:pl-0"}`}
          >
            <p className="type-typewriter text-[10px] uppercase tracking-[0.35em] text-wax">Line of inquiry {d.no}</p>
            <h3 className="type-serif mt-3 text-2xl leading-tight">{d.title}</h3>
            <ul className="mt-4 space-y-1.5 text-sm text-ink-soft">
              {d.items.map((it) => (
                <li key={it} className="flex items-center gap-2">
                  <span className="h-px w-3 bg-wax/60" aria-hidden />
                  {it}
                </li>
              ))}
            </ul>
          </motion.div>
        ))}
      </div>
    </section>
  );
}

/* ================================================================== */
/*  SECTION 04 — FIELD INVESTIGATIONS (crime-scene map)                 */
/* ================================================================== */

type FieldSpot = { x: number; y: number; w: number; r: number };
type FieldItem = {
  id: string;
  letter: string;
  marker: string;
  project: string;
  title: string;
  category: string;
  description: string;
  poster: string;
  pw: number;
  ph: number;
  stamp: string;
  video?: string;
  /** separate still for the viewer when the video is portrait */
  videoPoster?: string;
  portrait?: boolean;
  /** "try it yourself": QR image and the link it encodes */
  qr?: { src: string; href: string; label: string };
  href?: string;
  /** opens a full case file instead of the viewer */
  caseSlug?: string;
  tone?: "red";
  /** photo position (x = centre %, y = top %, w = width %) and marker position (%) */
  d: { photo: FieldSpot; mark: [number, number] };
  m: { photo: FieldSpot; mark: [number, number] };
};

/**
 * Supplementary explorations only; none of these are on the evidence wall.
 * To add the two-wheeler dashboard exploration: export a screenshot to
 * /public/images/field/two-wheeler-dashboard.webp and add an entry here.
 */
const FIELD: FieldItem[] = [
  {
    id: "vim",
    letter: "A",
    marker: "AR lens",
    project: "Vim Snapchat AR Lens",
    title: "Reality, Reimagined",
    category: "Augmented reality",
    description: "A Diwali Snapchat AR lens for Vim: tap the bottle to splash gel at Greezy, clean the kitchen, then flip the camera and see your shine.",
    poster: "/images/field/vim-lens.webp",
    pw: 478,
    ph: 478,
    stamp: "REC 00:43",
    video: "/videos/vim-lens.mp4",
    videoPoster: "/images/field/vim-lens-poster.webp",
    portrait: true,
    qr: { src: "/images/field/vim-lens-qr.png", href: "https://q.me-qr.com/10vy2csq", label: "Snapchat lens" },
    d: { photo: { x: 15, y: 5, w: 17, r: -7 }, mark: [35, 31] },
    m: { photo: { x: 26, y: 1, w: 44, r: -5 }, mark: [27, 40] },
  },
  {
    id: "chocolate",
    letter: "B",
    marker: "Immersive",
    project: "Chocolate World",
    title: "Worlds Beyond the Screen",
    category: "Immersive exploration",
    description: "An exploration of immersive experiences, spatial storytelling, and presence.",
    poster: "/images/archive/chocolate-world.webp",
    pw: 848,
    ph: 478,
    stamp: "REC 02:10",
    video: "/videos/immersive-exploration.mp4",
    d: { photo: { x: 81, y: 9, w: 25, r: 5 }, mark: [60, 25] },
    m: { photo: { x: 73, y: 8, w: 50, r: 4 }, mark: [70, 36] },
  },
  {
    id: "robot",
    letter: "C",
    marker: "Light",
    project: "Light & Robotics",
    title: "When Light Becomes Interaction",
    category: "Light & robotics",
    description: "An experimental project exploring movement, light, and responsive behaviour.",
    poster: "/images/archive/light-robotics.webp",
    pw: 1100,
    ph: 619,
    stamp: "REC 00:18",
    video: "/videos/light-flowing-robot.mp4",
    tone: "red",
    d: { photo: { x: 21, y: 59, w: 25, r: -4 }, mark: [43, 61] },
    m: { photo: { x: 29, y: 70, w: 52, r: -4 }, mark: [30, 62] },
  },
  {
    id: "ux-analysis",
    letter: "D",
    marker: "UX study",
    project: "Threads vs Bluesky",
    title: "User Experience Analysis",
    category: "Comparative UX study",
    description:
      "Social media and communication platforms reviewed through Fogg's model, the Hook model, Laws of UX and Nielsen's heuristics.",
    poster: "/images/archive/ux-analysis.webp",
    pw: 582,
    ph: 455,
    stamp: "FILE FI-D",
    caseSlug: "threads-vs-bluesky",
    d: { photo: { x: 80, y: 57, w: 20, r: 4 }, mark: [64, 64] },
    m: { photo: { x: 74, y: 76, w: 44, r: 4 }, mark: [71, 66] },
  },
];

/** Red route between the investigation points (junctions in %, desktop / mobile). */
const ROUTE = {
  d: { j1: [47, 37], j2: [53, 52] },
  m: { j1: [50, 47], j2: [50, 56] },
};

function FieldBoard({ layout, hot, onHot, onOpen }: {
  layout: "d" | "m";
  hot: string | null;
  onHot: (id: string | null) => void;
  onOpen: (item: FieldItem) => void;
}) {
  const r = ROUTE[layout];
  const mk = (id: string) => FIELD.find((f) => f.id === id)![layout].mark;
  const seg = (a: number[], b: number[]) => `M ${a[0]} ${a[1]} L ${b[0]} ${b[1]}`;
  const routes: { id: string; d: string }[] = [
    { id: "vim", d: seg(mk("vim"), r.j1) },
    { id: "chocolate", d: seg(r.j1, mk("chocolate")) },
    { id: "robot", d: `${seg(r.j1, r.j2)} ${seg(r.j2, mk("robot"))}` },
    { id: "ux-analysis", d: `${seg(r.j1, r.j2)} ${seg(r.j2, mk("ux-analysis"))}` },
  ];
  return (
    <div className={`fi-board fi-board--${layout}`}>
      <div className="fi-map" aria-hidden />

      <svg className="fi-lines" viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden>
        {/* strings: photograph → its investigation point */}
        {FIELD.map((f) => {
          const s = f[layout].photo;
          return (
            <line
              key={`s-${f.id}`}
              x1={s.x}
              y1={s.y + 2}
              x2={f[layout].mark[0]}
              y2={f[layout].mark[1]}
              className={`fi-string ${hot === f.id ? "is-hot" : ""}`}
            />
          );
        })}
        {/* route */}
        {routes.map((rt) => (
          <path key={`r-${rt.id}`} d={rt.d} className={`fi-route ${hot === rt.id ? "is-hot" : ""}`} />
        ))}
      </svg>

      {[r.j1, r.j2].map((j, i) => (
        <span key={i} className="fi-junction" style={{ left: `${j[0]}%`, top: `${j[1]}%` }} aria-hidden />
      ))}

      {FIELD.map((f) => (
        <span
          key={`m-${f.id}`}
          className={`fi-marker ${hot === f.id ? "is-hot" : ""}`}
          style={{ left: `${f[layout].mark[0]}%`, top: `${f[layout].mark[1]}%` }}
          aria-hidden
        >
          <span className="type-typewriter fi-marker__label">
            {f.letter} · {f.marker}
          </span>
        </span>
      ))}

      {FIELD.map((f) => {
        const s = f[layout].photo;
        return (
          <button
            key={`p-${f.id}`}
            type="button"
            className={`fi-photo ${f.tone === "red" ? "fi-photo--red" : ""} ${hot === f.id ? "is-hot" : ""}`}
            style={{ left: `${s.x}%`, top: `${s.y}%`, width: `${s.w}%`, ["--r" as string]: `${s.r}deg` }}
            onMouseEnter={() => onHot(f.id)}
            onMouseLeave={() => onHot(null)}
            onFocus={() => onHot(f.id)}
            onBlur={() => onHot(null)}
            onClick={() => onOpen(f)}
            aria-label={`Open exhibit ${f.letter}: ${f.project}`}
          >
            <span className="fi-photo__frame">
              <img src={f.poster} alt="" width={f.pw} height={f.ph} loading="lazy" decoding="async" />
              <span className="fi-photo__brackets" aria-hidden />
              <span className="type-typewriter fi-photo__stamp">{f.stamp}</span>
            </span>
            {f.qr && (
              <span className="fi-photo__qr" aria-hidden>
                <img src={f.qr.src} alt="" width={500} height={500} />
                <span className="type-typewriter">Scan to play</span>
              </span>
            )}
            {f.caseSlug && <span className="type-typewriter fi-photo__open" aria-hidden>Open case file →</span>}
            <span className="fi-photo__cap">
              <span className="type-typewriter fi-photo__no">Exhibit {f.letter}</span>
              <span className="type-serif fi-photo__title">{f.project}</span>
            </span>
          </button>
        );
      })}
    </div>
  );
}

export function FieldInvestigationsSection() {
  const [hot, setHot] = useState<string | null>(null);
  const [open, setOpenRaw] = useState<FieldItem | null>(null);
  const navigate = useNavigate();
  const setOpen = (f: FieldItem | null) => {
    if (f?.caseSlug) navigate({ to: "/cases/$slug", params: { slug: f.caseSlug } });
    else setOpenRaw(f);
  };
  const dialogRef = useRef<HTMLDialogElement>(null);

  useEffect(() => {
    const d = dialogRef.current;
    if (!d) return;
    if (open && !d.open) d.showModal();
    if (!open && d.open) d.close();
  }, [open]);

  return (
    <section aria-labelledby="field-title" className="fi-section">
      <div className="mx-auto max-w-7xl px-6">
        <div className="grid gap-5 md:grid-cols-[1fr_1fr] md:items-end">
          <div>
            <Eyebrow no="02" light>
              Field Investigations
            </Eyebrow>
            <h2 id="field-title" className="type-serif mt-5 text-4xl leading-tight text-paper md:text-5xl">
              Field <span className="italic text-gold">Investigations</span>
            </h2>
          </div>
          <p className="max-w-md text-sm leading-relaxed text-paper/65 md:justify-self-end">
            Experiments, prototypes and ideas that took shape beyond the primary case files.
          </p>
        </div>

        <div className="mt-8 md:mt-6">
          <div className="hidden md:block">
            <FieldBoard layout="d" hot={hot} onHot={setHot} onOpen={setOpen} />
          </div>
          <div className="md:hidden">
            <FieldBoard layout="m" hot={hot} onHot={setHot} onOpen={setOpen} />
          </div>
        </div>
      </div>

      {/* evidence viewer */}
      <dialog
        ref={dialogRef}
        className="fi-viewer"
        onClose={() => setOpen(null)}
        onClick={(e) => {
          if (e.target === dialogRef.current) setOpen(null);
        }}
        aria-labelledby="fi-viewer-title"
      >
        {open && (
          <div className={`fi-viewer__inner ${open.portrait ? "fi-viewer__inner--portrait" : ""}`}>
            <div className="fi-viewer__media">
              {open.video ? (
                <video key={open.id} src={open.video} poster={open.videoPoster ?? open.poster} controls autoPlay playsInline />
              ) : (
                <img src={open.poster} alt={`${open.project}: ${open.title}`} width={open.pw} height={open.ph} />
              )}
            </div>
            <div className="fi-viewer__meta">
              <p className="type-typewriter text-[10px] uppercase tracking-[0.3em] text-gold">
                Exhibit {open.letter} · {open.category}
              </p>
              <h3 id="fi-viewer-title" className="type-serif mt-2 text-2xl text-paper">
                {open.project}
                <span className="mt-1 block text-lg italic text-paper/60">{open.title}</span>
              </h3>
              <p className="mt-3 max-w-xl text-sm leading-relaxed text-paper/70">{open.description}</p>
              {open.qr && (
                <div className="fi-try">
                  <img src={open.qr.src} alt={`QR code for the ${open.qr.label}`} width={500} height={500} className="fi-try__qr" />
                  <div>
                    <p className="type-typewriter fi-try__kicker">Try it yourself</p>
                    <p className="type-serif fi-try__title">Ready to play? Scan me.</p>
                    <p className="fi-try__body">Point your phone camera or Snapchat at the code to open the {open.qr.label}.</p>
                    <a href={open.qr.href} target="_blank" rel="noopener noreferrer" className="type-typewriter fi-try__link">
                      On your phone? Open the lens <ArrowUpRight className="inline h-3 w-3" />
                    </a>
                  </div>
                </div>
              )}
              <div className="mt-5 flex flex-wrap items-center gap-5">
                {open.href && (
                  <a
                    href={open.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="type-typewriter inline-flex items-center gap-2 border-b border-gold pb-1 text-[10px] uppercase tracking-[0.3em] text-gold"
                  >
                    Read the full study <ArrowUpRight className="h-3 w-3" />
                  </a>
                )}
                <button
                  type="button"
                  onClick={() => setOpen(null)}
                  className="type-typewriter text-[10px] uppercase tracking-[0.3em] text-paper/60 hover:text-paper"
                >
                  Close file ✕
                </button>
              </div>
            </div>
          </div>
        )}
      </dialog>
    </section>
  );
}

/* ================================================================== */
/*  SECTION 05 — BUREAU DISPATCH                                        */
/* ================================================================== */

const STATEMENTS = [
                  {
                    number: "001",
                    role: "PROJECT COLLABORATOR",
                    quote: "What stood out about working with Gauri was how much thought she put into the experience behind the design. She was always willing to explore different directions, question our initial assumptions, and push the work beyond the obvious solution. Collaborating with her made the process more thoughtful and helped us look at the problem from different perspectives.",
                    name: "Riddhi Patel",
                  },
                  {
                    number: "002",
                    role: "INTERNSHIP SUPERVISOR",
                    quote: "During her internship at Altum Infotech, Gauri demonstrated a thoughtful approach to UI/UX design, with strong attention to detail and a willingness to learn. She was receptive to feedback, collaborated well with the team, and consistently worked to align her designs with project requirements. Her curiosity and commitment to improving her work made her a valuable part of the team.",
                    name: "Rajesh Vegad, Founder, Altum Infotech",
                  },
                  {
                    number: "003",
                    role: "FACULTY / MENTOR",
                    quote: "Gauri brings curiosity and a willingness to look beyond the surface of a design problem. She is interested not only in how an interface looks, but also in the reasoning behind the decisions that shape it. Her willingness to explore ideas, question assumptions, and refine her work reflects a growing maturity in her approach to design.",
                    name: "Professor Suraj Joshi",
                  }
];

export function BureauDispatchSection() {
  const reduce = !!useReducedMotion();
  const [index, setIndex] = useState(0);
  const [paused, setPaused] = useState(false);
  const [noise, setNoise] = useState(false);
  const current = STATEMENTS[index];

  const tune = (next: number) => {
    if (next === index) return;
    if (!reduce) {
      setNoise(true);
      window.setTimeout(() => setNoise(false), 260);
    }
    setIndex(next);
  };

  useEffect(() => {
    if (reduce || paused) return;
    const t = window.setTimeout(() => tune((index + 1) % STATEMENTS.length), 11000);
    return () => window.clearTimeout(t);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [index, paused, reduce]);

  const ticker = STATEMENTS.map((s) => `Field report ${s.number} · ${s.name} · ${s.role.toLowerCase()}`).concat([
    "Bureau status: open to opportunities",
    "All statements recorded verbatim",
  ]);

  return (
    <section aria-labelledby="dispatch-title" className="ls-section mx-auto max-w-7xl px-6">
      <div className="grid gap-6 md:grid-cols-[1fr_1fr] md:items-end">
        <div>
          <Eyebrow no="03">Bureau Dispatch</Eyebrow>
          <h2 id="dispatch-title" className="type-serif mt-5 text-4xl leading-tight md:text-5xl">
            Reports from <span className="italic">the field.</span>
          </h2>
        </div>
        <p className="max-w-md text-sm leading-relaxed text-ink-soft md:justify-self-end">
          Statements from the people I've collaborated with and learned from, broadcast as recorded.
        </p>
      </div>

      <div
        className="ls-tv mt-12"
        onMouseEnter={() => setPaused(true)}
        onMouseLeave={() => setPaused(false)}
        onFocusCapture={() => setPaused(true)}
        onBlurCapture={() => setPaused(false)}
      >
        <div className="ls-tv__screen">
          {/* top bar */}
          <div className="ls-tv__bar">
            <span className="ls-tv__breaking type-typewriter">
              <span className="ls-tv__dot" aria-hidden /> Breaking news
            </span>
            <span className="type-typewriter ls-tv__channel">D.I.B. Dispatch · Ch. 01</span>
          </div>

          <div className="ls-tv__body" aria-live="polite">
            <AnimatePresence mode="wait">
              <motion.figure
                key={current.number}
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: reduce ? 0 : 0.35 }}
              >
                <p className="type-typewriter ls-tv__report">Field report No. {current.number}</p>
                <blockquote className="type-serif ls-tv__quote">“{current.quote}”</blockquote>
                <figcaption className="ls-tv__lower">
                  <span className="ls-tv__name">{current.name}</span>
                  <span className="type-typewriter ls-tv__role">{current.role}</span>
                </figcaption>
              </motion.figure>
            </AnimatePresence>
          </div>

          {/* ticker */}
          <div className="ls-tv__ticker" aria-hidden>
            <span className="ls-tv__ticker-tag type-typewriter">Dispatch</span>
            <div className="ls-tv__ticker-track">
              <div className={`ls-tv__ticker-run type-typewriter ${reduce ? "ls-tv__ticker-run--still" : ""}`}>
                {[...ticker, ...ticker].map((t, i) => (
                  <span key={i}>{t}</span>
                ))}
              </div>
            </div>
          </div>

          <div className="ls-tv__crt" aria-hidden />
          <div className={`ls-tv__static ${noise ? "is-on" : ""}`} aria-hidden />
        </div>

        {/* channel selector */}
        <div className="ls-tv__panel" role="tablist" aria-label="Field reports">
          {STATEMENTS.map((s, i) => (
            <button
              key={s.number}
              type="button"
              role="tab"
              aria-selected={i === index}
              onClick={() => tune(i)}
              className={`ls-tv__knob ${i === index ? "is-active" : ""}`}
            >
              <span className="type-typewriter text-[10px] uppercase tracking-[0.3em]">Report {s.number}</span>
              <span className="type-serif text-sm leading-tight">{s.name}</span>
            </button>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ================================================================== */
/*  SECTION 06 — CLOSING THE CASE                                       */
/* ================================================================== */

export function ClosingTheCaseSection() {
  const links = [
    { href: `mailto:${CONTACT.email}`, label: CONTACT.email, kind: "Email", icon: Mail, external: false },
    { href: CONTACT.linkedin, label: "linkedin.com/in/gaurijoshi23", kind: "LinkedIn", icon: Linkedin, external: true },
    { href: CONTACT.resume, label: "Resume (PDF)", kind: "Resume", icon: FileText, external: true },
    { href: CONTACT.behance, label: "behance.net/gaurijoshi7", kind: "Portfolio", icon: ArrowUpRight, external: true },
  ];
  return (
    <section aria-labelledby="closing-title" className="ls-closing">
      <div className="mx-auto max-w-7xl px-6 py-20 md:py-28">
        <Eyebrow no="04" light>
          Closing the Case
        </Eyebrow>
        <div className="mt-8 grid gap-12 md:grid-cols-[1.3fr_0.9fr] md:items-end">
          <div>
            <h2 id="closing-title" className="type-serif text-4xl leading-[1.02] text-paper md:text-6xl">
              Every investigation <span className="italic text-gold">begins with a question.</span>
            </h2>
            <p className="mt-6 max-w-lg text-lg leading-relaxed text-paper/75">
              Have an interesting problem? Let's investigate it together.
            </p>
            <div className="mt-9 flex flex-wrap items-center gap-6">
              <Link
                to="/contact"
                className="type-typewriter inline-flex items-center gap-3 bg-paper px-7 py-4 text-xs uppercase tracking-[0.3em] text-ink shadow-object transition-colors hover:bg-gold"
              >
                Request an investigation <ArrowRight className="h-4 w-4" />
              </Link>
              <span className="type-typewriter inline-flex items-center gap-2 text-[10px] uppercase tracking-[0.3em] text-paper/80">
                <span className="ls-live ls-live--light" aria-hidden /> Bureau status: Open to opportunities
              </span>
            </div>
          </div>

          <ul className="ls-contact">
            {links.map(({ href, label, kind, icon: Icon, external }) => (
              <li key={kind}>
                <a
                  href={href}
                  {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
                  className="ls-contact__row"
                >
                  <span className="type-typewriter ls-contact__kind">{kind}</span>
                  <span className="ls-contact__value">{label}</span>
                  <Icon className="h-4 w-4 shrink-0 opacity-70" aria-hidden />
                </a>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
