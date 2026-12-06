import { Label } from "../components/ui/label";
import { RadioGroup, RadioGroupItem } from "../components/ui/radio-group";

type Option = { value: string; title: string; note: string; price?: string };

type Props = {
  name: string;
  label: string;
  options: readonly Option[];
  value: string;
  onChange: (value: string) => void;
};

export function OptionCards({ name, label, options, value, onChange }: Props) {
  return (
    <RadioGroup
      name={name}
      aria-label={label}
      value={value}
      onValueChange={onChange}
      className="gap-2.5"
    >
      {options.map((option, i) => {
        const id = `${name}-${i}`;
        return (
          <Label
            key={option.value}
            htmlFor={id}
            className="grid cursor-pointer grid-cols-option items-center gap-3 rounded-card border border-line bg-white px-3.5 py-3 text-13.5 leading-body font-normal has-aria-checked:border-fg has-aria-checked:shadow-picked"
          >
            <RadioGroupItem
              id={id}
              value={option.value}
              className="size-4 border-fg text-fg shadow-none"
            />
            <span>
              <b className="block font-medium">{option.title}</b>
              <small className="text-11.5 text-fg-2">{option.note}</small>
            </span>
            <span className="font-en text-16">{option.price}</span>
          </Label>
        );
      })}
    </RadioGroup>
  );
}
