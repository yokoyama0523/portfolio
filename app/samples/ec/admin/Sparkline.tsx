import { curve } from "./curve";

const WIDTH = 120;
const HEIGHT = 32;
const PAD = 2;

export function Sparkline({ values }: { values: number[] }) {
  const max = Math.max(1, ...values);
  const last = Math.max(1, values.length - 1);
  const path = curve(
    values.map((v, i) => [(i / last) * WIDTH, PAD + (HEIGHT - PAD * 2) * (1 - v / max)]),
  );
  return (
    <svg
      className="h-8 w-full"
      viewBox={`0 0 ${WIDTH} ${HEIGHT}`}
      preserveAspectRatio="none"
      aria-hidden="true"
    >
      <path
        d={path}
        fill="none"
        className="stroke-ink"
        strokeWidth={1.2}
        strokeLinejoin="round"
        vectorEffect="non-scaling-stroke"
      />
    </svg>
  );
}
