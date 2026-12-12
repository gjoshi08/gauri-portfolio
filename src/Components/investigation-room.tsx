import { Link } from "@tanstack/react-router";
import {
  motion,
  useSpring,
  useMotionValue,
  useMotionValueEvent,
  useReducedMotion,
  useScroll,
  useTransform,
  type MotionValue,
} from "framer-motion";
import { useEffect, useMemo, useRef, useState, type CSSProperties } from "react";
import { ArrowDown, Fingerprint } from "lucide-react";
import { allCases, cases, type CaseFile } from "@/lib/cases";
import { useIsMobile } from "@/hooks/use-mobile";

/* ================================================================== */
/*  Replaceable image layers                                           */
/* ================================================================== */
export const INTRO_ASSETS = {
  /** Wall surface behind every piece of evidence. */
  wall: "/images/intro/wall-texture.webp",
  /**
   * REPLACE ME — your own back-view silhouette.
   * Transparent PNG/WebP, ~800×1800px, facing away, feet on the bottom edge.
   * e.g. "/images/intro/silhouette.webp"
   */
  silhouette: "/images/intro/silhouette-placeholder.svg",
};

const WALL_DIR = "/images/intro/wall/";

/**
 * Featured thumbnails — text-free crops of your own project assets:
 *  saarthi        → 3-screen journey from saarthi-ui.pdf (p.6)
 *  paytm-chatbot  → chatbot screen from paytm-chatbot-outcome.png
 *  birds          → dashboard on laptop from birds-of-gujarat-outcome.png
 *  human-factors  → shortlisted concept sketches from human-factors-dining.pdf (p.17)
 *  flicky         → smart-nail prototype photos from flicky.pdf (p.12)
 * Each gets its own print treatment so the five read as distinct pieces of evidence.
 */
const CASE_VISUALS: Record<string, { src: string; w: number; h: number; look: string }> = {
  saarthi: { src: "/images/intro/thumbs/saarthi-cctv.webp", w: 960, h: 579, look: "print" },
  "paytm-chatbot": { src: "/images/intro/thumbs/paytm-bank.webp", w: 410, h: 800, look: "polaroid" },
  "birds-of-gujarat": { src: "/images/intro/thumbs/birds-notebook.webp", w: 960, h: 467, look: "print" },
  "two-wheeler-dashboard": { src: "/images/intro/thumbs/two-wheeler-dashboard.webp", w: 960, h: 672, look: "print" },
  "human-factors-dining": { src: "/images/intro/thumbs/human-factors-dining.webp", w: 960, h: 420, look: "sketch" },
  flicky: { src: "/images/intro/thumbs/flicky.webp", w: 960, h: 551, look: "print" },
};

/* ================================================================== */
/*  Layout — x = centre %, y = top edge %, w = width %, r = rotation   */
/* ================================================================== */
type Spot = { x: number; y: number; w: number; r: number };

type Featured =
  | { id: string; kind: "case"; slug: string; d: Spot; m: Spot }
  | { id: string; kind: "research"; d: Spot; m: Spot };

const FEATURED: Featured[] = [
  { id: "c1", kind: "case", slug: "saarthi", d: { x: 20, y: 10, w: 23, r: -3 }, m: { x: 30, y: 4, w: 54, r: -2.5 } },
  { id: "c2", kind: "case", slug: "paytm-chatbot", d: { x: 50, y: 4, w: 10.5, r: 2.5 }, m: { x: 80, y: 6, w: 30, r: 3 } },
  { id: "c3", kind: "case", slug: "birds-of-gujarat", d: { x: 79, y: 11, w: 24, r: -2 }, m: { x: 66, y: 39, w: 56, r: 2 } },
  { id: "rs", kind: "research", d: { x: 50, y: 50, w: 15, r: 1 }, m: { x: 30, y: 25, w: 44, r: -1.5 } },
  { id: "c4", kind: "case", slug: "tradewise", d: { x: 26, y: 55, w: 20, r: 2 }, m: { x: 30, y: 57, w: 46, r: 2 } },
  { id: "c5", kind: "case", slug: "two-wheeler-dashboard", d: { x: 74, y: 54, w: 19, r: -2.5 }, m: { x: 74, y: 68, w: 44, r: -2.5 } },
];

type Filler =
  | { kind: "img"; src: string; iw: number; ih: number; d: Spot; m: Spot }
  | { kind: "slip"; slug: string; field: "problem" | "insight"; d: Spot; m: Spot };

