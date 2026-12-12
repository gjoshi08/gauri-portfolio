import { Link } from "@tanstack/react-router";
import { animate, motion, useMotionValue, useReducedMotion, useTransform } from "framer-motion";
import { useCallback, useEffect, useLayoutEffect, useMemo, useRef, useState, type ReactNode } from "react";
import { ArrowLeft, ArrowRight, ArrowUpRight, ChevronDown, X } from "lucide-react";
import { BureauNav } from "@/Components/bureau-chrome";
import { cases, type CaseFile } from "@/lib/cases";
import type { Block, CaseStudy, Doc, Img } from "@/lib/case-studies";

type Zoom = (i: Img & { caption?: string }) => void;
const useIsoLayoutEffect = typeof window !== "undefined" ? useLayoutEffect : useEffect;
const TURN_MS = 0.8;
const turnEase = [0.42, 0.02, 0.22, 1] as const;

/* ================================================================== */
/*  Model: sections (record, part dividers, documents, end) → pages     */
/* ================================================================== */

type Section = {
  key: string;
  tab?: string; // shown in the folder index
  tone: "paper" | "kraft";
  head: (cont: boolean) => ReactNode;
  items: ReactNode[];
  stamp?: string;
  center?: boolean;
};
type Page = { s: number; items: number[]; cont: boolean; last: boolean };
type Measure = { head: number; cont: number; items: number[] };

function naivePages(sections: Section[]): Page[] {
  return sections.map((sec, s) => ({ s, items: sec.items.map((_, i) => i), cont: false, last: true }));
}

function paginate(sections: Section[], m: Measure[], avail: number, gap: number): Page[] {
  const pages: Page[] = [];
  sections.forEach((sec, s) => {
    const mm = m[s];
    let cur: Page = { s, items: [], cont: false, last: false };
    let h = mm.head;
    sec.items.forEach((_, i) => {
      const need = (h > 0 ? gap : 0) + mm.items[i];
      if (cur.items.length > 0 && h + need > avail) {
        pages.push(cur);
        cur = { s, items: [], cont: true, last: false };
        h = mm.cont;
      }
      h += (h > 0 ? gap : 0) + mm.items[i];
      cur.items.push(i);
    });
    cur.last = true;
    pages.push(cur);
  });
  return pages;
}

/* ================================================================== */
/*  Page: a case file opened on the investigator's desk                */
/* ================================================================== */

