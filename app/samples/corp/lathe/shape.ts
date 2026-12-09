import { contourAt, GRIP, LENGTH, type Part, STEP } from "./parts";
import { APPROACH, DRILL_POINT, type Op } from "./plan";
import type { Profile } from "./revolve";

export const samples = Array.from(
  { length: Math.round((LENGTH - GRIP) / STEP) + 1 },
  (_, i) => GRIP + i * STEP,
);

export const FINISH = { stock: 0, rough: 0.5, drill: 0.6, groove: 0.8, finish: 1 };

const EPSILON = 1e-6;
const BORE_POINTS = 3;

export const profileSize = samples.length + BORE_POINTS;

export type Cut = { radii: Float32Array; finish: Float32Array };
export type Progress = ReadonlyArray<number | null>;

export const createCut = (): Cut => ({
  radii: new Float32Array(samples.length),
  finish: new Float32Array(samples.length),
});

export const cutAt = (part: Part, ops: readonly Op[], progress: Progress, into: Cut) => {
  samples.forEach((z, i) => {
    let radius = part.stock;
    let finish = FINISH.stock;
    ops.forEach((op, k) => {
      const reached = progress[k];
      if (reached === null || op.kind === "drill") return;
      if (op.kind === "groove") {
        if (z < op.groove.from || z > op.groove.to || reached >= radius - EPSILON) return;
        radius = reached;
        finish = FINISH.groove;
        return;
      }
      if (z < reached || z > APPROACH) return;
      const contour = contourAt(part, z);
      if (op.kind === "rough") {
        const target = Math.max(contour, op.depth);
        if (target >= radius - EPSILON) return;
        radius = target;
        finish = FINISH.rough;
        return;
      }
      if (contour > radius + EPSILON) return;
      radius = contour;
      finish = FINISH.finish;
    });
    into.radii[i] = radius;
    into.finish[i] = finish;
  });
};

export const radiusAt = (cut: Cut, z: number) => {
  const index = Math.round((z - GRIP) / STEP);
  return cut.radii[Math.min(samples.length - 1, Math.max(0, index))];
};

export const profileOf = (
  part: Part,
  ops: readonly Op[],
  cut: Cut,
  progress: Progress,
  into: Profile,
) => {
  samples.forEach((z, i) => {
    into.z[i] = z;
    into.r[i] = cut.radii[i];
    into.cut[i] = cut.finish[i];
  });
  ops.forEach((op, k) => {
    const from = progress[k];
    if (from === null || (op.kind !== "rough" && op.kind !== "finish")) return;
    const edge = Math.ceil((from - GRIP) / STEP - EPSILON);
    if (edge < 2 || edge > samples.length - 2) return;
    if (Math.abs(into.r[edge - 1] - into.r[edge]) < 1e-4) return;
    into.z[edge - 1] = from;
    into.z[edge] = from;
  });
  const drill = ops.findIndex((op) => op.kind === "drill");
  const tip = progress[drill] ?? APPROACH;
  const bore = part.bore.radius;
  const face = Math.min(bore, Math.max(0, (LENGTH - tip) / DRILL_POINT));
  const end = samples.length - 1;
  const points = [
    { z: LENGTH, r: face, cut: into.cut[end] },
    { z: Math.min(LENGTH, tip + DRILL_POINT * bore), r: face, cut: FINISH.drill },
    { z: Math.min(LENGTH, tip), r: 0, cut: FINISH.drill },
  ];
  points.forEach((point, k) => {
    into.z[end + 1 + k] = point.z;
    into.r[end + 1 + k] = point.r;
    into.cut[end + 1 + k] = point.cut;
  });
};
