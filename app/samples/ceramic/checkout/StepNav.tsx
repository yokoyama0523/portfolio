import { Link } from "react-router";
import { CheckoutButton } from "./CheckoutButton";

type Step = { label: string; onClick?: () => void; disabled?: boolean };

type Props = { back: Step & { to?: string }; next: Step; submit?: boolean };

export function StepNav({ back, next, submit = false }: Props) {
  return (
    <div className="flex justify-between gap-3 border-t border-line pt-5">
      {back.to ? (
        <CheckoutButton asChild tone="ghost">
          <Link to={back.to}>{back.label}</Link>
        </CheckoutButton>
      ) : (
        <CheckoutButton type="button" tone="ghost" onClick={back.onClick}>
          {back.label}
        </CheckoutButton>
      )}
      <CheckoutButton
        type={submit ? "submit" : "button"}
        disabled={next.disabled}
        onClick={next.onClick}
      >
        {next.label}
      </CheckoutButton>
    </div>
  );
}