export function CaseDossier({ c, study }: { c: CaseFile; study: CaseStudy }) {
  const reduce = !!useReducedMotion();
  const [zoom, setZoom] = useState<(Img & { caption?: string }) | null>(null);
  const idx = cases.findIndex((x) => x.slug === c.slug);
  const prev = idx > 0 ? cases[idx - 1] : undefined;
  const next = idx >= 0 && idx < cases.length - 1 ? cases[idx + 1] : undefined;

  const sections = useMemo<Section[]>(() => {
    const r = study.record;
    const inProgress = c.status === "Investigation in Progress";
    const list: Section[] = [
      {
        key: "record",
        tab: "Case Record",
        tone: "paper",
        head: (cont) =>
          cont ? (
            <ContHead code={`REC-${c.no}`} title="Case record" />
          ) : (
            <header className="cf2-bar cf2-bar--lg">
              <span>Case File {c.no}</span>
              <span className="cf2-bar__meta">D.I.B./{c.no}</span>
            </header>
          ),
        items: [
          <RecordMain key="main" c={c} study={study} inProgress={inProgress} />,
          ...(r.history ? [<History key="hist" history={r.history} />] : []),
          <div key="sum" className="cf2-letter">
            <p className="type-typewriter cf2-letter__label">Case summary</p>
            <p className="type-typewriter cf2-letter__body">{r.summary}</p>
          </div>,
        ],
      },
    ];
    study.parts.forEach((part) => {
      list.push({
        key: `part-${part.id}`,
        tone: "kraft",
        center: true,
        head: () => null,
        items: [
          <div key="d" className="cf3-divider">
            <span className="cf3-divider__tab type-typewriter">Part {part.numeral}</span>
            <p className="type-typewriter cf2-divider__module">Module · {part.module}</p>
            <h2 className="type-serif cf3-divider__title">{part.title}</h2>
            <p className="cf2-divider__note">{part.note}</p>
            <ol className="cf3-divider__toc">
              {part.docs.map((d) => (
                <li key={d.id} className="type-typewriter">
                  <span>{d.code}</span> {d.title}
                </li>
              ))}
            </ol>
          </div>,
        ],
      });
      part.docs.forEach((d) =>
        list.push({
          key: d.id,
          tab: d.tab,
          tone: "paper",
          stamp: d.stamp,
          head: (cont) => <DocHead doc={d} cont={cont} />,
          items: d.blocks.map((b, i) => <BlockView key={i} block={b} onZoom={setZoom} />),
        }),
      );
    });
    list.push({
      key: "end",
      tone: "paper",
      center: true,
      head: () => null,
      items: [<EndOfFile key="end" c={c} prev={prev} next={next} study={study} />],
    });
    return list;
  }, [c, study, prev, next]);

  /* ---------- pagination ---------- */
  const [pages, setPages] = useState<Page[]>(() => naivePages(sections));
  const probeRef = useRef<HTMLDivElement>(null);
  const measureRef = useRef<HTMLDivElement>(null);
  const [cur, setCur] = useState(0);
  const curRef = useRef<Page | undefined>(undefined);
  curRef.current = pages[cur];

  const remeasure = useCallback(() => {
    const body = probeRef.current;
    const box = measureRef.current;
    if (!body || !box) return;
    const avail = body.clientHeight;
    if (avail < 50) return;
    const gap = parseFloat(getComputedStyle(box).rowGap || "0") || 0;
    const m: Measure[] = sections.map((sec, s) => {
      const q = (k: string) => box.querySelectorAll<HTMLElement>(`[data-s="${s}"][data-k="${k}"]`);
      const hh = (el?: HTMLElement) => (el ? el.offsetHeight : 0);
      return { head: hh(q("head")[0]), cont: hh(q("cont")[0]), items: Array.from(q("i")).map((el) => el.offsetHeight) };
    });
    const next = paginate(sections, m, avail, gap);
    setPages((old) => {
      if (JSON.stringify(old) === JSON.stringify(next)) return old;
      const at = curRef.current;
      if (at) {
        const first = at.items[0];
        const ni = next.findIndex((p) => p.s === at.s && (first === undefined || p.items.includes(first)));
        setCur(ni >= 0 ? ni : 0);
      }
      return next;
    });
  }, [sections]);

  useIsoLayoutEffect(() => {
    remeasure();
    const ro = new ResizeObserver(() => remeasure());
    if (probeRef.current) ro.observe(probeRef.current);
    if (measureRef.current) ro.observe(measureRef.current);
    document.fonts?.ready.then(() => remeasure());
    return () => ro.disconnect();
  }, [remeasure]);

  /* ---------- turning ---------- */
  const [turn, setTurn] = useState<{ from: number; to: number } | null>(null);
  const [coverOpen, setCoverOpen] = useState(reduce);
  const busy = useRef(false);
  busy.current = !!turn || !coverOpen;

  const go = useCallback(
    (to: number) => {
      if (busy.current) return;
      const t = Math.max(0, Math.min(pages.length - 1, to));
      if (t === cur) return;
      if (reduce) return setCur(t);
      busy.current = true;
      setTurn({ from: cur, to: t });
    },
    [cur, pages.length, reduce],
  );
  const finishTurn = useCallback(() => {
    setTurn((t) => {
      if (t) setCur(t.to);
      return null;
    });
  }, []);

  // keyboard
  const zoomRef = useRef(zoom);
  zoomRef.current = zoom;
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (zoomRef.current || e.metaKey || e.ctrlKey || e.altKey) return;
      const tag = (e.target as HTMLElement)?.tagName;
      if (tag === "INPUT" || tag === "TEXTAREA") return;
      if (["ArrowRight", "ArrowDown", "PageDown", " "].includes(e.key)) {
        e.preventDefault();
        go(cur + 1);
      } else if (["ArrowLeft", "ArrowUp", "PageUp"].includes(e.key)) {
        e.preventDefault();
        go(cur - 1);
      } else if (e.key === "Home") go(0);
      else if (e.key === "End") go(pages.length - 1);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [go, cur, pages.length]);

  // wheel / trackpad: one turn per gesture
  const stageRef = useRef<HTMLDivElement>(null);
  const wheel = useRef({ acc: 0, last: 0, locked: false });
  useEffect(() => {
    const el = stageRef.current;
    if (!el) return;
    const onWheel = (e: WheelEvent) => {
      if (zoomRef.current) return;
      e.preventDefault();
      const w = wheel.current;
      const now = performance.now();
      if (now - w.last > 260) {
        w.locked = false;
        w.acc = 0;
      }
      w.last = now;
      if (w.locked) return;
      w.acc += Math.abs(e.deltaY) > Math.abs(e.deltaX) ? e.deltaY : e.deltaX;
      if (Math.abs(w.acc) > 40) {
        w.locked = true;
        go(cur + (w.acc > 0 ? 1 : -1));
      }
    };
    el.addEventListener("wheel", onWheel, { passive: false });
    return () => el.removeEventListener("wheel", onWheel);
  }, [go, cur]);

  // touch swipe
  const swipe = useRef<{ x: number; y: number } | null>(null);

  /* ---------- render helpers ---------- */
  const total = pages.length;
  const renderPage = (i: number) => {
    const p = pages[i];
    if (!p) return null;
    const sec = sections[p.s];
    return <Sheet sec={sec} page={p} no={i + 1} total={total} caseNo={c.no} />;
  };
  const forward = turn ? turn.to > turn.from : true;
  const baseIdx = turn ? (forward ? turn.to : turn.from) : cur;
  const leafIdx = turn ? (forward ? turn.from : turn.to) : -1;
  const remaining = Math.max(0, Math.min(3, total - 1 - baseIdx));

  // folder index
  const index = sections.map((s, i) => ({ s: i, tab: s.tab })).filter((x) => x.tab) as { s: number; tab: string }[];
  const activeS = (() => {
    const s = pages[turn ? turn.to : cur]?.s ?? 0;
    const hit = index.find((x) => x.s >= s);
    return s === sections.length - 1 ? -1 : hit ? hit.s : -1;
  })();
  const jump = (s: number) => go(pages.findIndex((p) => p.s === s));
  const curSec = sections[pages[cur]?.s ?? 0];

  return (
    <div className="cf3-page">
      <BureauNav current="/cases" />
      <div className="cf3-desk">
        <div className="cf3-layout">
          <FileIndex index={index} active={activeS} onJump={jump} />

          <div className="cf3-book">
            <div
              ref={stageRef}
              className="cf3-stage"
              onPointerDown={(e) => {
                if (e.pointerType !== "mouse") swipe.current = { x: e.clientX, y: e.clientY };
              }}
              onPointerUp={(e) => {
                const s = swipe.current;
                swipe.current = null;
                if (!s) return;
                const dx = e.clientX - s.x;
                const dy = e.clientY - s.y;
                if (Math.abs(dx) > 50 && Math.abs(dx) > Math.abs(dy) * 1.3) go(cur + (dx < 0 ? 1 : -1));
              }}
            >
              <span className="cf3-folder" aria-hidden />
              {Array.from({ length: remaining }).map((_, n) => (
                <span key={n} className="cf3-under" style={{ ["--n" as string]: n + 1 }} aria-hidden />
              ))}

              {/* measuring probe: same box as a sheet, never visible */}
              <article className="cf2-sheet cf3-sheet cf3-probe" aria-hidden>
                <div ref={probeRef} className="cf3-sheet__body">
                  <div ref={measureRef} className="cf3-measure">
                    {sections.map((sec, s) => (
                      <div key={sec.key} className="cf3-measure__sec">
                        <div className="cf3-item" data-s={s} data-k="head">
                          {sec.head(false)}
                        </div>
                        <div className="cf3-item" data-s={s} data-k="cont">
                          {sec.head(true)}
                        </div>
                        {sec.items.map((it, i) => (
                          <div key={i} className="cf3-item" data-s={s} data-k="i">
                            {it}
                          </div>
                        ))}
                      </div>
                    ))}
                  </div>
                </div>
                <SheetFooter no={1} total={1} caseNo={c.no} />
              </article>

              <div className="cf3-base" key={`base-${baseIdx}`} aria-live="polite">
                {renderPage(baseIdx)}
              </div>

              {turn && leafIdx >= 0 && (
                <Leaf key={`${turn.from}-${turn.to}`} forward={forward} onDone={finishTurn}>
                  {renderPage(leafIdx)}
                </Leaf>
              )}

              {!coverOpen && (
                <Leaf forward delay={0.45} onDone={() => setCoverOpen(true)}>
                  <Cover c={c} />
                </Leaf>
              )}

              <button type="button" className="cf3-corner cf3-corner--next" onClick={() => go(cur + 1)} disabled={cur >= total - 1} aria-label="Turn to next page" />
              <button type="button" className="cf3-corner cf3-corner--prev" onClick={() => go(cur - 1)} disabled={cur <= 0} aria-label="Turn to previous page" />
            </div>
          </div>

          <div className="cf3-controls">
            <button type="button" onClick={() => go(cur - 1)} disabled={cur <= 0} className="cf3-controls__btn type-typewriter">
              <ArrowLeft className="h-3.5 w-3.5" /> <span className="hidden sm:inline">Previous</span>
            </button>
            <p className="cf3-controls__info type-typewriter">
              <span className="cf3-controls__tab">{curSec?.tab ?? (curSec?.tone === "kraft" ? "Divider" : "End of file")}</span>
              <span>
                Page {String(cur + 1).padStart(2, "0")} / {String(total).padStart(2, "0")}
              </span>
            </p>
            <button type="button" onClick={() => go(cur + 1)} disabled={cur >= total - 1} className="cf3-controls__btn type-typewriter">
              <span className="hidden sm:inline">Next page</span> <ArrowRight className="h-3.5 w-3.5" />
            </button>
          </div>
        </div>
      </div>
      <Lightbox image={zoom} onClose={() => setZoom(null)} />
    </div>
  );
}

