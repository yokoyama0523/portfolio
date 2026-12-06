const THIRD = 3;
const LIMIT = 9;

type Point = [number, number];

export const curve = (points: Point[]) => {
  const n = points.length;
  if (n < 2) return "";
  const dx = points.slice(1).map((p, i) => p[0] - points[i][0]);
  const slope = points.slice(1).map((p, i) => (p[1] - points[i][1]) / dx[i]);
  const tangent = points.map((_, i) =>
    i === 0
      ? slope[0]
      : i === n - 1
        ? slope[n - 2]
        : slope[i - 1] * slope[i] <= 0
          ? 0
          : (slope[i - 1] + slope[i]) / 2,
  );
  for (let i = 0; i < n - 1; i++) {
    if (slope[i] === 0) {
      tangent[i] = 0;
      tangent[i + 1] = 0;
      continue;
    }
    const a = tangent[i] / slope[i];
    const b = tangent[i + 1] / slope[i];
    const size = a * a + b * b;
    if (size > LIMIT) {
      const k = THIRD / Math.sqrt(size);
      tangent[i] = k * a * slope[i];
      tangent[i + 1] = k * b * slope[i];
    }
  }
  return points
    .slice(1)
    .map((p, i) => {
      const [x0, y0] = points[i];
      const h = dx[i] / THIRD;
      return `C${x0 + h} ${y0 + h * tangent[i]} ${p[0] - h} ${p[1] - h * tangent[i + 1]} ${p[0]} ${p[1]}`;
    })
    .reduce((path, step) => `${path} ${step}`, `M${points[0][0]} ${points[0][1]}`);
};