/** Background research material: pages from your case-study PDFs + Saarthi field-visit photos. */
const FILLER: Filler[] = [
  { kind: "img", src: "hf26.webp", iw: 440, ih: 248, d: { x: 4.0, y: -7.3, w: 11.6, r: 5.3 }, m: { x: 94.4, y: 49.8, w: 30.5, r: 7.0 } },
  { kind: "img", src: "field-124547.webp", iw: 440, ih: 330, d: { x: 15.6, y: -4.8, w: 12.6, r: 1.3 }, m: { x: 68.2, y: 67.6, w: 29.2, r: 6.7 } },
  { kind: "img", src: "fl13.webp", iw: 440, ih: 248, d: { x: 26.4, y: -6.7, w: 12.5, r: -6.9 }, m: { x: 55.3, y: 18.5, w: 28.5, r: -5.1 } },
  { kind: "slip", slug: "saarthi", field: "problem", d: { x: 38.5, y: -5.2, w: 11.0, r: 0.7 }, m: { x: 69.6, y: 28.2, w: 29.6, r: 1.7 } },
  { kind: "img", src: "fl12.webp", iw: 440, ih: 248, d: { x: 55.5, y: -7.2, w: 12.4, r: 3.6 }, m: { x: 44.6, y: 7.2, w: 30.4, r: 5.5 } },
  { kind: "img", src: "pt3.webp", iw: 440, ih: 248, d: { x: 66.2, y: -7.4, w: 13.5, r: -5.5 }, m: { x: 58.1, y: 37.0, w: 32.5, r: 4.2 } },
  { kind: "img", src: "fl11.webp", iw: 440, ih: 248, d: { x: 76.9, y: -6.5, w: 11.7, r: -6.8 }, m: { x: 30.8, y: 60.0, w: 29.7, r: -0.7 } },
  { kind: "img", src: "su6.webp", iw: 440, ih: 273, d: { x: 92.5, y: -6.8, w: 14.7, r: -6.3 }, m: { x: 15.7, y: 5.0, w: 33.7, r: -5.4 } },
  { kind: "img", src: "field-122803.webp", iw: 330, ih: 440, d: { x: 7.8, y: 16.0, w: 13.0, r: 0.9 }, m: { x: 17.8, y: 90.5, w: 30.1, r: 5.3 } },
  { kind: "img", src: "hf9.webp", iw: 440, ih: 248, d: { x: 19.6, y: 15.9, w: 12.7, r: -2.6 }, m: { x: 68.1, y: 5.4, w: 31.3, r: 0.3 } },
  { kind: "img", src: "cux1.webp", iw: 440, ih: 311, d: { x: 31.5, y: 14.9, w: 14.7, r: -5.1 }, m: { x: 95.5, y: 6.1, w: 33.5, r: -0.0 } },
  { kind: "img", src: "field-131851.webp", iw: 330, ih: 440, d: { x: 47.7, y: 13.5, w: 13.1, r: -0.2 }, m: { x: 4.5, y: 16.7, w: 28.8, r: 1.9 } },
  { kind: "slip", slug: "paytm-chatbot", field: "insight", d: { x: 60.3, y: 14.2, w: 11.3, r: 6.8 }, m: { x: 44.9, y: 47.4, w: 28.8, r: 3.6 } },
  { kind: "img", src: "field-123138.webp", iw: 440, ih: 357, d: { x: 73.5, y: 15.0, w: 12.8, r: -1.5 }, m: { x: 18.4, y: 47.8, w: 27.5, r: -4.2 } },
  { kind: "img", src: "cux12.webp", iw: 440, ih: 311, d: { x: 87.3, y: 13.5, w: 14.5, r: 6.6 }, m: { x: 81.5, y: 18.4, w: 27.3, r: -6.1 } },
  { kind: "img", src: "cux18.webp", iw: 440, ih: 311, d: { x: 98.1, y: 17.0, w: 11.6, r: -4.4 }, m: { x: 58.9, y: -3.1, w: 30.2, r: -0.5 } },
  { kind: "img", src: "cux42.webp", iw: 440, ih: 311, d: { x: 4.9, y: 36.6, w: 13.5, r: -6.4 }, m: { x: 93.4, y: 28.6, w: 28.9, r: 1.5 } },
  { kind: "img", src: "su3.webp", iw: 440, ih: 273, d: { x: 13.4, y: 36.0, w: 11.5, r: 1.5 }, m: { x: 16.9, y: 70.7, w: 27.7, r: 5.1 } },
  { kind: "img", src: "cux30.webp", iw: 440, ih: 311, d: { x: 29.5, y: 35.9, w: 11.8, r: -4.1 }, m: { x: 68.9, y: 46.6, w: 28.6, r: 3.9 } },
  { kind: "img", src: "hf8.webp", iw: 440, ih: 248, d: { x: 41.3, y: 34.6, w: 12.8, r: 1.7 }, m: { x: 4.0, y: 59.9, w: 31.9, r: -3.9 } },
  { kind: "img", src: "fl7.webp", iw: 440, ih: 248, d: { x: 51.5, y: 36.6, w: 14.4, r: -5.1 }, m: { x: 83.0, y: 58.7, w: 32.7, r: -2.2 } },
  { kind: "slip", slug: "human-factors-dining", field: "problem", d: { x: 65.6, y: 36.7, w: 10.7, r: -3.8 }, m: { x: 29.3, y: -4.6, w: 26.9, r: -2.4 } },
  { kind: "img", src: "pt5.webp", iw: 440, ih: 248, d: { x: 79.4, y: 37.0, w: 12.1, r: 1.8 }, m: { x: 44.7, y: 70.5, w: 27.9, r: -3.6 } },
  { kind: "img", src: "cux5.webp", iw: 440, ih: 311, d: { x: 91.9, y: 36.9, w: 12.9, r: -0.2 }, m: { x: 55.2, y: 60.0, w: 27.0, r: 0.7 } },
  { kind: "img", src: "field-122334.webp", iw: 440, ih: 330, d: { x: 6.3, y: 55.7, w: 11.9, r: 0.2 }, m: { x: 5.8, y: 77.8, w: 29.4, r: -1.1 } },
  { kind: "img", src: "hf17.webp", iw: 440, ih: 248, d: { x: 19.9, y: 58.1, w: 12.9, r: -1.1 }, m: { x: 43.6, y: 90.5, w: 32.3, r: -0.8 } },
  { kind: "img", src: "hf13.webp", iw: 440, ih: 248, d: { x: 35.9, y: 57.2, w: 13.3, r: 6.0 }, m: { x: 5.1, y: -5.5, w: 27.5, r: -5.7 } },
  { kind: "img", src: "su2.webp", iw: 440, ih: 273, d: { x: 49.0, y: 55.9, w: 13.2, r: 2.1 }, m: { x: 6.6, y: 37.1, w: 29.5, r: 2.1 } },
  { kind: "img", src: "su7.webp", iw: 440, ih: 273, d: { x: 60.0, y: 55.8, w: 12.2, r: 5.8 }, m: { x: 82.5, y: -3.7, w: 30.6, r: -2.7 } },
  { kind: "img", src: "pt7.webp", iw: 440, ih: 248, d: { x: 73.4, y: 55.7, w: 12.9, r: -3.5 }, m: { x: 84.3, y: 79.3, w: 34.0, r: 5.6 } },
  { kind: "slip", slug: "flicky", field: "insight", d: { x: 82.6, y: 56.5, w: 11.4, r: 6.6 }, m: { x: 69.0, y: 91.0, w: 27.8, r: -4.7 } },
  { kind: "img", src: "hf16.webp", iw: 440, ih: 248, d: { x: 95.6, y: 56.0, w: 13.1, r: -2.4 }, m: { x: 20.2, y: 28.6, w: 27.8, r: -0.4 } },
  { kind: "img", src: "su4.webp", iw: 440, ih: 273, d: { x: 3.5, y: 78.3, w: 14.8, r: 1.3 }, m: { x: 96.4, y: 68.2, w: 32.0, r: -6.8 } },
  { kind: "img", src: "fl2.webp", iw: 440, ih: 248, d: { x: 17.2, y: 78.2, w: 12.8, r: -2.6 }, m: { x: 31.6, y: 38.3, w: 29.8, r: -4.3 } },
  { kind: "img", src: "field-122334.webp", iw: 440, ih: 330, d: { x: 25.5, y: 78.6, w: 11.8, r: -6.1 }, m: { x: 30.1, y: 80.9, w: 28.5, r: 5.1 } },
  { kind: "img", src: "cux42.webp", iw: 440, ih: 311, d: { x: 39.7, y: 77.0, w: 11.8, r: -0.7 }, m: { x: 56.4, y: 77.8, w: 30.7, r: 2.6 } },
  { kind: "img", src: "su4.webp", iw: 440, ih: 273, d: { x: 52.7, y: 76.7, w: 14.8, r: 3.3 }, m: { x: 32.8, y: 17.9, w: 28.4, r: -4.0 } },
  { kind: "img", src: "hf8.webp", iw: 440, ih: 248, d: { x: 64.3, y: 79.9, w: 12.7, r: -5.8 }, m: { x: 84.7, y: 36.5, w: 27.8, r: 0.5 } },
  { kind: "img", src: "fl2.webp", iw: 440, ih: 248, d: { x: 78.7, y: 76.8, w: 14.5, r: 6.2 }, m: { x: 45.4, y: 28.6, w: 29.7, r: 0.3 } },
  { kind: "img", src: "field-131851.webp", iw: 330, ih: 440, d: { x: 89.3, y: 78.2, w: 11.6, r: 2.3 }, m: { x: 94.3, y: 91.3, w: 28.8, r: 2.4 } },
];

