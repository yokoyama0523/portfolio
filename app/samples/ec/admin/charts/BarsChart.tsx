import { Bar, BarChart, CartesianGrid, LabelList, XAxis, YAxis } from "recharts";
import {
  type ChartConfig,
  ChartContainer,
  ChartTooltip,
  ChartTooltipContent,
} from "../../components/ui/chart";

export type BarPoint = { key: string; label: string; value: number };

type Props = {
  data: BarPoint[];
  name: string;
  format: (value: number) => string;
  label: string;
};

export function BarsChart({ data, name, format, label }: Props) {
  const config = { value: { label: name, color: "var(--chart-1)" } } satisfies ChartConfig;
  return (
    <ChartContainer config={config} className="aspect-auto h-bars w-full" aria-label={label}>
      <BarChart data={data} layout="vertical" margin={{ left: 0, right: 40, top: 0, bottom: 0 }}>
        <CartesianGrid horizontal={false} />
        <XAxis type="number" hide />
        <YAxis
          dataKey="label"
          type="category"
          width={104}
          interval={0}
          tickLine={false}
          axisLine={false}
          tickMargin={8}
        />
        <ChartTooltip
          cursor={false}
          content={
            <ChartTooltipContent
              hideIndicator
              formatter={(value) => (
                <span className="flex w-full items-center justify-between gap-4">
                  <span className="text-muted-foreground">{name}</span>
                  <span className="font-en font-medium tabular-nums">{format(Number(value))}</span>
                </span>
              )}
            />
          }
        />
        <Bar dataKey="value" fill="var(--color-value)" radius={3} maxBarSize={20}>
          <LabelList
            dataKey="value"
            position="right"
            offset={8}
            className="fill-foreground font-en tabular-nums"
            fontSize={12}
            formatter={(value) => format(Number(value))}
          />
        </Bar>
      </BarChart>
    </ChartContainer>
  );
}
