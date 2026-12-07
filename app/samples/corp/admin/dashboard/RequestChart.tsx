import { Bar, BarChart, CartesianGrid, XAxis, YAxis } from "recharts";
import {
  type ChartConfig,
  ChartContainer,
  ChartLegend,
  ChartLegendContent,
  ChartTooltip,
  ChartTooltipContent,
} from "../../components/ui/chart";
import { adminPage } from "../../content/admin";
import { Panel } from "../page/Panel";

const text = adminPage.dashboard.chart;

const config = {
  quotes: { label: text.quotes, color: "var(--chart-1)" },
  visits: { label: text.visits, color: "var(--chart-2)" },
} satisfies ChartConfig;

type Month = { key: string; month: number; quotes: number; visits: number };

export function RequestChart({ months }: { months: Month[] }) {
  const rows = months.map((row) => ({ ...row, label: text.month(row.month) }));
  return (
    <Panel title={text.title} description={text.description}>
      <ChartContainer config={config} className="aspect-auto h-64 w-full">
        <BarChart data={rows} margin={{ top: 8, right: 4, left: -20, bottom: 0 }}>
          <CartesianGrid vertical={false} />
          <XAxis dataKey="label" tickLine={false} axisLine={false} tickMargin={8} />
          <YAxis allowDecimals={false} tickLine={false} axisLine={false} width={44} />
          <ChartTooltip cursor={false} content={<ChartTooltipContent />} />
          <ChartLegend content={<ChartLegendContent />} />
          <Bar dataKey="quotes" fill="var(--color-quotes)" maxBarSize={28} />
          <Bar dataKey="visits" fill="var(--color-visits)" maxBarSize={28} />
        </BarChart>
      </ChartContainer>
    </Panel>
  );
}
