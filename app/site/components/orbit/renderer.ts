import { clamp, mix, TAU, type V3 } from "./math";
import {
  BLOOM_KINDS,
  bloomCount,
  bloomsReady,
  createLayout,
  DOT_COUNT,
  DOTS,
  FOCAL,
  KIND,
  KIND_SCALE,
  LOOP,
  layoutBlooms,
  prepareBlooms,
  SAKURA_SCALE,
} from "./scene";
import { CAPTION, dotAt, invertAt, LIFT, reveal, showsBlooms, stageAt, TAGLINE } from "./timeline";

const MAX_PIXEL_RATIO = 1.5;
const VIEW_SCALE = 0.42;
const NARROW_WIDTH = 640;
const NARROW_SAKURA_BOOST = 1.14;
const HEADER_RESERVE = 100;
const TEXT_CLEARANCE = 16;
const NEAR_CLIP = 0.2;
const MIN_SIZE = 0.0004;
const PERSPECTIVE_GROWTH = 1.2;
const MAX_RADIUS = 90;
const MIN_RADIUS = 0.35;
const MIN_ALPHA = 0.01;
const DEPTH_FADE = { curve: 1.5, focus: 4, far: 5, length: 2.5 };
const RING_STROKE = { min: 0.8, ratio: 0.12 };
const TARGET_CORE = 0.36;
const GLOW_ALPHA = 0.2;
const COVER_MARGIN = 4;
const TONE_EDGE = { x: 0.36, top: 48 };
const MIN_HOLE = 0.5;
const STILL_TIME = 2;
const MS_PER_SECOND = 1000;
const MIN_FRAME = 1 / 62;
const MAX_STEP = 0.1;
const START = 0;
const BLOOM_FROM = 0.5;
const IDLE_RESERVE = 1;
const SLICE_MS = 8;
const SLICE_GAP = 40;
const TRACK_MS = 1000;
const TRACK: Keyframe[] = [
  { transform: `translate3d(0, ${LIFT}%, 0)`, opacity: 0 },
  { transform: "translate3d(0, 0, 0)", opacity: 1 },
  { transform: `translate3d(0, ${-LIFT}%, 0)`, opacity: 0 },
];

type Colors = { ink: string; paper: string };
type Targets = {
  canvas: HTMLCanvasElement;
  words: (HTMLSpanElement | null)[];
  lines: (HTMLSpanElement | null)[];
  colors: Colors;
  onTone: (dark: boolean) => void;
  still: boolean;
};
type Item = { x: number; y: number; r: number; a: number; z: number; kind: number };

const depthAlpha = (s: number, dc: number) =>
  clamp(s ** (DEPTH_FADE.curve + DEPTH_FADE.focus * dc)) *
  clamp((DEPTH_FADE.far - s) / DEPTH_FADE.length);

const scrubber = (els: (HTMLSpanElement | null)[]) => {
  const tracks = els.map((el) => el?.animate(TRACK, { duration: TRACK_MS, fill: "both" }));
  for (const track of tracks) track?.pause();
  return {
    seek: (at: (w: number) => number) =>
      tracks.forEach((track, w) => {
        if (track) track.currentTime = at(w) * TRACK_MS;
      }),
    stop: () => {
      for (const track of tracks) track?.cancel();
    },
  };
};