/* ================================================================== */
/*  Turning leaf                                                       */
/* ================================================================== */

function Leaf({ forward, delay = 0, onDone, children }: { forward: boolean; delay?: number; onDone: () => void; children: ReactNode }) {
  const r = useMotionValue(forward ? 0 : -180);
  const shade = useTransform(r, [0, -90, -180], [0, 0.5, 0.15]);
  const backShade = useTransform(r, [-90, -180], [0.45, 0]);
  const opacity = useTransform(r, [0, -125, -180], [1, 1, 0]);
  const shadow = useTransform(r, [0, -45, -90], [0, 0.55, 0]);
  // Chrome does not reliably hide composited children with backface-visibility, so switch faces explicitly
  const frontVis = useTransform(r, (v) => (v > -90 ? "visible" : "hidden"));
  const backVis = useTransform(r, (v) => (v > -90 ? "hidden" : "visible"));
  const done = useRef(onDone);
  done.current = onDone;
  useEffect(() => {
    const ctl = animate(r, forward ? -180 : 0, { duration: TURN_MS, delay, ease: turnEase, onComplete: () => done.current() });
    return () => ctl.stop();
  }, [forward, delay, r]);
  return (
    <>
      <motion.span className="cf3-castshadow" style={{ opacity: shadow }} aria-hidden />
      <motion.div className="cf3-leaf" style={{ rotateY: r, opacity }} aria-hidden>
        <motion.div className="cf3-leaf__front" style={{ visibility: frontVis }}>
          {children}
          <motion.span className="cf3-leaf__shade" style={{ opacity: shade }} />
        </motion.div>
        <motion.div className="cf3-leaf__back" style={{ visibility: backVis }}>
          <motion.span className="cf3-leaf__shade cf3-leaf__shade--back" style={{ opacity: backShade }} />
        </motion.div>
      </motion.div>
    </>
  );
}

