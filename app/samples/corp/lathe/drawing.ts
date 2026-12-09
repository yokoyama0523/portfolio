import { type Dimension, drawingOf, LENGTH, type Part, type Point } from "./parts";
import { DRILL_POINT } from "./plan";
import type { Frame } from "./timeline";

export type Screen = { x: number; y: number };

export type DrawingInput = {
  frame: Frame;
  laser: { z: number; diameter: number; strength: number } | null;
  clock: number;
  project: (z: number, lift: number) => Screen;
};

const INK = {
  sky: "#8fb2ff",
  value: "rgba(255, 255, 255, 0.95)",
  halo: "rgba(10, 12, 16, 0.6)",
  shadow: "rgba(0, 0, 0, 0.75)",
};
const FAMILY = "'Zen Kaku Gothic New', 'Hiragino Sans', sans-serif";
const NARROW = 861;
const CENTER = { from: -4, to: LENGTH + 6, dash: [18, 4, 3, 4] };
const HIDDEN = [5, 4];
const LABEL = { below: 5, above: 8, line: 15 };
const CUTTING = new Set(["rough", "groove", "drill", "finish"]);

const clamp = (x: number) => Math.min(1, Math.max(0, x));
const easeOut = (x: number) => 1 - (1 - x) ** 3;

const jitter = (seed: number, clock: number) => {
  const n = Math.sin(seed * 91.7 + Math.floor(clock * 24) * 12.9898) * 43758.5453;
  return n - Math.floor(n) - 0.5;
};

const settle = (target: number, k: number, seed: number, clock: number) =>
  k >= 1 ? target : target + jitter(seed, clock) * 0.09 * (1 - k) ** 2;

const nominalOf = (dimension: Dimension) =>
  dimension.kind === "diameter" ? dimension.radius * 2 : dimension.to - dimension.from;

