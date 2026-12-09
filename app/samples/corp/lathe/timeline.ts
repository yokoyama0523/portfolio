import type { LatheStepId } from "../content/lathe";
import { LENGTH, type Point } from "./parts";
import type { Op, OpKind } from "./plan";

export type ToolId = "turn" | "groove" | "drill" | "finish";

type Segment = {
  tool: ToolId;
  start: number;
  end: number;
  path: Point[];
  lengths: number[];
  op: number | null;
};

type Span = { id: LatheStepId; start: number; end: number };

export type Frame = {
  tool: ToolId | null;
  at: Point;
  contact: OpKind | null;
  progress: Array<number | null>;
  step: LatheStepId | null;
  stepProgress: number;
  spindle: number;
  sweep: number | null;
  dims: number;
};

export type Timeline = {
  spans: Span[];
  cutEnd: number;
  total: number;
  frameAt: (t: number) => Frame;
};

export const PARK: Record<ToolId, Point> = {
  turn: { z: LENGTH + 40, r: 84 },
  groove: { z: LENGTH + 40, r: 84 },
  finish: { z: LENGTH + 40, r: 84 },
  drill: { z: LENGTH + 90, r: 0 },
};

const TOOL: Record<OpKind, ToolId> = {
  rough: "turn",
  groove: "groove",
  drill: "drill",
  finish: "finish",
};

const FEED = { rough: 64, groove: 10, drill: 30, finish: 34 };
const RAPID = { approach: 0.42, back: 0.26, move: 0.24, retract: 0.14, park: 0.36 };
const DRAWING = 2.3;
const LIFT = 2.5;
const CLEAR = 1.2;
const PECK = { least: 10, ratio: 3, back: 0.6, mouth: 1.5 };
const SPIN = { from: 1.6, up: 0.7, down: 0.9 };
const MEASURE = { start: 0.35, sweep: 1.8, dims: 0.8 };

const ease = (x: number) => (x < 0.5 ? 4 * x * x * x : 1 - (-2 * x + 2) ** 3 / 2);
const clamp = (x: number) => Math.min(1, Math.max(0, x));

const cumulative = (path: Point[]) =>
  path.reduce<number[]>((sums, point, i) => {
    if (i === 0) return [0];
    const previous = path[i - 1];
    sums.push(sums[i - 1] + Math.hypot(point.z - previous.z, point.r - previous.r));
    return sums;
  }, []);

const along = (segment: Segment, k: number): Point => {
  const { path, lengths } = segment;
  const total = lengths[lengths.length - 1];
  if (total === 0) return path[path.length - 1];
  const distance = k * total;
  let i = 1;
  while (i < lengths.length - 1 && lengths[i] < distance) i += 1;
  const span = lengths[i] - lengths[i - 1] || 1;
  const f = clamp((distance - lengths[i - 1]) / span);
  const a = path[i - 1];
  const b = path[i];
  return { z: a.z + (b.z - a.z) * f, r: a.r + (b.r - a.r) * f };
};

const touching = (op: Op, at: Point) => {
  if (op.kind === "groove") return at.r < op.top;
  return at.z < LENGTH;
};

