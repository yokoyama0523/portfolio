import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "../components/ui/select";

type Props = {
  id: string;
  options: readonly string[];
  suffix?: string;
  value: string;
  onChange: (value: string) => void;
};

export function ReserveSelect({ id, options, suffix = "", value, onChange }: Props) {
  return (
    <Select name={id} value={value} onValueChange={onChange}>
      <SelectTrigger
        id={id}
        className="min-h-12.75 w-full rounded-none border-0 border-b border-fg bg-transparent px-0 py-2.5 text-13.5 font-light tracking-6 text-fg shadow-none"
      >
        <SelectValue />
      </SelectTrigger>
      <SelectContent>
        {options.map((option) => (
          <SelectItem key={option} value={option} className="text-13.5">
            {option}
            {suffix}
          </SelectItem>
        ))}
      </SelectContent>
    </Select>
  );
}
