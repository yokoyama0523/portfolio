import type { LathePartId } from "../content/lathe";

export const LENGTH = 60;
export const GRIP = -8;
export const STEP = 0.25;

export type Point = { z: number; r: number };
export type Groove = { from: number; to: number; radius: number };
export type RoughPass = { depth: number; to: number };

export type Part = {
  stock: number;
  outline: ReadonlyArray<readonly [number, number]>;
  grooves: readonly Groove[];
  bore: { radius: number; depth: number };
  rough: readonly RoughPass[];
};

export const parts: Record<LathePartId, Part> = {
  tip: {
    stock: 12,
    outline: [
      [0, 11],
      [5.5, 11],
      [6, 10.5],
      [6, 8],
      [32, 8],
      [32, 5.5],
      [48, 5.5],
      [57, 3.2],
      [59.6, 3.2],
      [60, 2.8],
    ],
    grooves: [{ from: 19, to: 21, radius: 6.6 }],
    bore: { radius: 1.4, depth: 14 },
    rough: [
      { depth: 8.4, to: 6.3 },
      { depth: 5.9, to: 32.3 },
    ],
  },
  barrel: {
    stock: 15,
    outline: [
      [0, 14.4],
      [7.5, 14.4],
      [8, 13.9],
      [8, 12],
      [59.4, 12],
      [60, 11.4],
    ],
    grooves: [
      { from: 24, to: 26, radius: 10.8 },
      { from: 40, to: 42, radius: 10.8 },
    ],
    bore: { radius: 8.5, depth: 36 },
    rough: [{ depth: 12.4, to: 8.3 }],
  },
  nozzle: {
    stock: 14,
    outline: [
      [0, 13],
      [9.5, 13],
      [10, 12.5],
      [10, 10],
      [14, 10],
      [58.5, 3.4],
      [59.6, 3.4],
      [60, 3],
    ],
    grooves: [{ from: 3, to: 5, radius: 11.4 }],
    bore: { radius: 1.6, depth: 40 },
    rough: [
      { depth: 10.6, to: 10.3 },
      { depth: 7.9, to: 30.9 },
      { depth: 5.2, to: 49.1 },
    ],
  },
};

export const contourAt = (part: Part, z: number) => {
  const { outline } = part;
  if (z < 0) return part.stock;
  const last = outline[outline.length - 1];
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