const FEATURED_LINKS: [string, string][] = [
  ["c1", "c2"], ["c2", "c3"], ["c1", "rs"], ["c2", "rs"], ["rs", "c4"], ["rs", "c5"], ["c3", "c5"], ["c4", "c5"],
];


/* Scroll choreography (0 → 1 across the pinned section) */
// One continuous camera move with overlapping phases — no holds, no hard cuts.
const T = {
  door: [0, 0.13],
  brandOut: [0.02, 0.1],
  word: [0.09, 0.2, 0.36, 0.5],
  camera: [0.06, 0.74],
  spot: [0.08, 0.3, 0.52, 0.74],
  tint: [0.1, 0.42, 0.74],
  silhouette: [0.06, 0.4, 0.56],
  strings: [0.16, 0.62],
  focus: [0.62, 0.78],
  interactive: 0.68,
  outro: [0.92, 1],
} as const;

const STATIC_P = 0.76;

/** Keyhole geometry (viewBox 0 0 100 160): head circle r=32 at (50,45), tapered stem to y=150. */
const KEYHOLE = {
  path: "M 38 74.66 A 32 32 0 1 1 62 74.66 L 72 150 L 28 150 Z",
  aspect: 1.6,
  hx: 0.5,
  hy: 45 / 160,
  r: 0.32,
};

