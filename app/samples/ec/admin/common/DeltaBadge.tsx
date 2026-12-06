import { TrendingDownIcon, TrendingUpIcon } from "lucide-react";
import { Badge } from "../../components/ui/badge";

export function DeltaBadge({ value }: { value: number }) {
  const Icon = value < 0 ? TrendingDownIcon : TrendingUpIcon;
  return (
    <Badge variant="outline" className={value < 0 ? "text-sale" : "text-ok"}>
      <Icon />
      {value > 0 ? "+" : ""}
      {value}%
    </Badge>
  );
}
