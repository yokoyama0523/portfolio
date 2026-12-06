import { ToggleGroup, ToggleGroupItem } from "../components/ui/toggle-group";

type Option = { value: string; label: string };

type Props = { label: string; options: readonly Option[] } & (
  | { type: "single"; value: string; onChange: (value: string) => void }
  | { type: "multiple"; value: string[]; onChange: (value: string[]) => void }
);

function Items({ options }: { options: readonly Option[] }) {
  return options.map((option) => (
    <ToggleGroupItem
      key={option.value}
      value={option.value}
      className="h-auto rounded-none border border-line bg-white px-4 py-2.25 text-13 font-light hover:bg-white hover:text-sumi on:border-sumi on:bg-sumi on:text-white"
    >
      {option.label}
    </ToggleGroupItem>
  ));
}

export function Chips(props: Props) {
  const className = "w-full flex-wrap gap-2.5";
  if (props.type === "multiple")
    return (
      <ToggleGroup
        type="multiple"
        spacing={2}
        aria-label={props.label}
        value={props.value}
        onValueChange={props.onChange}
        className={className}
      >
        <Items options={props.options} />
      </ToggleGroup>
    );
  return (
    <ToggleGroup
      type="single"
      spacing={2}
      aria-label={props.label}
      value={props.value}
      onValueChange={(value) => value && props.onChange(value)}
      className={className}
    >
      <Items options={props.options} />
    </ToggleGroup>
  );
}