function Cover({ c }: { c: CaseFile }) {
  return (
    <div className="cf3-cover">
      <span className="cf2-cover__tab type-typewriter">Case file No. {c.no}</span>
      <span className="cf2-cover__label">
        <span className="type-typewriter text-[10px] uppercase tracking-[0.4em]">Design Investigation Bureau</span>
        <span className="type-serif mt-3 block text-2xl md:text-4xl">{c.title}</span>
        <span className="type-typewriter mt-3 block text-[10px] uppercase tracking-[0.4em]">Confidential</span>
      </span>
    </div>
  );
}

/* ================================================================== */
/*  Sheet                                                              */
/* ================================================================== */

function Sheet({ sec, page, no, total, caseNo }: { sec: Section; page: Page; no: number; total: number; caseNo: string }) {
  return (
    <article className={`cf2-sheet cf3-sheet ${sec.tone === "kraft" ? "cf3-sheet--kraft" : ""}`}>
      {sec.key === "record" && !page.cont && <span className="cf2-pin" aria-hidden />}
      <div className="cf3-sheet__body">
        <FitBox center={sec.center}>
          {(() => {
            const h = sec.head(page.cont);
            return h ? <div className="cf3-item">{h}</div> : null;
          })()}
          {page.items.map((i) => (
            <div key={i} className="cf3-item">
              {sec.items[i]}
            </div>
          ))}
        </FitBox>
      </div>
      {page.last && sec.stamp && <span className="cf2-stamp cf3-sheet__stamp">{sec.stamp}</span>}
      {sec.tone === "paper" && <SheetFooter no={no} total={total} caseNo={caseNo} />}
    </article>
  );
}

