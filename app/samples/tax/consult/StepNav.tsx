import { ConsultButton } from "./ConsultButton";

type Step = { label: string; onClick?: () => void; disabled?: boolean };

type Props = { back?: Step; next: Step; submit?: boolean };

export function StepNav({ back, next, submit = false }: Props) {
  return (
    <div className="flex items-center justify-between gap-3 border-t border-line pt-5.5">
      {back ? (
        <ConsultButton type="button" tone="ghost" onClick={back.onClick}>
          {back.label}
        </ConsultButton>
      ) : (
        <span />
      )}
      <ConsultButton
        type={submit ? "submit" : "button"}
        disabled={next.disabled}
        onClick={next.onClick}
      >
        {next.label}
      </ConsultButton>
    </div>
  );
}
