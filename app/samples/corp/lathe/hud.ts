import type { LatheText } from "../content/lathe";
import type { Look } from "./looks";
import { dimensions, finalRadius, PART, roughCount } from "./part";
import type { Frame } from "./timeline";

export type Point = { x: number; y: number };

export type HudInput = {
  frame: Frame;
  look: Look;
  material: string;
  laser: { z: number; diameter: number; strength: number } | null;
  verdict: number;
  clock: number;
  project: (z: number, lift: number) => Point;
};

const INK = {
  value: "rgba(255, 255, 255, 0.94)",
  label: "rgba(255, 255, 255, 0.56)",
  dim: "rgba(255, 255, 255, 0.34)",
  rule: "rgba(255, 255, 255, 0.14)",
  sky: "#8fb2ff",
  shadow: "rgba(0, 0, 0, 0.7)",
  halo: "rgba(10, 12, 16, 0.55)",
};
const FAMILY = "'Zen Kaku Gothic New', 'Hiragino Sans', sans-serif";
const NARROW = 861;
const HEADER = 70;
const PANEL = { width: 236, row: 26, top: 40, unit: 54 };
const STRIP = { top: 16, gap: 18 };

const clamp = (x: number) => Math.min(1, Math.max(0, x));
const gutterOf = (width: number) => Math.min(80, Math.max(20, width * 0.05));
const grouped = new Intl.NumberFormat("en-US");

const jitter = (seed: number, clock: number) => {
  const n = Math.sin(seed * 91.7 + Math.floor(clock * 24) * 12.9898) * 43758.5453;
  return n - Math.floor(n) - 0.5;
};

const settle = (target: number, k: number, seed: number, clock: number) =>
  k >= 1 ? target : target + jitter(seed, clock) * 0.09 * (1 - k) ** 2;

const signed = (value: number) => `${value < 0 ? "-" : ""}${Math.abs(value).toFixed(3)}`;

