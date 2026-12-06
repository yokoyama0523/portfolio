import { useId } from "react";
import { Area, AreaChart, CartesianGrid, XAxis, YAxis } from "recharts";
import {
  type ChartConfig,
  ChartContainer,
  ChartLegend,
  ChartLegendContent,
  ChartTooltip,
  ChartTooltipContent,
} from "../../components/ui/chart";
import { dayLabel } from "../stats";

export type TrendPoint = { day: string; now: number; before?: number };

type Props = {
  data: TrendPoint[];
  labels: { now: string; before?: string };
  format: (value: number) => string;
  axis: (value: number) => string;
  label: string;
};

export function TrendChart({ data, labels, format, axis, label }: Props) {
  const config = {
    now: { label: labels.now, color: "var(--chart-1)" },
    before: { label: labels.before, color: "var(--chart-2)" },
  } satisfies ChartConfig;
  const gradient = `trend-${useId().replace(/\W/g, "")}`;
  return (
    <ChartContainer config={config} className="aspect-auto h-chart w-full" aria-label={label}>
      <AreaChart data={data} margin={{ left: 4, right: 8, top: 8 }}>
        <defs>
          <linearGradient id={gradient} x1="0" y1="0" x2="0" y2="1">
            <stop offset="5%" stopColor="var(--color-now)" stopOpacity={0.25} />
            <stop offset="95%" stopColor="var(--color-now)" stopOpacity={0.02} />
          </linearGradient>
        </defs>
        <CartesianGrid vertical={false} />
        <XAxis
          dataKey="day"
          tickLine={false}
          axisLine={false}
          tickMargin={8}
          minTickGap={24}
          tickFormatter={(value) => dayLabel(String(value))}
        />
        <YAxis
          width={48}
          tickLine={false}
          axisLine={false}
          tickMargin={4}
          tickFormatter={(value) => axis(Number(value))}
        />
        <ChartTooltip
          cursor={false}
          content={
            <ChartTooltipContent
              indicator="line"
              labelFormatter={(value) => dayLabel(String(value))}
              formatter={(value, name) => (
                <span className="flex w-full items-center justify-between gap-4">
                  <span className="text-muted-foreground">
                    {config[name === "before" ? "before" : "now"].label}
                  </span>
                  <span className="font-en font-medium tabular-nums">{format(Number(value))}</span>
                </span>
              )}
            />
          }
        />
        {labels.before && (
          <ChartLegend
            verticalAlign="top"
            align="right"
            itemSorter={null}
            content={<ChartLegendContent className="justify-end pt-0 pb-3" />}
          />
        )}
        <Area
          dataKey="now"
          type="monotone"
          stroke="var(--color-now)"
          fill={`url(#${gradient})`}
          strokeWidth={2}
        />
        {labels.before && (
          <Area
            dataKey="before"
            type="monotone"
            stroke="var(--color-before)"
            strokeDasharray="4 4"
            fill="none"
            strokeWidth={1.5}
          />
        )}
      </AreaChart>
    </ChartContainer>
  );
}
