import { contourAt, type Groove, LENGTH, type Part, type Point } from "./parts";

export const APPROACH = LENGTH + 1;
export const DRILL_POINT = 0.6;
const FINISH_END = 0.3;

export type Op =
  | { kind: "rough"; depth: number; from: number; to: number }
  | { kind: "groove"; groove: Groove; top: number }
  | { kind: "drill"; radius: number; bottom: number }
  | { kind: "finish"; path: Point[] };

export type OpKind = Op["kind"];

const roughSurface = (part: Part, z: number) =>
  part.rough.reduce(
    (radius, pass) =>
      z >= pass.to ? Math.min(radius, Math.max(contourAt(part, z), pass.depth)) : radius,
    part.stock,
  );

const finishPath = (part: Part): Point[] => {
  const reversed = [...part.outline].reverse();
  const [, end] = reversed[0];
  const path: Point[] = [{ z: APPROACH, r: end }];
  reversed.forEach(([z, r]) => {
    if (z >= FINISH_END) path.push({ z, r });
  });
  path.push({ z: FINISH_END, r: contourAt(part, FINISH_END) });
  return path;
};

export const opsOf = (part: Part): Op[] => [
  ...part.rough.map(
    (pass): Op => ({
      kind: "rough",
      depth: pass.depth,
      from: APPROACH,
      to: pass.to,
    }),
  ),
  ...part.grooves.map(
    (groove): Op => ({
      kind: "groove",
      groove,
      top: roughSurface(part, (groove.from + groove.to) / 2),
    }),
  ),
  {
    kind: "drill",
    radius: part.bore.radius,
    bottom: LENGTH - part.bore.depth - DRILL_POINT * part.bore.radius,
  },
  { kind: "finish", path: finishPath(part) },
];