function FitBox({ children, center }: { children: ReactNode; center?: boolean }) {
  const outer = useRef<HTMLDivElement>(null);
  const inner = useRef<HTMLDivElement>(null);
  const [s, setS] = useState(1);
  useIsoLayoutEffect(() => {
    const o = outer.current;
    const i = inner.current;
    if (!o || !i) return;
    const fit = () => {
      const h = i.offsetHeight;
      const H = o.clientHeight;
      setS(h > H + 1 && H > 0 ? Math.max(0.5, H / h) : 1);
    };
    fit();
    const ro = new ResizeObserver(fit);
    ro.observe(o);
    ro.observe(i);
    return () => ro.disconnect();
  }, []);
  return (
    <div ref={outer} className={`cf3-fit ${center ? "cf3-fit--center" : ""}`}>
      <div ref={inner} className="cf3-fit__inner" style={s < 1 ? { transform: `scale(${s})` } : undefined}>
        {children}
      </div>
    </div>
  );
}

function SheetFooter({ no, total, caseNo }: { no: number; total: number; caseNo: string }) {
  return (
    <footer className="cf2-sheet__foot cf3-sheet__foot type-typewriter">
      <span className="cf3-foot__who">Investigator: G. Joshi</span>
      <span>
        Case {caseNo} · Page {no} of {total}
      </span>
    </footer>
  );
}

function DocHead({ doc, cont }: { doc: Doc; cont: boolean }) {
  if (cont) return <ContHead code={doc.code} title={doc.title} />;
  return (
    <>
      <div className="cf2-sheet__top type-typewriter">
        <span>Design Investigation Bureau</span>
        <span className="cf2-form">Form {doc.code}</span>
      </div>
      <header className="cf2-bar">
        <h2>{doc.title}</h2>
      </header>
      {doc.subtitle && <p className="type-serif cf2-subtitle">{doc.subtitle}</p>}
    </>
  );
}

function ContHead({ code, title }: { code: string; title: string }) {
  return (
    <div className="cf3-cont type-typewriter">
      <span>
        {title} <em>(continued)</em>
      </span>
      <span className="cf2-form">Form {code}</span>
    </div>
  );
}

/* ================================================================== */
/*  Record pieces                                                      */
/* ================================================================== */

function RecordMain({ c, study, inProgress }: { c: CaseFile; study: CaseStudy; inProgress: boolean }) {
  const r = study.record;
  return (
    <div className="cf2-record__grid cf3-record__grid">
      {r.photo ? (
        <figure className="cf2-record__photo">
          <span className="cf2-clip" aria-hidden />
          <img src={r.photo.src} alt={r.photo.alt} width={r.photo.w} height={r.photo.h} />
          <figcaption className="type-typewriter">{r.photo.caption}</figcaption>
        </figure>
      ) : (
        <div className="cf2-record__nophoto type-typewriter" aria-hidden>
          No photograph
          <br />
          on file
        </div>
      )}
      <div className="min-w-0">
        <p className="type-typewriter cf2-kicker">{c.kicker}</p>
        <h1 className="type-serif cf2-record__title">{c.title}</h1>
        <p className="type-typewriter cf2-record__subject">Subject: {r.subject}</p>
        <dl className="cf2-lines">
          {r.fields.map((f) => (
            <div key={f.label}>
              <dt className="type-typewriter">{f.label}</dt>
              <dd>{f.value}</dd>
            </div>
          ))}
          <div>
            <dt className="type-typewriter">Status</dt>
            <dd className="cf2-lines__stamp">
              <span className={`cf2-stamp cf3-thump ${inProgress ? "cf2-stamp--open" : ""}`}>{c.status}</span>
            </dd>
          </div>
        </dl>
      </div>
    </div>
  );
}

function History({ history }: { history: NonNullable<CaseStudy["record"]["history"]> }) {
  return (
    <div>
      <header className="cf2-bar">Investigation history</header>
      <ol className="cf2-history">
        {history.map((h, i) => (
          <li key={h.module}>
            <span className="type-typewriter cf2-history__module">{h.module}</span>
            <span className="type-serif cf2-history__title">{h.title}</span>
            <span className="type-typewriter cf2-history__detail">{h.detail}</span>
            {i < history.length - 1 && <ArrowRight className="cf2-history__arrow h-4 w-4" aria-hidden />}
          </li>
        ))}
      </ol>
    </div>
  );
}

