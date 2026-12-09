import { PART, passes, roughCount, targetAt } from "./part";

type Point = { z: number; r: number };

type Step =
  | { kind: "move"; start: number; end: number; from: Point; to: Point }
  | { kind: "cut"; start: number; end: number; pass: number };

export type Phase = "ready" | "rough" | "finish" | "measure" | "done";

export type Frame = {
  tool: Point;
  cutting: boolean;
  pass: number;
  reached: Array<number | null>;
  phase: Phase;
  roughIndex: number;
  spindle: number;
  measure: number | null;
  dims: number;
};

export type Timeline = {
  steps: Step[];
  cutEnd: number;
  total: number;
  frameAt: (t: number) => Frame;
};

const FEED = { rough: 46, finish: 32 };
const RAPID = { approach: 0.45, retract: 0.16, back: 0.3, park: 0.55 };
const INTRO = 0.7;
const SPIN = { up: 0.8, down: 0.9 };
const MEASURE = { start: 0.5, length: 1.7 };
const DIMS = 1.6;
const LIFT = 2.5;

const ease = (x: number) => (x < 0.5 ? 4 * x * x * x : 1 - (-2 * x + 2) ** 3 / 2);
const clamp = (x: number) => Math.min(1, Math.max(0, x));
const mix = (a: number, b: number, k: number) => a + (b - a) * k;

export const buildTimeline = (pace: number): Timeline => {
  const steps: Step[] = [];
  let time = INTRO;
  let at: Point = { ...PART.park };
  const move = (to: Point, length: number) => {
    steps.push({ kind: "move", start: time, end: time + length, from: at, to });
    time += length;
    at = to;
  };
  passes.forEach((pass, index) => {
    const entry = { z: pass.from, r: targetAt(pass, pass.from) };
    move(entry, index === 0 ? RAPID.approach : RAPID.back);
    const length = (pass.from - pass.to) / (FEED[pass.kind] * pace);
    steps.push({ kind: "cut", start: time, end: time + length, pass: index });
    time += length;
    at = { z: pass.to, r: targetAt(pass, pass.to) };
    move({ z: pass.to, r: at.r + LIFT }, RAPID.retract);
  });
  move({ ...PART.park }, RAPID.park);
  const cutEnd = time;
  const measureStart = cutEnd + MEASURE.start;
  const dimsStart = measureStart + MEASURE.length * 0.6;
  const total = dimsStart + DIMS;

  const frameAt = (t: number): Frame => {
    const reached: Array<number | null> = passes.map(() => null);
    let tool: Point = { ...PART.park };
    let cutting = false;
    let pass = -1;
    for (const step of steps) {
      if (step.kind === "cut") {
        const current = passes[step.pass];
        if (t < step.start) continue;
        const k = clamp((t - step.start) / (step.end - step.start));
        const z = mix(current.from, current.to, k);
        reached[step.pass] = z;
        pass = step.pass;
        if (t <= step.end) {
          cutting = true;
          tool = { z, r: targetAt(current, z) };
        }
        continue;
      }
      if (t >= step.start) {
        const k = ease(clamp((t - step.start) / (step.end - step.start)));
        tool = { z: mix(step.from.z, step.to.z, k), r: mix(step.from.r, step.to.r, k) };
      }
    }
    const spindle = t < cutEnd ? clamp(t / SPIN.up) : 1 - clamp((t - cutEnd) / SPIN.down);
    const measure =
      t >= measureStart && t <= measureStart + MEASURE.length
        ? (t - measureStart) / MEASURE.length
        : null;
    const kind = pass >= 0 ? passes[pass].kind : null;
    const phase: Phase =
      t >= total
        ? "done"
        : t >= cutEnd
          ? "measure"
          : kind === "finish"
            ? "finish"
            : kind === "rough"
              ? "rough"
              : "ready";
    return {
      tool,
      cutting,
      pass,
      reached,
      phase,
      roughIndex: Math.min(pass + 1, roughCount),
      spindle,
      measure,
      dims: clamp((t - dimsStart) / DIMS),
    };
  };

  return { steps, cutEnd, total, frameAt };
};