/* ================================================================== */

export function InvestigationRoom({ continueTo = "bureau-hq" }: { continueTo?: string }) {
  const sectionRef = useRef<HTMLElement>(null);
  const stageRef = useRef<HTMLDivElement>(null);
  const wallRef = useRef<HTMLDivElement>(null);
  const reduce = !!useReducedMotion();
  const isMobile = useIsMobile();

  const { scrollYProgress } = useScroll({ target: sectionRef, offset: ["start start", "end end"] });

  // One JS-side progress value drives every layer, so all layers stay in lock-step.
  // Light, critically-damped smoothing: wheel/trackpad steps become one continuous move
  // without a floaty spring feel.
  // Phones and touch screens ("lite"): native touch scrolling is already smooth, so the
  // intro follows the finger directly and uses cheaper lighting and a transform-only keyhole.
  const [lite, setLite] = useState(false);
  useEffect(() => {
    const mq = window.matchMedia("(max-width: 767px), (pointer: coarse)");
    const on = () => setLite(mq.matches);
    on();
    mq.addEventListener("change", on);
    return () => mq.removeEventListener("change", on);
  }, []);
  const liteRef = useRef(false);
  liteRef.current = lite;

  const smooth = useSpring(scrollYProgress, { stiffness: 260, damping: 42, mass: 0.5, restDelta: 0.0002 });
  const p = useMotionValue(reduce ? STATIC_P : 0);
  useMotionValueEvent(smooth, "change", (v) => {
    if (!reduce && !liteRef.current) p.set(v);
  });
  useMotionValueEvent(scrollYProgress, "change", (v) => {
    if (!reduce && liteRef.current) p.set(v);
  });

  // The wall becomes clickable past a threshold. This flips a data attribute on the section,
  // never React state, so crossing it costs no re-render of the wall.
  const setLive = (on: boolean) => {
    const el = sectionRef.current;
    if (!el) return;
    if (on) el.dataset.live = "";
    else delete el.dataset.live;
  };
  useMotionValueEvent(p, "change", (v) => setLive(reduce || v >= T.interactive));

  /* ---------- sizes ---------- */
  const [stage, setStage] = useState({ w: 0, h: 0 });
  const [wall, setWall] = useState({ w: 0, h: 0 });
  useEffect(() => {
    const s = stageRef.current;
    const w = wallRef.current;
    if (!s || !w) return;
    const ro = new ResizeObserver(() => {
      setStage({ w: s.offsetWidth, h: s.offsetHeight });
      setWall({ w: w.offsetWidth, h: w.offsetHeight });
    });
    ro.observe(s);
    ro.observe(w);
    return () => ro.disconnect();
  }, []);

  useEffect(() => {
    p.set(reduce ? STATIC_P : scrollYProgress.get());
    setLive(reduce || p.get() >= T.interactive);
  }, [reduce, p, scrollYProgress]);

  /* ---------- keyhole portal (mask grows from the keyhole until it fills the frame) ---------- */
  const sceneRef = useRef<HTMLDivElement>(null);
  const doorRef = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const el = sceneRef.current;
    if (!el) return;
    const door = doorRef.current;
    if (lite && door && stage.w) {
      // static keyhole hole in the door; only its transform changes while scrolling
      const kw = Math.min(104, Math.max(70, stage.w * 0.065));
      const kh = kw * KEYHOLE.aspect;
      const cx = stage.w / 2;
      const cy = stage.h * 0.4;
      door.style.setProperty("--kh-size", `${kw}px ${kh}px`);
      door.style.setProperty("--kh-pos", `${cx - kw * KEYHOLE.hx}px ${cy - kh * KEYHOLE.hy}px`);
      door.style.transformOrigin = `${cx}px ${cy}px`;
    }
    const update = (v: number) => {
      if (lite && door) {
        el.classList.add("ir-scene--open");
        if (reduce || !stage.w) {
          door.style.display = reduce ? "none" : "";
          return;
        }
        const t = Math.min(1, Math.max(0, (v - T.door[0]) / (T.door[1] - T.door[0])));
        const e = t * t * (3 - 2 * t);
        const kw = Math.min(104, Math.max(70, stage.w * 0.065));
        const full = (Math.hypot(stage.w / 2, stage.h * 0.6) * 1.08) / KEYHOLE.r;
        const sc = Math.pow(full / kw, e);
        door.style.transform = `scale(${sc})`;
        door.style.opacity = String(e > 0.85 ? Math.max(0, (1 - e) / 0.15) : 1);
        door.style.visibility = e >= 1 ? "hidden" : "visible";
        return;
      }
      if (reduce) {
        el.style.setProperty("--kh-size", "none");
        el.classList.add("ir-scene--open");
        return;
      }
      if (!stage.w) return;
      const t = Math.min(1, Math.max(0, (v - T.door[0]) / (T.door[1] - T.door[0])));
      const e = t * t * (3 - 2 * t); // smoothstep
      const kw = Math.min(104, Math.max(70, stage.w * 0.065));
      const cx = stage.w / 2;
      const cy = stage.h * 0.4;
      const diag = Math.hypot(stage.w / 2, stage.h * 0.6);
      const full = (diag * 1.08) / KEYHOLE.r;
      const w = kw * Math.pow(full / kw, e);
      const h = w * KEYHOLE.aspect;
      el.classList.toggle("ir-scene--open", e >= 1);
      el.style.setProperty("--kh-size", `${w}px ${h}px`);
      el.style.setProperty("--kh-pos", `${cx - w * KEYHOLE.hx}px ${cy - h * KEYHOLE.hy}px`);
    };
    update(p.get());
    return p.on("change", update);
  }, [p, stage, reduce, lite]);

  const brandOpacity = useTransform(p, [T.brandOut[0], T.brandOut[1]], [1, 0]);
  const brandY = useTransform(p, [0, T.brandOut[1]], ["0px", "28px"]);

  /* ---------- camera ---------- */
  // eased pull-back: fast at first, settling gently onto the full wall
  const wallScale = useTransform(
    p,
    [0, T.camera[0], 0.2, 0.36, 0.52, 0.64, T.camera[1], T.outro[0], 1],
    [2.75, 2.7, 2.25, 1.72, 1.32, 1.1, 1, 1, 1.04],
  );

  /* ---------- light ---------- */
  const spotR = useTransform(p, [0, T.spot[0], T.spot[1], T.spot[2], T.spot[3]], [
    "18vmin", "20vmin", "36vmin", "62vmin", "135vmax",
  ]);
  const tint = useTransform(p, [0, T.tint[0], T.tint[1], T.tint[2], T.outro[0], 1], [0.9, 0.88, 0.55, 0.14, 0.14, 0.4]);
  const warm = useTransform(p, [T.tint[1], T.tint[2]], [0, 1]);
  const spotFade = useTransform(p, [T.spot[0], T.spot[3]], [1, 0]);

  /* ---------- foreground ---------- */
  const wordOpacity = useTransform(p, [...T.word], [0, 0.88, 0.88, 0]);
  const wordScale = useTransform(p, [T.word[0], T.word[3]], [1.18, 0.96]);
  const silScale = useTransform(p, [0, T.camera[0], T.silhouette[2]], [1.22, 1.2, 1.04]);
  const silOpacity = useTransform(p, [T.silhouette[1], T.silhouette[2]], [1, 0]);
  const dim = useTransform(p, [T.focus[0], T.focus[1]], [0, 0.5]);
  const captionOpacity = useTransform(p, [T.focus[0] + 0.03, T.focus[1]], [0, 1]);
  const cueOpacity = useTransform(p, [0, 0.05], [1, 0]);

  /** Keyboard users: tabbing into the wall jumps straight to the revealed state. */
  const revealForFocus = () => {
    if (reduce || p.get() >= T.interactive) return;
    const el = sectionRef.current;
    if (!el) return;
    const top = el.getBoundingClientRect().top + window.scrollY;
    window.scrollTo({ top: top + (el.offsetHeight - window.innerHeight) * 0.78, behavior: "auto" });
  };

  const skip = () => {
    document.getElementById(continueTo)?.scrollIntoView({ behavior: reduce ? "auto" : "smooth" });
  };

  return (
    <>
      <section
        ref={sectionRef}
        aria-label="Design Investigation Bureau — evidence wall"
        className={`ir-root ${lite ? "ir-root--lite" : ""} ${reduce ? "ir-root--static" : "h-[300vh] md:h-[520vh]"}`}
      >
        <div ref={stageRef} className={reduce ? "ir-stage relative" : "ir-stage sticky top-0"}>
          {/* Phones: the dark door with a keyhole cut out, scaled with transform only */}
          {lite && !reduce && <div ref={doorRef} className="ir-door" aria-hidden />}
          {/* ---------- Layer 0 — paper threshold (before the door opens) ---------- */}
          {!reduce && (
            <motion.div className="ir-threshold" style={{ opacity: brandOpacity, y: brandY }}>
              <p className="ir-threshold__name">Design Investigation Bureau</p>
              <p className="type-typewriter ir-threshold__sub">Case files of Gauri Joshi · UX Designer</p>
            </motion.div>
          )}

          {/* ---------- Keyhole portal: glow + rim around the aperture ---------- */}
          {!reduce && (
            <motion.div className="ir-portal" style={{ opacity: brandOpacity }} aria-hidden>
              <svg className="ir-portal__keyhole" viewBox="-6 -6 112 172">
                <path className="ir-portal__glow" d={KEYHOLE.path} />
                <path className="ir-portal__rim" d={KEYHOLE.path} />
              </svg>
            </motion.div>
          )}

          {/* ---------- The room, revealed through the keyhole ---------- */}
          <div ref={sceneRef} className={`ir-scene ${reduce ? "ir-scene--open" : ""}`}>
            <div className="ir-room" aria-hidden />

            {/* Evidence wall — camera target */}
            <motion.div ref={wallRef} className="ir-wall" style={{ scale: reduce ? 1 : wallScale }}>
              <img
                src={INTRO_ASSETS.wall}
                alt=""
                aria-hidden
                className="ir-wall__surface"
                width={1600}
                height={1000}
                decoding="async"
              />

              <div className="ir-filler" aria-hidden>
                {FILLER.map((f, i) => (
                  <FillerPiece key={i} f={f} />
                ))}
              </div>

              <motion.div className="ir-dim" style={{ opacity: reduce ? 0.58 : dim }} aria-hidden />

              <Strings p={p} size={wall} mobile={isMobile} reduce={reduce} />

              <ul className="ir-featured" aria-label="Case files">
                {FEATURED.map((f) => (
                  <FeaturedPiece key={f.id} f={f} onFocus={revealForFocus} />
                ))}
              </ul>

              <Pins size={wall} mobile={isMobile} />
            </motion.div>

            {/* Lighting */}
            <motion.div className="ir-tint" style={{ opacity: tint }} aria-hidden />
            <motion.div
              className="ir-spot"
              style={
                (lite
                  ? { "--spot-r": "40vmin", opacity: reduce ? 0 : spotFade }
                  : { "--spot-r": reduce ? "135vmax" : spotR }) as unknown as CSSProperties
              }
              aria-hidden
            />
            <motion.div className="ir-warm" style={{ opacity: reduce ? 1 : warm }} aria-hidden />

            {/* Editorial word behind the investigator */}
            {!reduce && (
              <motion.p className="ir-word" style={{ opacity: wordOpacity, scale: wordScale }} aria-hidden>
                Evidence
              </motion.p>
            )}

            {/* Investigator silhouette */}
            {!reduce && (
              <motion.div className="ir-silhouette" style={{ scale: silScale, opacity: silOpacity }} aria-hidden>
                <img src={INTRO_ASSETS.silhouette} alt="" width={400} height={900} decoding="async" />
              </motion.div>
            )}

            {/* Chrome */}
            <div className="ir-topbar">
              <span className="ir-topbar__brand">
                <Fingerprint className="h-4 w-4 text-gold" strokeWidth={1.4} aria-hidden />
                <span className="type-serif italic">Gauri Joshi</span>
              </span>
              <button type="button" onClick={skip} className="ir-skip type-typewriter">
                {reduce ? "Continue to HQ" : "Skip intro"} <ArrowDown className="h-3 w-3" aria-hidden />
              </button>
            </div>

            <motion.div className="ir-caption" style={{ opacity: reduce ? 1 : captionOpacity }}>
              <div>
                <p className="type-typewriter ir-caption__eyebrow">Evidence wall · {cases.length} case files</p>
                <p className="ir-caption__text">
                  UX case files from a designer who investigates every user problem{" "}
                  <span className="italic">like a mystery.</span>
                </p>
              </div>
              <p className="type-typewriter ir-caption__hint">Select a case file to open it</p>
            </motion.div>

            <div className="ir-grain" aria-hidden />
          </div>

          {!reduce && (
            <motion.button
              type="button"
              onClick={() => window.scrollBy({ top: window.innerHeight * 0.8, behavior: "smooth" })}
              className="ir-cue type-typewriter"
              style={{ opacity: cueOpacity }}
            >
              <span>Scroll to investigate</span>
              <span className="ir-cue__line" aria-hidden />
            </motion.button>
          )}
        </div>
      </section>

      {/* Transition band into the paper landing page */}
      <div className="ir-fade" aria-hidden />
    </>
  );
}

