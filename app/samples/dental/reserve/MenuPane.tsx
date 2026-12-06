import {
  Field,
  FieldContent,
  FieldDescription,
  FieldLabel,
  FieldTitle,
} from "../components/ui/field";
import { RadioGroup, RadioGroupItem } from "../components/ui/radio-group";
import { reserve } from "../content/reserve";
import { ReserveFieldset } from "./ReserveFieldset";
import { StepNav } from "./StepNav";
import { type ReserveForm, STEP } from "./useReserveForm";

type Option = { value: string; title: string; note: string };

type OptionsProps = {
  name: string;
  options: readonly Option[];
  value: string;
  onChange: (value: string) => void;
};

function Options({ name, options, value, onChange }: OptionsProps) {
  return (
    <RadioGroup
      name={name}
      value={value}
      onValueChange={onChange}
      className="grid-cols-2 gap-3 max-sm:grid-cols-1"
    >
      {options.map((option) => {
        const id = `${name}-${option.value}`;
        return (
          <FieldLabel
            key={option.value}
            htmlFor={id}
            className="w-full cursor-pointer bg-paper transition-choice hover:border-sky has-aria-checked:shadow-picked"
          >
            <Field orientation="horizontal" className="items-start gap-3.5">
              <RadioGroupItem id={id} value={option.value} className="mt-0.5 size-4.5 border-ink" />
              <FieldContent className="gap-0.5">
                <FieldTitle className="text-15 leading-relaxed font-medium text-ink">
                  {option.title}
                </FieldTitle>
                <FieldDescription className="text-12 leading-cozy text-ink-2">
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

export function MenuPane({ form }: { form: ReserveForm }) {
  const menus = reserve.menu.options.map((option) => ({ ...option, title: option.value }));
  return (
    <section>
      <ReserveFieldset legend={reserve.kind.legend}>
        <Options
          name="kind"
          options={reserve.kind.options}
          value={form.kind}
          onChange={form.setKind}
        />
      </ReserveFieldset>
      <ReserveFieldset legend={reserve.menu.legend} hint={reserve.menu.hint}>
        <Options name="menu" options={menus} value={form.menu} onChange={form.setMenu} />
      </ReserveFieldset>
      <StepNav next={{ label: reserve.menu.next, onClick: () => form.go(STEP.date) }} />
    </section>
  );
}
