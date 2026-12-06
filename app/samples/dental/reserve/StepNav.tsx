import { PillButton } from "../components/PillButton";

type Step = { label: string; onClick?: () => void; disabled?: boolean };

type Props = { back?: Step; next: Step; submit?: boolean };

export function StepNav({ back, next, submit = false }: Props) {
  return (
    <div className="flex items-center justify-between gap-4 border-t border-t-line pt-7">
      {back ? (
        <PillButton type="button" tone="line" className="max-sm:px-5" onClick={back.onClick}>
          {back.label}
        </PillButton>
      ) : (
        <span />
      )}
      <PillButton
        type={submit ? "submit" : "button"}
        className="max-sm:px-5"
        disabled={next.disabled}
        onClick={next.onClick}
      >
        {next.label}
      </PillButton>
    </div>
  );
}