/* ================================================================== */

function spotVars(d: Spot, m: Spot): CSSProperties {
  return {
    "--x": `${d.x}%`,
    "--y": `${d.y}%`,
    "--w": `${d.w}%`,
    "--r": `${d.r}deg`,
    "--mx": `${m.x}%`,
    "--my": `${m.y}%`,
    "--mw": `${m.w}%`,
    "--mr": `${m.r}deg`,
  } as CSSProperties;
}

function FillerPiece({ f }: { f: Filler }) {
  if (f.kind === "img") {
    return (
      <div className="ir-scrap ir-scrap--img" style={spotVars(f.d, f.m)}>
        <img src={WALL_DIR + f.src} alt="" width={f.iw} height={f.ih} decoding="async" />
      </div>
    );
  }
  const c = allCases.find((x) => x.slug === f.slug);
  if (!c) return null;
  return (
    <div className="ir-scrap ir-scrap--slip" style={spotVars(f.d, f.m)}>
      <span className="type-typewriter ir-slip__ref">
        {f.field === "problem" ? "Problem" : "Insight"} · {c.no}
      </span>
      <span className="ir-slip__text">{c[f.field]}</span>
    </div>
  );
}

function FeaturedPiece({ f, onFocus }: { f: Featured; onFocus: () => void }) {
  if (f.kind === "research") {
    return (
      <li className="ir-piece" style={spotVars(f.d, f.m)}>
        <figure className="ir-card ir-card--static ir-card--research">
          <div className="ir-photo ir-photo--print">
            <img
              src="/images/intro/anatomy-of-confusion.webp"
              alt="Research collage: The Anatomy of Confusion"
              width={900}
              height={600}
              decoding="async"
            />
          </div>
          <figcaption className="ir-tag ir-tag--muted">
            <span className="type-typewriter ir-tag__no">Field research</span>
            <span className="ir-tag__title">The Anatomy of Confusion</span>
          </figcaption>
        </figure>
      </li>
    );
  }
  const c: CaseFile | undefined = cases.find((x) => x.slug === f.slug);
  if (!c) return null;
  const v = CASE_VISUALS[c.slug];
  return (
    <li className="ir-piece" style={spotVars(f.d, f.m)}>
      <Link
        to="/cases/$slug"
        params={{ slug: c.slug }}
        onFocus={onFocus}
        className="ir-card"
        aria-label={`Case ${c.no}: ${c.title}`}
      >
        {v ? (
          <div className={`ir-photo ir-photo--${v.look}`}>
            <img src={v.src} alt="" width={v.w} height={v.h} decoding="async" />
          </div>
        ) : (
          <CaseSheet c={c} />
        )}
        <span className="ir-tag">
          <span className="type-typewriter ir-tag__no">Case {c.no}</span>
          <span className="ir-tag__title">{c.title}</span>
        </span>
      </Link>
    </li>
  );
}

