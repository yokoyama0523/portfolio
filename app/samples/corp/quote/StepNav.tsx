import { QuoteButton } from "./QuoteButton";

type Step = { label: string; onClick?: () => void };

type Props = { back?: Step; next: Step; submit?: boolean };

export function StepNav({ back, next, submit = false }: Props) {
  return (
    <div className="flex items-center justify-between gap-3 border-t border-line pt-5.5">
      {back ? (
        <QuoteButton type="button" tone="ghost" onClick={back.onClick}>
          {back.label}
        </QuoteButton>
      ) : (
        <span />
      )}
      <QuoteButton type={submit ? "submit" : "button"} onClick={next.onClick}>
        {next.label}
      </QuoteButton>
    </div>
  );
}