/* ================================================================== */
/*  Folder tabs (index)                                                */
/* ================================================================== */

function FileIndex({ index, active, onJump }: { index: { s: number; tab: string }[]; active: number; onJump: (s: number) => void }) {
  const [open, setOpen] = useState(false);
  const current = index.find((i) => i.s === active);
  return (
    <>
      <nav className="cf2-tabs cf3-tabs hidden lg:block" aria-label="Documents in this case file">
        <Link to="/cases" className="cf2-tabs__back type-typewriter">
          <ArrowLeft className="h-3 w-3" /> Case files
        </Link>
        <ol>
          {index.map((i, n) => (
            <li key={i.s}>
              <button type="button" onClick={() => onJump(i.s)} className={`cf2-tab ${i.s === active ? "is-active" : ""}`} aria-current={i.s === active ? "step" : undefined}>
                <span className="type-typewriter cf2-tab__no">{String(n + 1).padStart(2, "0")}</span>
                <span className="cf2-tab__label">{i.tab}</span>
              </button>
            </li>
          ))}
        </ol>
      </nav>

      <div className="cf3-mbar lg:hidden">
        <button type="button" onClick={() => setOpen((o) => !o)} aria-expanded={open} className="cf2-mbar__btn">
          <span className="type-typewriter">{current ? current.tab : "Index"}</span>
          <ChevronDown className={`h-4 w-4 transition-transform ${open ? "rotate-180" : ""}`} />
        </button>
        {open && (
          <ol className="cf2-mbar__list cf3-mbar__list">
            <li>
              <Link to="/cases" className="type-typewriter">
                <ArrowLeft className="inline h-3 w-3" /> All case files
              </Link>
            </li>
            {index.map((i, n) => (
              <li key={i.s}>
                <button
                  type="button"
                  onClick={() => {
                    setOpen(false);
                    onJump(i.s);
                  }}
                  className={i.s === active ? "is-active" : ""}
                >
                  <span className="type-typewriter">{String(n + 1).padStart(2, "0")}</span> {i.tab}
                </button>
              </li>
            ))}
          </ol>
        )}
      </div>
    </>
  );
}

/* ================================================================== */
/*  End of file: other cases + archive                                 */
/* ================================================================== */

function EndOfFile({ c, prev, next, study }: { c: CaseFile; prev?: CaseFile; next?: CaseFile; study: CaseStudy }) {
  return (
    <nav className="cf3-end" aria-label="Other case files">
      <header className="cf2-bar">End of case file {c.no}</header>
      <p className="type-typewriter cf3-end__note">This file has been read in full. Continue to another investigation.</p>
      <div className="cf3-end__row">
        {prev ? (
          <Link to="/cases/$slug" params={{ slug: prev.slug }} className="cf3-end__link">
            <span className="type-typewriter">
              <ArrowLeft className="inline h-3 w-3" /> Previous · No. {prev.no}
            </span>
            <span className="type-serif">{prev.title}</span>
          </Link>
        ) : (
          <span />
        )}
        {next ? (
          <Link to="/cases/$slug" params={{ slug: next.slug }} className="cf3-end__link cf3-end__link--next">
            <span className="type-typewriter">
              Next · No. {next.no} <ArrowRight className="inline h-3 w-3" />
            </span>
            <span className="type-serif">{next.title}</span>
          </Link>
        ) : (
          <span />
        )}
      </div>
      <Link to="/cases" className="cf3-end__all type-typewriter">
        Return to Case Files
      </Link>
      {study.archive && study.archive.length > 0 && (
        <p className="cf3-end__archive">
          {study.archive.map((a) => (
            <a key={a.url} href={a.url} target="_blank" rel="noopener noreferrer" className="type-typewriter">
              {a.label} <ArrowUpRight className="inline h-3 w-3" />
            </a>
          ))}
        </p>
      )}
    </nav>
  );
}

/* ================================================================== */
/*  Blocks                                                             */
/* ================================================================== */

