export const PART = {
  length: 60,
  stock: 15,
  grip: -8,
  bore: 4,
  boreDepth: 16,
  step: 0.25,
  approach: 61,
  park: { z: 82, r: 72 },
};

const outline: ReadonlyArray<readonly [number, number]> = [
  [0, 14.5],
  [6, 14.5],
  [6.8, 11],
  [22, 11],
  [22, 9.5],
  [25, 9.5],
  [25, 11],
  [40, 11],
  [40, 8],
  [52, 8],
  [52, 7],
  [54, 7],
  [54, 8],
  [59.2, 8],
  [60, 7.2],
];

const last = outline[outline.length - 1];

export const finalRadius = (z: number) => {
  if (z < 0) return PART.stock;
  if (z >= last[0]) return last[1];
  let found = 0;
  for (let i = 0; i < outline.length - 1; i += 1) {
    const [z0, r0] = outline[i];
    const [z1, r1] = outline[i + 1];
    if (z1 === z0 || z < z0 || z > z1) continue;
    found = Math.max(found, r0 + ((r1 - r0) * (z - z0)) / (z1 - z0));
  }
  return found;
};

export type Pass = { kind: "rough" | "finish"; depth: number; from: number; to: number };

export const passes: readonly Pass[] = [
  { kind: "rough", depth: 13.1, from: PART.approach, to: 6.3 },
  { kind: "rough", depth: 11.3, from: PART.approach, to: 7 },
  { kind: "rough", depth: 8.6, from: PART.approach, to: 40.3 },
  { kind: "finish", depth: 0, from: PART.approach, to: 0.3 },
];

export const roughCount = passes.filter((pass) => pass.kind === "rough").length;

export const targetAt = (pass: Pass, z: number) =>
  pass.kind === "finish" ? finalRadius(z) : Math.max(finalRadius(z), pass.depth);

export const samples = Array.from(
  { length: Math.round((PART.length - PART.grip) / PART.step) + 1 },
  (_, i) => PART.grip + i * PART.step,
);

export const FINISH = { stock: 0, rough: 0.5, finish: 1 };

export type Cut = { radii: Float32Array; finish: Float32Array };

export const createCut = (): Cut => ({
  radii: new Float32Array(samples.length),
  finish: new Float32Array(samples.length),
});

export const cutAt = (reached: ReadonlyArray<number | null>, into: Cut) => {
  samples.forEach((z, i) => {
    let radius = PART.stock;
    let finish = FINISH.stock;
    passes.forEach((pass, p) => {
      const from = reached[p];
      if (from === null || z < from || z > pass.from) return;
      const target = targetAt(pass, z);
      if (target < radius - 1e-6 || pass.kind === "finish") {
        radius = Math.min(radius, target);
        finish = pass.kind === "finish" ? FINISH.finish : FINISH.rough;
      }
    });
    into.radii[i] = radius;
    into.finish[i] = finish;
  });
};

export const radiusAt = (cut: Cut, z: number) => {
  const index = Math.round((z - PART.grip) / PART.step);
  return cut.radii[Math.min(samples.length - 1, Math.max(0, index))];
};

const bore = [
  { z: PART.length, r: PART.bore },
  { z: PART.length - PART.boreDepth, r: PART.bore },
  { z: PART.length - PART.boreDepth - PART.bore * 0.3, r: 0 },
];

export const profileSize = samples.length + bore.length;

export const profileOf = (
  cut: Cut,
  reached: ReadonlyArray<number | null>,
  into: { z: Float32Array; r: Float32Array; cut: Float32Array },
) => {
  samples.forEach((z, i) => {
    into.z[i] = z;
    into.r[i] = cut.radii[i];
    into.cut[i] = cut.finish[i];
  });
  reached.forEach((from) => {
    if (from === null) return;
    const edge = Math.ceil((from - PART.grip) / PART.step - 1e-6);
    if (edge < 2 || edge > samples.length - 2) return;
    if (Math.abs(into.r[edge - 1] - into.r[edge]) < 1e-4) return;
    into.z[edge - 1] = from;
    into.z[edge] = from;
  });
  const end = samples.length - 1;
  bore.forEach((point, k) => {
    into.z[end + 1 + k] = point.z;
    into.r[end + 1 + k] = point.r;
    into.cut[end + 1 + k] = k === 0 ? into.cut[end] : FINISH.rough;
  });
};

export type Dimension =
  | { kind: "diameter"; z: number; radius: number; deviation: number }
  | { kind: "length"; from: number; to: number; deviation: number };

export const dimensions: readonly Dimension[] = [
  { kind: "diameter", z: 31, radius: 11, deviation: -0.001 },
  { kind: "diameter", z: 47, radius: 8, deviation: 0.001 },
  { kind: "length", from: 0, to: 60, deviation: 0.001 },
];
