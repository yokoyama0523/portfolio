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
  placeholder?: string;
  required?: boolean;
  invalid?: boolean;
  triggerRef?: (element: HTMLElement | null) => void;
};

export function CheckoutSelect({
  id,
  options,
  value,
  onChange,
  placeholder,
  required,
  invalid,
  triggerRef,
}: Props) {
  return (
    <Select name={id} value={value} required={required} onValueChange={onChange}>
      <SelectTrigger
        ref={triggerRef}
        id={id}
        aria-invalid={invalid}
        aria-describedby={invalid ? `${id}-error` : undefined}
        className="min-h-11.25 w-full rounded-none border-0 border-b border-sumi bg-transparent px-0 py-2.25 text-13 font-light text-sumi shadow-none data-placeholder:text-placeholder"
      >
        <SelectValue placeholder={placeholder} />
      </SelectTrigger>
      <SelectContent className="rounded-none">
        {options.map((option) => (
          <SelectItem key={option} value={option} className="rounded-none text-13">
            {option}
          </SelectItem>
        ))}
      </SelectContent>
    </Select>
  );
}
