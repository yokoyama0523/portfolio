export type StepState = "on" | "past" | undefined;

type Props = {
  labels: readonly string[];
  step: number;
  format?: (n: number, label: string) => string;
  pastClass?: string;
  className?: string;
  itemClassName?: (state: StepState) => string | undefined;
};

const numbered = (n: number, label: string) => `${n}　${label}`;

export function StepIndicator({
  labels,
  step,
  format = numbered,
  pastClass = "past",
  className = "steps",
  itemClassName = (state) => (state === "past" ? pastClass : state),
}: Props) {
  return (
    <ol className={className}>
      {labels.map((label, i) => {
        const n = i + 1;
        const state: StepState = n === step ? "on" : n < step ? "past" : undefined;
        return (
          <li
            key={label}
            className={itemClassName(state)}
            aria-current={n === step ? "step" : undefined}
          >
            {format(n, label)}
          </li>
        );
      })}
    </ol>
  );
}
