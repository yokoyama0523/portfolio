import type { ReactNode } from "react";
import { Link } from "react-router";
import { ShopButton } from "../components/ShopButton";

type Back = { label: ReactNode; to: string } | { label: ReactNode; onClick: () => void };

type Props = {
  back: Back;
  next: ReactNode;
  onNext?: () => void;
  submit?: boolean;
  disabled?: boolean;
};

export function StepNav({ back, next, onNext, submit = false, disabled }: Props) {
  return (
    <div className="flex justify-between gap-3 border-t border-line pt-5">
      {"to" in back ? (
        <ShopButton tone="g" asChild>
          <Link to={back.to}>{back.label}</Link>
        </ShopButton>
      ) : (
        <ShopButton tone="g" type="button" onClick={back.onClick}>
          {back.label}
        </ShopButton>
      )}
      <ShopButton type={submit ? "submit" : "button"} disabled={disabled} onClick={onNext}>
        {next}
      </ShopButton>
    </div>
  );
}
