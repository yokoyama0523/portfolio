import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "../../components/ui/select";
import { toTime } from "../../store/clinic";

const TIMES = Array.from({ length: 31 }, (_, i) => toTime(7 * 60 + i * 30));

type Props = { label: string; value: string; disabled: boolean; onChange: (value: string) => void };

export function TimeSelect({ label, value, disabled, onChange }: Props) {
  return (
    <Select value={value} onValueChange={onChange} disabled={disabled}>
      <SelectTrigger size="sm" className="w-24 tabular-nums" aria-label={label}>
        <SelectValue />
      </SelectTrigger>
      <SelectContent>
        {TIMES.map((time) => (
          <SelectItem key={time} value={time} className="tabular-nums">
            {time}
          </SelectItem>
        ))}
      </SelectContent>
    </Select>
  );
}