export const createHud = (canvas: HTMLCanvasElement, text: LatheText) => {
  const context = canvas.getContext("2d");
  if (!context) return null;
  const ctx = context;
  let width = 0;
  let height = 0;
  let ratio = 1;

  const font = (size: number, weight = 500) => {
    ctx.font = `${weight} ${size}px ${FAMILY}`;
  };

  const cellOf = (char: string, digit: number) =>
    char === "." || char === "," ? digit * 0.5 : digit;

  const tabular = (value: string, right: number, y: number) => {
    const digit = ctx.measureText("0").width;
    const chars = [...value];
    const total = chars.reduce((sum, char) => sum + cellOf(char, digit), 0);
    let x = right - total;
    const align = ctx.textAlign;
    ctx.textAlign = "center";
    for (const char of chars) {
      const cell = cellOf(char, digit);
      ctx.fillText(char, x + cell / 2, y);
      x += cell;
    }
    ctx.textAlign = align;
    return total;
  };

  const line = (a: Point, b: Point) => {
    ctx.beginPath();
    ctx.moveTo(a.x, a.y);
    ctx.lineTo(b.x, b.y);
    ctx.stroke();
  };

  const haloed = (draw: () => void) => {
    ctx.save();
    ctx.strokeStyle = INK.halo;
    ctx.lineWidth = 3;
    draw();
    ctx.restore();
    draw();
  };

  const toward = (a: Point, b: Point, k: number): Point => ({
    x: a.x + (b.x - a.x) * k,
    y: a.y + (b.y - a.y) * k,
  });

  const arrow = (tip: Point, from: Point) => {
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

  const label = (value: string, at: Point, alpha: number, align: CanvasTextAlign) => {
    ctx.save();
    ctx.globalAlpha = alpha;
    ctx.shadowColor = INK.shadow;
    ctx.shadowBlur = 8;
    ctx.fillStyle = INK.value;
    font(width < NARROW ? 11 : 12.5);
    ctx.textAlign = align;
    ctx.textBaseline = "middle";
    const digit = ctx.measureText("0").width;
    const chars = [...value];
    const total = chars.reduce((sum, char) => sum + cellOf(char, digit), 0);
    const right = align === "center" ? at.x + total / 2 : align === "left" ? at.x + total : at.x;
    tabular(value, right, at.y);
    ctx.restore();
  };

  const drawDimensions = (input: HudInput) => {
    const { frame, project, clock } = input;
    if (frame.dims <= 0) return;
    ctx.save();
    ctx.strokeStyle = INK.sky;
    ctx.lineWidth = 1.25;
    dimensions.forEach((dimension, index) => {
      const k = clamp((frame.dims - index * 0.2) / 0.6);
      if (k <= 0) return;
      const extend = clamp(k / 0.35);
      const draw = clamp((k - 0.2) / 0.45);
      const tips = clamp((k - 0.55) / 0.15);
      const value = clamp((k - 0.3) / 0.7);
      if (dimension.kind === "diameter") {
        const top = project(dimension.z, dimension.radius);
        const bottom = project(dimension.z, -dimension.radius);
        const middle = toward(top, bottom, 0.5);
        ctx.globalAlpha = 1;
        haloed(() => line(toward(middle, top, draw), toward(middle, bottom, draw)));
        ctx.globalAlpha = tips;
        haloed(() => {
          arrow(top, middle);
          arrow(bottom, middle);
        });
        const reading = settle(dimension.radius * 2 + dimension.deviation, value, index, clock);
        label(
          `φ${reading.toFixed(3)}`,
          project(dimension.z, -(dimension.radius + 5)),
          clamp(value * 3),
          "center",
        );
        return;
      }
      const reach = PART.stock + 9;
      const startEdge = project(dimension.from, -(finalRadius(dimension.from) + 1.5));
      const endEdge = project(dimension.to, -(finalRadius(dimension.to) + 1.5));
      const start = project(dimension.from, -reach);
      const end = project(dimension.to, -reach);
      ctx.globalAlpha = 1;
      line(startEdge, toward(startEdge, project(dimension.from, -(reach + 3)), extend));
      line(endEdge, toward(endEdge, project(dimension.to, -(reach + 3)), extend));
      const middle = toward(start, end, 0.5);
      line(toward(middle, start, draw), toward(middle, end, draw));
      ctx.globalAlpha = tips;
      arrow(start, middle);
      arrow(end, middle);
      const reading = settle(
        dimension.to - dimension.from + dimension.deviation,
        value,
        index,
        clock,
      );
      label(
        reading.toFixed(3),
        project((dimension.from + dimension.to) / 2, -(reach + 7)),
        clamp(value * 3),
        "center",
      );
    });
    ctx.restore();
  };

  const drawLaser = (input: HudInput) => {
    const { laser, project, clock } = input;
    if (!laser || laser.strength <= 0.01) return;
    const radius = laser.diameter / 2;
    ctx.save();
    ctx.globalAlpha = laser.strength;
    ctx.strokeStyle = INK.sky;
    ctx.lineWidth = 1;
    const foot = project(laser.z, -(radius + 1.5));
    const head = project(laser.z, -(PART.stock + 6));
    line(foot, head);
    ctx.restore();
    const reading = laser.diameter + jitter(7, clock) * 0.002;
    label(`φ${reading.toFixed(3)}`, { x: head.x, y: head.y + 12 }, laser.strength, "center");
  };

  const phaseOf = (frame: Frame) =>
    frame.phase === "rough"
      ? `${text.phases.rough} ${frame.roughIndex}/${roughCount}`
      : text.phases[frame.phase];

  const readings = (input: HudInput) => {
    const { frame, look } = input;
    return {
      phase: phaseOf(frame),
      spindle: grouped.format(Math.round((look.spindle * frame.spindle) / 10) * 10),
      feed: frame.cutting ? look.feed.toFixed(2) : "0.00",
      x: (frame.tool.r * 2).toFixed(3),
      z: signed(frame.tool.z - PART.length),
    };
  };

  const drawPanel = (input: HudInput) => {
    const { frame, verdict, clock } = input;
    const values = readings(input);
    const right = width - gutterOf(width);
    const left = right - PANEL.width;
    const top = HEADER + PANEL.top;
    const rows: Array<{
      label: string;
      value: string;
      unit?: string;
      tabular?: boolean;
      tint?: string;
    }> = [
      { label: text.hud.phase, value: values.phase, tint: frame.cutting ? INK.sky : INK.value },
      { label: text.hud.material, value: input.material },
      { label: text.hud.spindle, value: values.spindle, unit: text.units.spindle, tabular: true },
      { label: text.hud.feed, value: values.feed, unit: text.units.feed, tabular: true },
      { label: text.hud.x, value: values.x, tabular: true },
      { label: text.hud.z, value: values.z, tabular: true },
    ];
    ctx.save();
    ctx.textBaseline = "middle";
    ctx.lineWidth = 1;
    rows.forEach((row, index) => {
      const y = top + index * PANEL.row;
      ctx.strokeStyle = INK.rule;
      line({ x: left, y: y - PANEL.row / 2 + 0.5 }, { x: right, y: y - PANEL.row / 2 + 0.5 });
      font(11);
      ctx.fillStyle = INK.label;
      ctx.textAlign = "left";
      ctx.fillText(row.label, left, y);
      ctx.fillStyle = row.tint ?? INK.value;
      if (row.tabular) {
        font(14);
        tabular(row.value, right - PANEL.unit, y);
        if (row.unit) {
          font(10.5);
          ctx.fillStyle = INK.label;
          ctx.fillText(row.unit, right - PANEL.unit + 8, y);
        }
        return;
      }
      font(12.5);
      ctx.textAlign = "right";
      ctx.fillText(row.value, right, y);
    });
    const bottom = top + rows.length * PANEL.row - PANEL.row / 2 + 0.5;
    ctx.strokeStyle = INK.rule;
    line({ x: left, y: bottom }, { x: right, y: bottom });
    if (frame.cutting && Math.floor(clock * 2.4) % 2 === 0) {
      ctx.fillStyle = INK.sky;
      ctx.beginPath();
      ctx.arc(left + 40, top, 2.5, 0, Math.PI * 2);
      ctx.fill();
    }
    if (verdict > 0) {
      const y = bottom + PANEL.row / 2 + 4;
      ctx.globalAlpha = verdict;
      ctx.fillStyle = INK.sky;
      font(12.5);
      ctx.textAlign = "left";
      ctx.fillText(text.verdict, left, y);
      ctx.textAlign = "right";
      font(14);
      ctx.fillText(text.tolerance, right, y);
    }
    ctx.restore();
  };

  const drawStrip = (input: HudInput) => {
    const { frame, verdict } = input;
    const values = readings(input);
    const y = HEADER + STRIP.top;
    let x = gutterOf(width);
    ctx.save();
    ctx.textBaseline = "middle";
    ctx.textAlign = "left";
    const word = (value: string, tint: string) => {
      font(11);
      ctx.fillStyle = tint;
      ctx.fillText(value, x, y);
      x += ctx.measureText(value).width + 5;
    };
    const number = (value: string, cells: number) => {
      font(12);
      ctx.fillStyle = INK.value;
      const digit = ctx.measureText("0").width;
      tabular(value, x + digit * cells, y);
      x += digit * cells + STRIP.gap;
    };
    if (verdict > 0) {
      ctx.globalAlpha = verdict;
      word(text.verdict, INK.sky);
      word(text.tolerance, INK.sky);
      ctx.restore();
      return;
    }
    word(values.phase, frame.cutting ? INK.sky : INK.value);
    x += STRIP.gap - 5;
    word(text.hud.x, INK.label);
    number(values.x, 6);
    word(text.hud.z, INK.label);
    number(values.z, 7);
    ctx.restore();
  };

  const resize = (nextWidth: number, nextHeight: number, nextRatio: number) => {
    width = nextWidth;
    height = nextHeight;
    ratio = nextRatio;
    canvas.width = Math.max(1, Math.round(width * ratio));
    canvas.height = Math.max(1, Math.round(height * ratio));
  };

  const draw = (input: HudInput) => {
    ctx.setTransform(ratio, 0, 0, ratio, 0, 0);
    ctx.clearRect(0, 0, width, height);
    if (width === 0 || height === 0) return;
    drawDimensions(input);
    drawLaser(input);
    if (width < NARROW) drawStrip(input);
    else drawPanel(input);
  };

  return { resize, draw };
};