export function startOrbit({ canvas, words, lines, colors, onTone, still }: Targets) {
  const ctx = canvas.getContext("2d");
  if (!ctx) return () => {};
  const layout = createLayout();
  let W = 0;
  let H = 0;
  let unit = 1;

  const resize = () => {
    const dpr = Math.min(window.devicePixelRatio || 1, MAX_PIXEL_RATIO);
    const { width, height } = canvas.getBoundingClientRect();
    W = width;
    H = height;
    unit = Math.min(width, height) * VIEW_SCALE;
    layout.scale = width < NARROW_WIDTH ? SAKURA_SCALE * NARROW_SAKURA_BOOST : SAKURA_SCALE;
    layout.viewX = width / 2 / unit;
    layout.viewY = height / 2 / unit;
    const text = lines[0]?.parentElement?.parentElement?.getBoundingClientRect();
    layout.clearX = text ? (text.width / 2 + TEXT_CLEARANCE) / unit : 0;
    layout.clearY = text ? (text.height / 2 + TEXT_CLEARANCE) / unit : 0;
    layoutBlooms(layout, HEADER_RESERVE / unit);
    canvas.width = Math.round(width * dpr);
    canvas.height = Math.round(height * dpr);
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  };
  resize();
  const ro = new ResizeObserver(resize);
  ro.observe(canvas);
  document.fonts?.ready.then(resize);

  const project = (p: V3) => {
    const d = FOCAL + p[2];
    if (d < NEAR_CLIP) return null;
    const s = FOCAL / d;
    return { x: W / 2 + p[0] * s * unit, y: H / 2 + p[1] * s * unit, s };
  };

  const items: Item[] = [];
  const collect = (t: number) => {
    items.length = 0;
    const st = stageAt(t);
    const blooms = showsBlooms(st);
    if (blooms && !bloomsReady()) prepareBlooms(() => Number.POSITIVE_INFINITY);
    const count = blooms ? Math.max(DOT_COUNT, bloomCount()) : DOT_COUNT;
    for (let i = 0; i < count; i++) {
      const d = dotAt(st, i, t, layout);
      if (d.sz <= MIN_SIZE) continue;
      const pt = project(d.p);
      if (!pt) continue;
      const bloom = d.bloom ?? 0;
      const base = DOTS[i % DOT_COUNT];
      const kind = bloom > BLOOM_FROM ? (BLOOM_KINDS[i] ?? KIND.solid) : base.kind;
      const r = Math.min(
        d.sz *
          pt.s ** (1 + PERSPECTIVE_GROWTH * d.dc) *
          unit *
          mix(KIND_SCALE[base.kind], 1, bloom),
        MAX_RADIUS,
      );
      const a = depthAlpha(pt.s, d.dc);
      if (r < MIN_RADIUS || a < MIN_ALPHA) continue;
      if (pt.x < -r || pt.x > W + r || pt.y < -r || pt.y > H + r) continue;
      items.push({ x: pt.x, y: pt.y, r, a, z: d.p[2], kind });
    }
    items.sort((a, b) => b.z - a.z);
  };

  const draw = (color: string) => {
    ctx.fillStyle = color;
    ctx.strokeStyle = color;
    for (const d of items) {
      ctx.beginPath();
      ctx.arc(d.x, d.y, d.r, 0, TAU);
      if (d.kind === KIND.ring || d.kind === KIND.target) {
        ctx.globalAlpha = d.a;
        ctx.lineWidth = Math.max(RING_STROKE.min, d.r * RING_STROKE.ratio);
        ctx.stroke();
        if (d.kind === KIND.target) {
          ctx.beginPath();
          ctx.arc(d.x, d.y, d.r * TARGET_CORE, 0, TAU);
          ctx.fill();
        }
      } else {
        ctx.globalAlpha = d.kind === KIND.glow ? d.a * GLOW_ALPHA : d.a;
        ctx.fill();
      }
    }
    ctx.globalAlpha = 1;
  };

  let dark: boolean | null = null;
  const setTone = (next: boolean) => {
    if (next === dark) return;
    dark = next;
    onTone(next);
  };

  const caption = scrubber(words);
  const tagline = scrubber(lines);

  const frame = (t: number) => {
    caption.seek((w) => reveal(CAPTION, t, w));
    tagline.seek((w) => reveal(TAGLINE, t, w));
    const full = Math.hypot(W, H) / 2 + COVER_MARGIN;
    const edge = Math.hypot(W * TONE_EDGE.x, H / 2 - TONE_EDGE.top);
    const state = invertAt(t, unit, full);
    setTone(state.dark ? state.hole < edge : state.hole >= edge);
    const outer = state.dark ? colors.ink : colors.paper;
    const inner = state.dark ? colors.paper : colors.ink;
    collect(t);
    ctx.fillStyle = outer;
    ctx.fillRect(0, 0, W, H);
    draw(inner);
    if (state.hole > MIN_HOLE) {
      ctx.save();
      ctx.beginPath();
      ctx.arc(W / 2, H / 2, Math.min(state.hole, full), 0, TAU);
      ctx.fillStyle = inner;
      ctx.fill();
      ctx.clip();
      draw(outer);
      ctx.restore();
    }
  };

  if (still) {
    frame(STILL_TIME);
    return () => {
      ro.disconnect();
      caption.stop();
      tagline.stop();
    };
  }

  let cancelPrepare = () => {};
  const schedulePrepare = () => {
    if (bloomsReady()) return;
    if (typeof window.requestIdleCallback === "function") {
      const id = window.requestIdleCallback((deadline) => {
        prepareBlooms(() => deadline.timeRemaining() - IDLE_RESERVE);
        schedulePrepare();
      });
      cancelPrepare = () => window.cancelIdleCallback(id);
      return;
    }
    const id = window.setTimeout(() => {
      const start = performance.now();
      prepareBlooms(() => SLICE_MS - (performance.now() - start));
      schedulePrepare();
    }, SLICE_GAP);
    cancelPrepare = () => window.clearTimeout(id);
  };
  schedulePrepare();

  let raf = 0;
  let visible = false;
  let last = 0;
  let t = START;
  const loop = (now: number) => {
    raf = requestAnimationFrame(loop);
    const dt = (now - last) / MS_PER_SECOND;
    if (dt < MIN_FRAME) return;
    last = now;
    t = (t + Math.min(dt, MAX_STEP)) % LOOP;
    frame(t);
  };
  const run = () => {
    const on = visible && !document.hidden;
    if (on && !raf) {
      last = performance.now();
      raf = requestAnimationFrame(loop);
    } else if (!on && raf) {
      cancelAnimationFrame(raf);
      raf = 0;
      setTone(false);
    }
  };
  const io = new IntersectionObserver(([e]) => {
    visible = e.isIntersecting;
    run();
  });
  io.observe(canvas);
  document.addEventListener("visibilitychange", run);
  return () => {
    cancelAnimationFrame(raf);
    cancelPrepare();
    io.disconnect();
    ro.disconnect();
    document.removeEventListener("visibilitychange", run);
    caption.stop();
    tagline.stop();
    setTone(false);
  };
}