/**
 * Typed case sheet for files without a project visual. TradeWise carries the
 * Circumplex Model of Affect it is built on; an open investigation carries its
 * status stamp instead of invented screens.
 */
function CaseSheet({ c }: { c: CaseFile }) {
  const open = c.status === "Investigation in Progress";
  return (
    <div className={`ir-sheet ${open ? "ir-sheet--open" : "ir-sheet--ledger"}`}>
      <span className="type-typewriter ir-sheet__no">Case file No. {c.no}</span>
      <span className="type-typewriter ir-sheet__kicker">{c.kicker}</span>
      {c.slug === "tradewise" ? (
        <svg className="ir-sheet__model" viewBox="0 0 200 120" aria-hidden>
          <line x1="100" y1="6" x2="100" y2="114" />
          <line x1="20" y1="60" x2="180" y2="60" />
          <circle cx="100" cy="60" r="44" />
          <text x="100" y="4">AROUSAL</text>
          <text x="186" y="63" textAnchor="start">+</text>
          <text x="14" y="63" textAnchor="end">−</text>
          <text x="100" y="120">VALENCE</text>
        </svg>
      ) : (
        <span className="ir-sheet__brief">{c.brief}</span>
      )}
      <span className="type-typewriter ir-sheet__stamp">{open ? "Investigation in progress" : c.status}</span>
    </div>
  );
}