export const buildTimeline = (ops: readonly Op[], pace: number): Timeline => {
  const segments: Segment[] = [];
  const spans: Span[] = [{ id: "drawing", start: 0, end: DRAWING }];
  let time = DRAWING;
  let tool: ToolId = "turn";
  let at: Point = PARK.turn;

  const add = (path: Point[], duration: number, op: number | null) => {
    segments.push({ tool, start: time, end: time + duration, path, lengths: cumulative(path), op });
    time += duration;
    at = path[path.length - 1];
  };
  const rapid = (to: Point, duration: number) => add([at, to], duration, null);
  const feed = (path: Point[], speed: number, op: number) => {
    const lengths = cumulative(path);
    add(path, lengths[lengths.length - 1] / (speed * pace), op);
  };
  const begin = (id: LatheStepId) => {
    spans[spans.length - 1].end = time;
    spans.push({ id, start: time, end: time });
  };
  const use = (next: ToolId) => {
    if (next === tool && segments.length > 0) return;
    if (segments.length > 0) rapid(PARK[tool], RAPID.park);
    tool = next;
    at = PARK[next];
  };

  ops.forEach((op, index) => {
    const fresh = spans[spans.length - 1].id !== op.kind;
    if (fresh) {
      begin(op.kind);
      use(TOOL[op.kind]);
    }
    if (op.kind === "rough") {
      const entry = { z: op.from, r: op.depth };
      rapid(entry, fresh ? RAPID.approach : RAPID.back);
      feed([entry, { z: op.to, r: op.depth }], FEED.rough, index);
      rapid({ z: op.to, r: op.depth + LIFT }, RAPID.retract);
      return;
    }
    if (op.kind === "groove") {
      const middle = (op.groove.from + op.groove.to) / 2;
      const above = { z: middle, r: op.top + CLEAR };
      rapid(above, fresh ? RAPID.approach : RAPID.move);
      feed([above, { z: middle, r: op.groove.radius }], FEED.groove, index);
      rapid(above, RAPID.retract);
      return;
    }
    if (op.kind === "drill") {
      const mouth = { z: LENGTH + PECK.mouth, r: 0 };
      rapid(mouth, RAPID.approach);
      const every = Math.max(PECK.least, op.radius * 2 * PECK.ratio);
      const stops: number[] = [];
      for (let z = LENGTH - every; z > op.bottom + 2; z -= every) stops.push(z);
      stops.push(op.bottom);
      let from = mouth.z;
      stops.forEach((stop, k) => {
        feed(
          [
            { z: from, r: 0 },
            { z: stop, r: 0 },
          ],
          FEED.drill,
          index,
        );
        if (k === stops.length - 1) return;
        rapid(mouth, RAPID.retract);
        from = stop + PECK.back;
        rapid({ z: from, r: 0 }, RAPID.retract);
      });
      rapid(mouth, RAPID.retract);
      return;
    }
    rapid(op.path[0], RAPID.approach);
    feed(op.path, FEED.finish, index);
    const last = op.path[op.path.length - 1];
    rapid({ z: last.z + 1, r: last.r + LIFT }, RAPID.retract);
  });
  begin("measure");
  rapid(PARK[tool], RAPID.park);
  const cutEnd = time;
  const sweepStart = cutEnd + MEASURE.start;
  const dimsStart = sweepStart + MEASURE.sweep;
  const total = dimsStart + MEASURE.dims;
  spans[spans.length - 1].end = total;

  const frameAt = (t: number): Frame => {
    const progress: Array<number | null> = ops.map(() => null);
    let current: Segment | null = null;
    for (const segment of segments) {
      if (t < segment.start) break;
      current = segment;
      if (segment.op === null) continue;
      const k = clamp((t - segment.start) / (segment.end - segment.start));
      const point = along(segment, k);
      const value = ops[segment.op].kind === "groove" ? point.r : point.z;
      const previous = progress[segment.op];
      progress[segment.op] = previous === null ? value : Math.min(previous, value);
    }
    let at: Point = PARK.turn;
    let contact: OpKind | null = null;
    if (current) {
      const raw = clamp((t - current.start) / (current.end - current.start));
      at = along(current, current.op === null ? ease(raw) : raw);
      if (current.op !== null && t <= current.end && touching(ops[current.op], at)) {
        contact = ops[current.op].kind;
      }
    }
    const span = spans.find((item) => t >= item.start && t < item.end) ?? null;
    const spindle =
      t < cutEnd ? clamp((t - SPIN.from) / SPIN.up) : 1 - clamp((t - cutEnd) / SPIN.down);
    return {
      tool: current ? current.tool : null,
      at,
      contact,
      progress,
      step: span ? span.id : null,
      stepProgress: span ? clamp((t - span.start) / (span.end - span.start)) : 1,
      spindle,
      sweep: t >= sweepStart ? clamp((t - sweepStart) / MEASURE.sweep) : null,
      dims: clamp((t - dimsStart) / MEASURE.dims),
    };
  };

  return { spans, cutEnd, total, frameAt };
};
