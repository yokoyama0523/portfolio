import { adminPage } from "../content/admin";
import { yen } from "../store/pricing";

const WIDTH = 600;
const HEIGHT = 200;
const BASE = 170;
const RANGE = 150;
const STEP = 20;
const BAR = 14;
const PAD = 3;
const LABEL_Y = 188;
const MAX_Y = 12;
const LABEL_EVERY = 7;
const LABEL_OFFSET = 1;
const GRID = [0, 0.5, 1];

const text = adminPage.dash;

const label = "fill-side-dim font-f text-10";

export function SalesChart({ days }: { days: { day: string; total: number }[] }) {
  const max = Math.max(1, ...days.map((d) => d.total));
  const last = days.length - 1;
  return (
    <svg
      className="inline h-50 w-full align-baseline"
      fill="none"
      stroke="currentColor"
      strokeWidth={1.6}
      strokeLinecap="round"
      strokeLinejoin="round"
      viewBox={`0 0 ${WIDTH} ${HEIGHT}`}
      preserveAspectRatio="none"
      role="img"
      aria-label={text.chartLabel}
    >
      {GRID.map((r) => (
        <line
          key={r}
          className="stroke-line"
          x1="0"
          x2={WIDTH}
          y1={BASE - RANGE * r}
          y2={BASE - RANGE * r}
        />
      ))}
      {days.map((d, i) => {
        const height = (RANGE * d.total) / max;
        return (
          <rect
            key={d.day}
            x={i * STEP + PAD}
            y={BASE - height}
            width={BAR}
            height={height}
            className={i === last ? "fill-side" : "fill-bar-past"}
          >
            <title>{`${d.day} ${yen(d.total)}`}</title>
          </rect>
        );
      })}
      {days.map((d, i) =>
        i % LABEL_EVERY === LABEL_OFFSET ? (
          <text key={d.day} className={label} x={i * STEP + PAD} y={LABEL_Y}>
            {d.day.slice(5).replace("-", "/")}
          </text>
        ) : null,
      )}
      <text className={label} x={WIDTH} y={MAX_Y} textAnchor="end">
        {text.chartMax(yen(max))}
      </text>
    </svg>
  );
}