/* ================================================================== */
/*  Strings + pins                                                     */
/* ================================================================== */

type Pt = { x: number; y: number };

const PIN_PX = 7; // pin sits just inside the print's top border

/**
 * One pin per foreground case file (top-centre), plus a small set of background
 * documents that are actually part of the string network. Background pins are only
 * placed on documents that are not covered by a case file.
 */
function useBoard(size: { w: number; h: number }, mobile: boolean) {
  return useMemo(() => {
    if (!size.w || !size.h) return null;
    const spot = (s: { d: Spot; m: Spot }) => (mobile ? s.m : s.d);
    const tagH = mobile ? 34 : 50;

    const rects = FEATURED.map((f) => {
      const s = spot(f);
      const w = (s.w / 100) * size.w;
      const v = f.kind === "case" ? (CASE_VISUALS[f.slug] ?? { w: 100, h: 70 }) : { w: 900, h: 600 };
      const h = (v ? (w * v.h) / v.w : w * 0.66) + tagH;
      const x = (s.x / 100) * size.w;
      const y = (s.y / 100) * size.h;
      return { id: f.id, pin: { x, y: y + PIN_PX }, x0: x - w / 2 - 14, x1: x + w / 2 + 14, y0: y - 14, y1: y + h + 14 };
    });
    const covered = (q: Pt) => rects.some((r) => q.x > r.x0 && q.x < r.x1 && q.y > r.y0 && q.y < r.y1);

    const fillerPins = FILLER.map((f) => {
      const s = spot(f);
      return { x: (s.x / 100) * size.w, y: (s.y / 100) * size.h + PIN_PX - 1 };
    });
    const inFrame = (q: Pt) => q.x > size.w * 0.03 && q.x < size.w * 0.97 && q.y > size.h * 0.05 && q.y < size.h * 0.9;
    const candidates = fillerPins.filter((q) => !covered(q) && inFrame(q));

    const chosen: Pt[] = [];
    const take = (q: Pt) => {
      if (!chosen.includes(q)) chosen.push(q);
      return q;
    };
    const lines: [Pt, Pt][] = [];
    const featuredPin = new Map(rects.map((r) => [r.id, r.pin]));

    // each case file → its nearest free background document
    rects.forEach((r) => {
      const near = candidates
        .filter((c) => !chosen.includes(c))
        .map((c) => ({ c, d: Math.hypot(c.x - r.pin.x, c.y - r.pin.y) }))
        .sort((a, b) => a.d - b.d)[0];
      if (near) lines.push([r.pin, take(near.c)]);
    });
    // case chain
    FEATURED_LINKS.forEach(([a, b]) => lines.push([featuredPin.get(a)!, featuredPin.get(b)!]));

    const curve = ([A, B]: [Pt, Pt]) => {
      const dist = Math.hypot(B.x - A.x, B.y - A.y);
      return `M ${A.x.toFixed(1)} ${A.y.toFixed(1)} Q ${((A.x + B.x) / 2).toFixed(1)} ${((A.y + B.y) / 2 + 6 + dist * 0.05).toFixed(1)} ${B.x.toFixed(1)} ${B.y.toFixed(1)}`;
    };
    return {
      paths: lines.map(curve),
      backgroundPins: chosen,
      foregroundPins: rects.map((r) => r.pin),
    };
  }, [size.w, size.h, mobile]);
}

