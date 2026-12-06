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
        className="min-h-12 w-full rounded-input border-line bg-white px-3 py-2.5 text-13.5 tracking-normal text-fg shadow-none focus-visible:border-fg aria-invalid:border-fg data-placeholder:text-placeholder"
      >
        <SelectValue placeholder={placeholder} />
      </SelectTrigger>
      <SelectContent className="rounded-input">
        {options.map((option) => (
          <SelectItem key={option} value={option} className="text-13.5">
            {option}
          </SelectItem>
        ))}
      </SelectContent>
    </Select>
  );
}