function BlockView({ block: b, onZoom }: { block: Block; onZoom: Zoom }) {
  switch (b.kind) {
    case "fields":
      return (
        <dl className="cf2-fields">
          {b.items.map((f) => (
            <div key={f.label}>
              <dt className="type-typewriter">{f.label}</dt>
              <dd>{f.value}</dd>
            </div>
          ))}
        </dl>
      );

    case "tally":
      return (
        <ul className="cf2-tally">
          {b.items.map((t) => (
            <li key={t.label}>
              <span className="type-serif">{t.value}</span>
              <span className="type-typewriter">{t.label}</span>
            </li>
          ))}
        </ul>
      );

    case "photos":
      return (
        <ul className="cf2-photos">
          {b.items.map((p, i) => (
            <li key={p.src} style={{ ["--r" as string]: `${[-2.5, 1.8, -1.2, 2.2][i % 4]}deg` }}>
              <span className="cf2-staple" aria-hidden />
              <button type="button" onClick={() => onZoom(p)} aria-label={`Enlarge: ${p.caption}`}>
                <img src={p.src} alt={p.alt} width={p.w} height={p.h} decoding="async" />
              </button>
              <span className="type-typewriter">{p.caption}</span>
            </li>
          ))}
        </ul>
      );

    case "findings":
      return (
        <table className="cf2-findings">
          <thead>
            <tr>
              <th className="type-typewriter">{b.head[0]}</th>
              <th aria-hidden />
              <th className="type-typewriter">{b.head[1]}</th>
            </tr>
          </thead>
          <tbody>
            {b.rows.map((r) => (
              <tr key={r.label}>
                <th scope="row" className="type-typewriter">
                  {r.label}
                </th>
                <td aria-hidden>:</td>
                <td className="type-typewriter">{r.finding}</td>
              </tr>
            ))}
          </tbody>
        </table>
      );

    case "statements":
      return (
        <div className="cf2-box">
          <p className="type-typewriter cf2-box__label">Statements recorded</p>
          <ul className="cf2-statements">
            {b.items.map((s) => (
              <li key={s.quote}>
                <p className="type-typewriter">“{s.quote}”</p>
                <span className="type-typewriter">{s.label}</span>
              </li>
            ))}
          </ul>
        </div>
      );

    case "box":
      return (
        <div className="cf2-box">
          <p className="type-typewriter cf2-box__label">{b.title}</p>
          {b.body && <p className="type-typewriter cf2-box__body">{b.body}</p>}
          {b.items && (
            <ol className="cf2-box__list">
              {b.items.map((it, i) => (
                <li key={i} className="type-typewriter">
                  <span>{b.numbered ? `${i + 1}.` : "·"}</span>
                  {it}
                </li>
              ))}
            </ol>
          )}
        </div>
      );

    case "hand":
      return (
        <div className="cf2-hand">
          {b.by && <p className="type-typewriter cf2-box__label">{b.by}</p>}
          <p className="cf2-hand__text">{b.text}</p>
        </div>
      );

    case "columns":
      return (
        <div className="cf2-box">
          <p className="type-typewriter cf2-box__label">{b.title}</p>
          <div className="cf2-columns">
            {b.items.map((col) => (
              <div key={col.title}>
                <p className="type-serif cf2-columns__title">{col.title}</p>
                <ul>
                  {col.points.map((p) => (
                    <li key={p} className="type-typewriter">
                      {p}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      );

    case "bars":
      return (
        <div className="cf2-box">
          <p className="type-typewriter cf2-box__label">
            {b.title} · n = {b.n ?? b.total}
          </p>
          <ul className="cf2-bars">
            {b.items.map((it) => (
              <li key={it.label}>
                <span className="type-typewriter cf2-bars__label">{it.label}</span>
                <span className="cf2-bars__track">
                  <span className="cf2-bars__fill" style={{ width: `${(it.count / b.total) * 100}%` }} />
                </span>
                <span className="type-typewriter cf2-bars__n">
                  {b.percent ? `${it.count}%` : `${it.count}/${b.total}`}
                </span>
              </li>
            ))}
          </ul>
        </div>
      );

    case "link":
      return (
        <a href={b.url} target="_blank" rel="noopener noreferrer" className="cf3-link">
          <span className="type-typewriter cf3-link__kicker">Live evidence</span>
          <span className="type-serif cf3-link__label">
            {b.label} <ArrowUpRight className="inline h-4 w-4" />
          </span>
          {b.note && <span className="cf3-link__note">{b.note}</span>}
        </a>
      );

    case "exhibit":
      return (
        <figure className={`cf2-exhibit ${b.wide ? "cf2-exhibit--wide" : ""}`}>
          {b.label && <span className="type-typewriter cf2-exhibit__label">{b.label}</span>}
          <button type="button" className="cf2-exhibit__frame" onClick={() => onZoom({ ...b.image, caption: b.caption })} aria-label={`Enlarge: ${b.image.alt}`}>
            <span className="cf2-tape cf2-tape--l" aria-hidden />
            <span className="cf2-tape cf2-tape--r" aria-hidden />
            <img src={b.image.src} alt={b.image.alt} width={b.image.w} height={b.image.h} decoding="async" />
          </button>
          <figcaption className="type-typewriter">{b.caption}</figcaption>
        </figure>
      );

    case "pair":
      return (
        <ul className="cf2-pair">
          {b.items.map((p, i) => (
            <li key={p.src} style={{ ["--r" as string]: `${i % 2 ? 1.5 : -1.5}deg` }}>
              <button type="button" onClick={() => onZoom(p)} aria-label={`Enlarge: ${p.caption}`}>
                <span className="cf2-tape cf2-tape--c" aria-hidden />
                <img src={p.src} alt={p.alt} width={p.w} height={p.h} decoding="async" />
              </button>
              <span className="type-typewriter">{p.caption}</span>
            </li>
          ))}
        </ul>
      );

    case "plates":
      return (
        <ul className="cf3-plates">
          {b.items.map((p, i) => (
            <li key={p.src}>
              <button type="button" className="cf3-plates__frame" style={{ ["--r" as string]: `${i % 2 ? 0.6 : -0.6}deg` }} onClick={() => onZoom(p)} aria-label={`Enlarge: ${p.caption}`}>
                <span className="cf2-tape cf2-tape--l" aria-hidden />
                <img src={p.src} alt={p.alt} width={p.w} height={p.h} decoding="async" />
              </button>
              <span className="type-typewriter cf3-plates__cap">
                <b>Plate {String.fromCharCode(65 + i)}</b> {p.caption}
              </span>
            </li>
          ))}
        </ul>
      );

    case "screens":
      return (
        <ul className="cf3-screens" style={{ ["--cols" as string]: b.items.length }}>
          {b.items.map((p, i) => (
            <li key={p.src}>
              <button type="button" className="cf3-screens__frame" style={{ ["--r" as string]: `${[-1.2, 1, -0.6][i % 3]}deg` }} onClick={() => onZoom({ ...p, caption: p.title })} aria-label={`Enlarge: ${p.title}`}>
                <span className="cf2-tape cf2-tape--c" aria-hidden />
                <img src={p.src} alt={p.alt} width={p.w} height={p.h} decoding="async" />
              </button>
              <p className="type-serif cf3-screens__title">{p.title}</p>
              <ul className="cf3-screens__points">
                {p.points.map((pt) => (
                  <li key={pt} className="type-typewriter">
                    {pt}
                  </li>
                ))}
              </ul>
            </li>
          ))}
        </ul>
      );

    case "steps":
      return (
        <div className="cf2-box">
          <p className="type-typewriter cf2-box__label">{b.title}</p>
          <ol className="cf2-steps">
            {b.items.map((s, i) => (
              <li key={s.title}>
                <span className="type-typewriter cf2-steps__n">{String(i + 1).padStart(2, "0")}</span>
                <div>
                  <p className="type-serif cf2-steps__title">{s.title}</p>
                  <p className="type-typewriter cf2-steps__body">{s.body}</p>
                </div>
              </li>
            ))}
          </ol>
        </div>
      );

    case "pending":
      return (
        <div className="cf2-pending">
          <span className="cf2-stamp cf2-stamp--open">{b.title}</span>
          <p className="type-typewriter">{b.body}</p>
        </div>
      );
  }
}

/* ================================================================== */
/*  Lightbox                                                           */
/* ================================================================== */

function Lightbox({ image, onClose }: { image: (Img & { caption?: string }) | null; onClose: () => void }) {
  const ref = useRef<HTMLDialogElement>(null);
  useEffect(() => {
    const d = ref.current;
    if (!d) return;
    if (image && !d.open) d.showModal();
    if (!image && d.open) d.close();
  }, [image]);
  return (
    <dialog
      ref={ref}
      className="cf2-lightbox"
      onClose={onClose}
      onClick={(e) => {
        if (e.target === ref.current) onClose();
      }}
    >
      {image && (
        <figure>
          <img src={image.src} alt={image.alt} width={image.w} height={image.h} />
          <figcaption className="type-typewriter">{image.caption ?? image.alt}</figcaption>
          <button type="button" onClick={onClose} className="cf2-lightbox__close" aria-label="Close">
            <X className="h-5 w-5" />
          </button>
        </figure>
      )}
    </dialog>
  );
}
