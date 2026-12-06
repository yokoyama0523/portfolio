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
  value: string;
  onChange: (value: string) => void;
};

export function ReserveSelect({ id, options, value, onChange }: Props) {
  return (
    <Select name={id} value={value} onValueChange={onChange}>
      <SelectTrigger
        id={id}
        className="min-h-12 w-full rounded-none border-0 border-b border-ink bg-transparent px-0 py-2.5 text-13.5 font-light text-ink shadow-none"
      >
        <SelectValue />
      </SelectTrigger>
      <SelectContent>
        {options.map((option) => (
          <SelectItem key={option} value={option} className="text-13.5">
            {option}
          </SelectItem>
        ))}
      </SelectContent>
    </Select>
  );
}
