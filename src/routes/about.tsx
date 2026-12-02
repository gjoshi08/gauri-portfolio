import { createFileRoute, Link } from "@tanstack/react-router";
import { motion, useReducedMotion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import { BureauNav, BureauFooter } from "@/Components/bureau-chrome";

export const Route = createFileRoute("/about")({
  head: () => ({
    meta: [
      { title: "Chief Investigator's Profile — Gauri Joshi" },
      { name: "description", content: "Mission, experience, philosophy and tools of UX Investigator Gauri Joshi." },
      { property: "og:title", content: "Chief Investigator's Profile — Gauri Joshi" },
      { property: "og:description", content: "The investigator behind the Design Investigation Bureau." },
    ],
  }),
  component: About,
});

const ease = [0.22, 1, 0.36, 1] as const;

const principles = [
  "Users reveal problems. Design reveals solutions.",
  "Research without design is a case that never closes.",
  "Every screen should answer three questions: where am I, what can I do, what happens next.",
  "Beauty is not decoration. It is trust, rendered.",
];

function About() {
  const reduce = !!useReducedMotion();
  return (
    <div className="np-page">
      <BureauNav current="/about" />

      <div className="np-desk">
        <span className="np-under np-under--a" aria-hidden />
        <span className="np-under np-under--b" aria-hidden />

        <motion.article
          className="np-paper"
          initial={reduce ? false : { opacity: 0, y: 40, rotate: -2.2 }}
          animate={{ opacity: 1, y: 0, rotate: -0.6 }}
          transition={{ duration: 0.9, ease }}
        >
          {/* ---------------------------------------------------- masthead */}
          <header className="np-mast">
            <div className="np-mast__strip">
              <span>Vol. I · No. 001</span>
              <span className="hidden sm:inline">Design Investigation Bureau</span>
              <span>Late Edition</span>
            </div>
            <p className="np-mast__title">The Bureau Herald</p>
            <div className="np-mast__rule">
              <span>Vadodara, Gujarat</span>
              <span className="hidden sm:inline">Every case, on the record</span>
              <span>Edition 2026</span>
            </div>
          </header>

          {/* ---------------------------------------------------- headline */}
          <section className="np-lead">
            <p className="np-kicker">Chief Investigator's Profile</p>
            <motion.h2
              className="np-headline"
              initial={reduce ? false : { opacity: 0, scale: 1.06 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.6, delay: 0.55, ease }}
            >
              Investigator refuses to close the file
            </motion.h2>
            <p className="np-deck">
              A UX designer who treats every project as an unsolved case, and won't sign off until the user's problem is genuinely gone.
            </p>
          </section>

          {/* ---------------------------------------------------- body */}
          <div className="np-grid">
            <div className="np-main">
              <figure className="np-photo">
                <div className="np-photo__frame">
                  <img src="/gauri-portrait.jpg" alt="Gauri Joshi, Chief Investigator" />
                </div>
                <figcaption>
                  <b>Exhibit 01.</b> Gauri Joshi, Chief Investigator of the Design Investigation Bureau.
                </figcaption>
              </figure>

              <div className="np-story">
                <div className="np-byline">
                  <h1 className="font-serif np-name">
                    Gauri <em>Joshi</em>
                  </h1>
                  <span>By the Bureau Desk · Vadodara</span>
                </div>
                <div className="np-cols">
                  <p className="np-dropcap">
                    Every successful digital product, the investigator maintains, begins by understanding people rather than assumptions. Her process combines UX research, interaction design, service design and visual thinking to uncover real user needs and translate them into intuitive digital experiences.
                  </p>
                  <p>Each project is approached like an investigation, where evidence guides every design decision.</p>
                  <p className="np-sub">Field assignment</p>
                  <p>
                    Since June 2025 she has served as a UX Designer at Altum Infotech, working remotely on healthcare and AI powered children's storytelling products, from research through to high fidelity prototypes.
                  </p>
                  <p className="np-sub">Formal training</p>
                  <p>
                    She holds an M.Des in Intelligent User Experience Design from DAU, Gandhinagar, and a B.Des in Interior Design from Navrachna University.
                  </p>
                </div>
              </div>
            </div>

            {/* sidebar */}
            <aside className="np-side">
              <section className="np-box np-box--stats">
                <p className="np-box__head">By the numbers</p>
                <dl>
                  <div>
                    <dt>Cases closed</dt>
                    <dd>6+</dd>
                  </div>
                  <div>
                    <dt>Design tools</dt>
                    <dd>8+</dd>
                  </div>
                  <div>
                    <dt>Current role</dt>
                    <dd className="np-box__role">UX Designer</dd>
                  </div>
                </dl>
              </section>

              <section className="np-box">
                <p className="np-box__head">Tools of the trade</p>
                <p className="np-box__body">Research design · Interviewing · Journey mapping · Information architecture · Interaction design · Prototyping · Design systems</p>
              </section>

              <section className="np-box">
                <p className="np-box__head">Standard kit</p>
                <p className="np-box__body">Figma · Framer · Adobe Photoshop · Adobe Illustrator · Adobe InDesign · AutoCAD · SketchUp · Enscape · a good notebook and a decent pen.</p>
              </section>

              <section className="np-box np-box--off">
                <p className="np-box__head">Off the record</p>
                <ul>
                  <li>Watches three detective movies a month.</li>
                  <li>Drinks her coffee black.</li>
                  <li>Believes the best design critique happens on a long walk.</li>
                </ul>
              </section>
            </aside>
          </div>

          {/* ---------------------------------------------------- principles strip */}
          <section className="np-strip" aria-labelledby="np-principles">
            <h3 id="np-principles" className="np-strip__head">
              Operating principles <span>Filed by the investigator</span>
            </h3>
            <ol>
              {principles.map((p, i) => (
                <li key={p}>
                  <span className="np-strip__no">{String(i + 1).padStart(2, "0")}</span>
                  <p>{p}</p>
                </li>
              ))}
            </ol>
          </section>

          {/* ---------------------------------------------------- continued on */}
          <footer className="np-foot">
            <Link to="/cases" className="np-foot__link">
              Case files continued on page 2 <ArrowRight className="inline h-3.5 w-3.5" />
            </Link>
            <Link to="/contact" className="np-foot__link">
              Request an investigation <ArrowRight className="inline h-3.5 w-3.5" />
            </Link>
          </footer>
        </motion.article>
      </div>

      <BureauFooter />
    </div>
  );
}