export const createDrawing = (canvas: HTMLCanvasElement) => {
  const context = canvas.getContext("2d");
  if (!context) return null;
  const ctx = context;
  let width = 0;
  let height = 0;
  let ratio = 1;
  let part: Part | null = null;
  let outline: Point[] = [];
  let bore: Point[] = [];

  const font = (size: number) => {
    ctx.font = `500 ${size}px ${FAMILY}`;
  };

  const cellOf = (char: string, digit: number) =>
    char === "." || char === "," ? digit * 0.5 : digit;

  const tabular = (value: string, center: Screen) => {
    const digit = ctx.measureText("0").width;
    const chars = [...value];
    const total = chars.reduce((sum, char) => sum + cellOf(char, digit), 0);
    let x = center.x - total / 2;
    for (const char of chars) {
      const cell = cellOf(char, digit);
      ctx.fillText(char, x + cell / 2, center.y);
      x += cell;
    }
  };

  const label = (value: string, at: Screen, alpha: number, color: string) => {
    if (alpha <= 0) return;
    ctx.save();
    ctx.globalAlpha = alpha;
    ctx.shadowColor = INK.shadow;
    ctx.shadowBlur = 8;
    ctx.fillStyle = color;
    font(width < NARROW ? 11 : 12.5);
    ctx.textAlign = "center";
    ctx.textBaseline = "middle";
    tabular(value, at);
    ctx.restore();
  };

  const line = (a: Screen, b: Screen) => {
    ctx.beginPath();
    ctx.moveTo(a.x, a.y);
    ctx.lineTo(b.x, b.y);
    ctx.stroke();
  };

  const haloed = (draw: () => void) => {
    ctx.save();
    ctx.strokeStyle = INK.halo;
    ctx.lineWidth = 3.5;
    draw();
    ctx.restore();
    draw();
  };

  const toward = (a: Screen, b: Screen, k: number): Screen => ({
    x: a.x + (b.x - a.x) * k,
    y: a.y + (b.y - a.y) * k,
  });

  const arrow = (tip: Screen, from: Screen) => {
    const angle = Math.atan2(tip.y - from.y, tip.x - from.x);
    const size = 6;
    const spread = 0.42;
    line(tip, {
      x: tip.x - Math.cos(angle - spread) * size,
      y: tip.y - Math.sin(angle - spread) * size,
    });
    line(tip, {
      x: tip.x - Math.cos(angle + spread) * size,
      y: tip.y - Math.sin(angle + spread) * size,
    });
  };

  const polyline = (points: Screen[], k: number) => {
    if (k <= 0 || points.length < 2) return;
    const lengths = points.map((point, i) =>
      i === 0 ? 0 : Math.hypot(point.x - points[i - 1].x, point.y - points[i - 1].y),
    );
    const total = lengths.reduce((sum, value) => sum + value, 0);
    let left = total * k;
    ctx.beginPath();
    ctx.moveTo(points[0].x, points[0].y);
    for (let i = 1; i < points.length && left > 0; i += 1) {
      const step = Math.min(1, left / (lengths[i] || 1));
      const end = toward(points[i - 1], points[i], step);
      ctx.lineTo(end.x, end.y);
      left -= lengths[i];
    }
    ctx.stroke();
  };

  const drawOutline = (input: DrawingInput, k: number, alpha: number) => {
    if (!part || alpha <= 0) return;
    const { project } = input;
    const upper = outline.map((point) => project(point.z, point.r));
    const lower = outline.map((point) => project(point.z, -point.r));
    ctx.save();
    ctx.globalAlpha = alpha;
    ctx.strokeStyle = INK.sky;
    ctx.lineWidth = 1.25;
    ctx.lineJoin = "round";
    haloed(() => {
      polyline(upper, k);
      polyline(lower, k);
    });
    ctx.setLineDash(CENTER.dash);
    ctx.lineWidth = 1;
    polyline([project(CENTER.from, 0), project(CENTER.to, 0)], clamp(k * 1.6));
    ctx.setLineDash(HIDDEN);
    const boreK = clamp((k - 0.55) / 0.45);
    polyline(
      bore.map((point) => project(point.z, point.r)),
      boreK,
    );
    polyline(
      bore.map((point) => project(point.z, -point.r)),
      boreK,
    );
    ctx.restore();
  };

  const readings = (
    nominalText: string,
    measuredText: string,
    at: Screen,
    gap: number,
    nominal: number,
    measured: number,
  ) => {
    const shown = clamp(measured * 3);
    if (width < NARROW) {
      label(nominalText, at, clamp(nominal * 2) * (1 - shown), INK.sky);
      label(measuredText, at, shown, INK.value);
      return;
    }
    label(nominalText, at, clamp(nominal * 2), INK.sky);
    label(measuredText, { x: at.x, y: at.y + gap }, shown, INK.value);
  };

  const drawDimension = (
    input: DrawingInput,
    dimension: Dimension,
    index: number,
    nominal: number,
    measured: number,
  ) => {
    if (!part || nominal <= 0) return;
    const { project, clock } = input;
    const draw = easeOut(clamp(nominal / 0.7));
    const tips = clamp((nominal - 0.6) / 0.4);
    const reading = settle(nominalOf(dimension) + dimension.deviation, measured, index, clock);
    ctx.save();
    ctx.strokeStyle = INK.sky;
    ctx.lineWidth = 1.25;
    if (dimension.kind === "diameter") {
      const top = project(dimension.z, dimension.radius);
      const bottom = project(dimension.z, -dimension.radius);
      const middle = toward(top, bottom, 0.5);
      ctx.globalAlpha = clamp(nominal * 2);
      haloed(() => line(toward(middle, top, draw), toward(middle, bottom, draw)));
      ctx.globalAlpha = tips;
      haloed(() => {
        arrow(top, middle);
        arrow(bottom, middle);
      });
      ctx.restore();
      const head = project(dimension.z, -(dimension.radius + LABEL.below));
      readings(
        `φ${nominalOf(dimension).toFixed(3)}`,
        `φ${reading.toFixed(3)}`,
        head,
        LABEL.line,
        nominal,
        measured,
      );
      return;
    }
    const compact = width < NARROW;
    const reach = compact ? -(part.stock + LABEL.below + 4) : part.stock + LABEL.above;
    const lift = Math.sign(reach);
    const fromEdge = project(dimension.from, lift * (part.stock + 1.5));
    const toEdge = project(dimension.to, lift * (part.outline[part.outline.length - 1][1] + 1.5));
    const start = project(dimension.from, reach);
    const end = project(dimension.to, reach);
    ctx.globalAlpha = clamp(nominal * 2);
    line(fromEdge, toward(fromEdge, project(dimension.from, reach + lift * 3), draw));
    line(toEdge, toward(toEdge, project(dimension.to, reach + lift * 3), draw));
    const middle = toward(start, end, 0.5);
    line(toward(middle, start, draw), toward(middle, end, draw));
    ctx.globalAlpha = tips;
    arrow(start, middle);
    arrow(end, middle);
    ctx.restore();
    const head = project((dimension.from + dimension.to) / 2, reach);
    readings(
      nominalOf(dimension).toFixed(3),
      reading.toFixed(3),
      compact
        ? { x: head.x, y: head.y + LABEL.line - 3 }
        : { x: head.x, y: head.y - LABEL.line * 2 },
      LABEL.line,
      nominal,
      measured,
    );
  };

  const drawLaser = (input: DrawingInput) => {
    const { laser, project, clock } = input;
    if (!part || !laser || laser.strength <= 0.01) return;
    const radius = laser.diameter / 2;
    ctx.save();
    ctx.globalAlpha = laser.strength;
    ctx.strokeStyle = INK.sky;
    ctx.lineWidth = 1;
    const foot = project(laser.z, radius + 1.5);
    const head = project(laser.z, part.stock + 6);
    line(foot, head);
    ctx.restore();
    const reading = laser.diameter + jitter(7, clock) * 0.002;
    label(`φ${reading.toFixed(3)}`, { x: head.x, y: head.y - 10 }, laser.strength, INK.value);
  };

  const sweptAt = (frame: Frame, z: number) => {
    if (frame.step === null) return 1;
    if (frame.sweep === null) return 0;
    const crossing = (LENGTH + 1 - z) / (LENGTH + 2);
    return clamp((frame.sweep - crossing) / 0.18);
  };

  const setPart = (next: Part) => {
    part = next;
    outline = drawingOf(next);
    const { radius, depth } = next.bore;
    bore = [
      { z: LENGTH, r: radius },
      { z: LENGTH - depth, r: radius },
      { z: LENGTH - depth - DRILL_POINT * radius, r: 0 },
    ];
  };

  const resize = (nextWidth: number, nextHeight: number, nextRatio: number) => {
    width = nextWidth;
    height = nextHeight;
    ratio = nextRatio;
    canvas.width = Math.max(1, Math.round(width * ratio));
    canvas.height = Math.max(1, Math.round(height * ratio));
  };

  const draw = (input: DrawingInput) => {
    ctx.setTransform(ratio, 0, 0, ratio, 0, 0);
    ctx.clearRect(0, 0, width, height);
    if (!part || width === 0 || height === 0) return;
    const { frame } = input;
    const sketching = frame.step === "drawing";
    const cutting = frame.step !== null && CUTTING.has(frame.step);
    const k = sketching ? frame.stepProgress : 1;
    drawOutline(input, easeOut(clamp(k / 0.6)), cutting ? 0.75 : sketching ? 1 : 0.85);
    part.dimensions.forEach((dimension, index) => {
      const length = dimension.kind === "length";
      const nominal = sketching
        ? clamp((k - 0.55 - index * 0.08) / 0.3)
        : cutting
          ? frame.step === "rough"
            ? 1 - clamp(frame.stepProgress / 0.12)
            : 0
          : frame.step === null
            ? 1
            : length
              ? clamp(frame.dims * 2.5)
              : clamp(frame.stepProgress / 0.12 - index * 0.3);
      const measured = length ? clamp((frame.dims - 0.3) / 0.7) : sweptAt(frame, dimension.z);
      drawDimension(input, dimension, index, nominal, measured);
    });
    drawLaser(input);
  };

  return { resize, setPart, draw };
};
