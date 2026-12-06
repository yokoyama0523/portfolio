import { type PointerEvent, useState } from "react";
import { adminPage } from "../content/admin";
import { yen } from "../store/pricing";
import { curve } from "./curve";
import { compactYen } from "./stats";

const WIDTH = 640;
const HEIGHT = 240;
const TOP = 12;
const BOTTOM = 4;
const GRID = [0, 0.5, 1];
const AXIS = [...GRID].reverse();
const STEPS = [1, 2, 2.5, 5, 10];

const text = adminPage.dash;

const niceMax = (value: number) => {
  const power = 10 ** Math.floor(Math.log10(Math.max(1, value)));
  const step = STEPS.find((s) => s * power >= value) ?? 10;
  return step * power;
};

const dayLabel = (day: string) => `${Number(day.slice(5, 7))}/${Number(day.slice(8, 10))}`;

type Props = { keys: string[]; now: number[]; before: number[] };

export function SalesChart({ keys, now, before }: Props) {
  const [hover, setHover] = useState<number | null>(null);
  const max = niceMax(Math.max(...now, ...before));
  const last = Math.max(1, now.length - 1);
  const x = (i: number) => (i / last) * WIDTH;
  const y = (v: number) => TOP + (HEIGHT - TOP - BOTTOM) * (1 - v / max);
  const line = (values: number[]) => curve(values.map((v, i) => [x(i), y(v)]));
  const area = `${line(now)} L${WIDTH} ${y(0)} L0 ${y(0)} Z`;

  const track = (event: PointerEvent<HTMLDivElement>) => {
    const box = event.currentTarget.getBoundingClientRect();
    const ratio = Math.min(1, Math.max(0, (event.clientX - box.left) / box.width));
    setHover(Math.round(ratio * last));
  };

  const middle = Math.floor(last / 2);
  const shown = hover ?? last;

  return (
    <figure className="grid grid-cols-head gap-x-3">
      <figcaption className="col-span-2 mb-4 flex flex-wrap items-baseline gap-x-6 gap-y-1 text-11 text-mute">
        <span className="font-en tabular-nums">{dayLabel(keys[shown])}</span>
        <span className="flex items-center gap-2">
          <i className="h-px w-4 bg-ink" />
          {text.legend.now}
          <b className="font-en text-14 font-normal text-ink tabular-nums">{yen(now[shown])}</b>
        </span>
        <span className="flex items-center gap-2">
          <i className="w-4 border-t border-dashed border-chart-before" />
          {text.legend.before}
          <b className="font-en text-14 font-normal tabular-nums">{yen(before[shown] ?? 0)}</b>
        </span>
      </figcaption>
      <div className="relative h-chart">
        <div
          className="absolute inset-0 touch-pan-y"
          onPointerMove={track}
          onPointerLeave={() => setHover(null)}
        >
          <svg
            className="size-full overflow-visible"
            viewBox={`0 0 ${WIDTH} ${HEIGHT}`}
            preserveAspectRatio="none"
            role="img"
            aria-label={text.chartLabel(now.length)}
          >
            {GRID.map((r) => (
              <line
                key={r}
                x1="0"
                x2={WIDTH}
                y1={y(max * r)}
                y2={y(max * r)}
                className="stroke-line"
                vectorEffect="non-scaling-stroke"
              />
            ))}
            <path d={area} className="fill-chart-area" />
            <path
              d={line(before)}
              fill="none"
              className="stroke-chart-before"
              strokeWidth={1.2}
              strokeDasharray="3 4"
              vectorEffect="non-scaling-stroke"
            />
            <path
              d={line(now)}
              fill="none"
              className="stroke-ink"
              strokeWidth={1.5}
              strokeLinejoin="round"
              vectorEffect="non-scaling-stroke"
            />
            {hover !== null && (
              <>
                <line
                  x1={x(hover)}
                  x2={x(hover)}
                  y1={TOP}
                  y2={y(0)}
                  className="stroke-mute"
                  strokeDasharray="2 3"
                  vectorEffect="non-scaling-stroke"
                />
                <line
                  x1={x(hover)}
                  x2={x(hover)}
                  y1={y(now[hover])}
                  y2={y(now[hover])}
                  className="stroke-w"
                  strokeWidth={11}
                  strokeLinecap="round"
                  vectorEffect="non-scaling-stroke"
                />
                <line
                  x1={x(hover)}
                  x2={x(hover)}
                  y1={y(now[hover])}
                  y2={y(now[hover])}
                  className="stroke-ink"
                  strokeWidth={7}
                  strokeLinecap="round"
                  vectorEffect="non-scaling-stroke"
                />
              </>
            )}
          </svg>
        </div>
      </div>
      <div className="flex h-chart w-12 flex-col justify-between pt-3 pb-1 font-en text-10 text-mute tabular-nums">
        {AXIS.map((r) => (
          <span key={r} className="flex h-0 items-center">
            {compactYen(max * r)}
          </span>
        ))}
      </div>
      <div className="mt-2.5 flex justify-between font-en text-10 text-mute tabular-nums">
        <span>{dayLabel(keys[0])}</span>
        <span>{dayLabel(keys[middle])}</span>
        <span>{dayLabel(keys[last])}</span>
      </div>
    </figure>
  );
}