function PinMark({ q, r, id }: { q: Pt; r: number; id: string }) {
  return (
    <g>
      <ellipse cx={q.x + 1.6} cy={q.y + 3.2} rx={r * 0.95} ry={r * 0.75} fill="rgba(0,0,0,0.45)" />
      <circle cx={q.x} cy={q.y} r={r} fill={`url(#${id})`} />
      <circle cx={q.x - r * 0.35} cy={q.y - r * 0.4} r={r * 0.28} fill="rgba(255,255,255,0.55)" />
    </g>
  );
}

function PinGradient({ id }: { id: string }) {
  return (
    <defs>
      <radialGradient id={id} cx="35%" cy="30%" r="70%">
        <stop offset="0" stopColor="#e2766a" />
        <stop offset="0.55" stopColor="#8e2a22" />
        <stop offset="1" stopColor="#3b0f0c" />
      </radialGradient>
    </defs>
  );
}

/** Strings + background pins — drawn beneath the case files. */
function Strings({
  p,
  size,
  mobile,
  reduce,
}: {
  p: MotionValue<number>;
  size: { w: number; h: number };
  mobile: boolean;
  reduce: boolean;
}) {
  const board = useBoard(size, mobile);
  if (!board) return null;
  const n = board.paths.length;
  return (
    <svg className="ir-strings" viewBox={`0 0 ${size.w} ${size.h}`} aria-hidden>
      <PinGradient id="ir-pin-bg" />
      {board.paths.map((d, i) => (
        <Thread
          key={`${mobile}-${i}`}
          d={d}
          p={p}
          from={T.strings[0] + (i / n) * (T.strings[1] - T.strings[0] - 0.12)}
          reduce={reduce}
        />
      ))}
      {board.backgroundPins.map((q, i) => (
        <PinMark key={i} q={q} r={mobile ? 3.4 : 4.6} id="ir-pin-bg" />
      ))}
    </svg>
  );
}

function Thread({ d, p, from, reduce }: { d: string; p: MotionValue<number>; from: number; reduce: boolean }) {
  const len = useTransform(p, [from, from + 0.12], [0, 1]);
  const v = reduce ? 1 : len;
  return (
    <>
      <motion.path d={d} className="ir-thread-shadow" style={{ pathLength: v }} />
      <motion.path d={d} className="ir-thread" style={{ pathLength: v }} />
    </>
  );
}

/** Exactly one pin per foreground case file, above the prints. */
function Pins({ size, mobile }: { size: { w: number; h: number }; mobile: boolean }) {
  const board = useBoard(size, mobile);
  if (!board) return null;
  return (
    <svg className="ir-pins" viewBox={`0 0 ${size.w} ${size.h}`} aria-hidden>
      <PinGradient id="ir-pin-fg" />
      {board.foregroundPins.map((q, i) => (
        <PinMark key={i} q={q} r={mobile ? 4 : 5.6} id="ir-pin-fg" />
      ))}
    </svg>
  );
}
