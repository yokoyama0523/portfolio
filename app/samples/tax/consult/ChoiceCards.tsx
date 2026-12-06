import {
  Field,
  FieldContent,
  FieldDescription,
  FieldLabel,
  FieldTitle,
} from "../components/ui/field";
import { RadioGroup, RadioGroupItem } from "../components/ui/radio-group";

type Option = { value: string; title: string; note: string };

type Props = {
  name: string;
  options: readonly Option[];
  value: string;
  onChange: (value: string) => void;
};

export function ChoiceCards({ name, options, value, onChange }: Props) {
  return (
    <RadioGroup
      name={name}
      value={value}
      onValueChange={onChange}
      className="grid-cols-opts gap-2.5"
    >
      {options.map((option, i) => {
        const id = `${name}-${i}`;
        return (
          <FieldLabel
            key={option.value}
            htmlFor={id}
            className="cursor-pointer rounded-none bg-white has-aria-checked:shadow-picked has-focus-visible:outline-2 has-focus-visible:outline-offset-2 has-focus-visible:outline-blue"
          >
            <Field orientation="horizontal">
              <RadioGroupItem id={id} value={option.value} className="sr-only" />
              <FieldContent className="gap-0">
                <FieldTitle className="text-14 leading-body font-bold">{option.title}</FieldTitle>
                <FieldDescription className="text-12 leading-body text-mute">
                  {option.note}
                </FieldDescription>
              </FieldContent>
            </Field>
          </FieldLabel>
        );
      })}
    </RadioGroup>
  );
}
