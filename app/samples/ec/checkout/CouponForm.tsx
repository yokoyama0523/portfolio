import { type FormEvent, useState } from "react";
import { ShopInput } from "../components/form/ShopInput";
import { Note } from "../components/Note";
import { PlainButton } from "../components/PlainButton";
import { ShopButton } from "../components/ShopButton";
import { Label } from "../components/ui/label";
import { categories } from "../content/catalog";
import { checkoutPage as text } from "../content/checkout";
import { yen } from "../store/pricing";
import type { Checkout } from "./useCheckout";

const problemText = (form: Checkout) => {
  const found = form.couponProblem;
  if (!found) return "";
  const { problem, coupon } = found;
  const copy = text.coupon.problems;
  if (problem === "minimum") return copy.minimum(yen(coupon?.minimum ?? 0));
  if (problem === "target")
    return copy.target(categories.find((item) => item.id === coupon?.target)?.ja ?? "");
  return copy[problem];
};

export function CouponForm({ form }: { form: Checkout }) {
  const [code, setCode] = useState("");
  const apply = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (code.trim()) form.applyCoupon(code);
  };
  if (form.coupon)
    return (
      <div className="mt-3 flex items-start justify-between gap-3 border-t border-line pt-3 text-12">
        <div>
          <span className="font-en tracking-4">{form.coupon.code}</span>
          <Note>{text.coupon.applied(form.coupon.name)}</Note>
        </div>
        <PlainButton
          type="button"
          className="shrink-0 border-b border-ink text-12"
          onClick={form.removeCoupon}
        >
          {text.coupon.remove}
        </PlainButton>
      </div>
    );
  const problem = problemText(form);
  return (
    <form className="mt-3 border-t border-line pt-3" onSubmit={apply}>
      <Label htmlFor="coupon" className="block text-12 font-normal text-mute">
        {text.coupon.label}
      </Label>
      <div className="mt-1.5 flex gap-2">
        <ShopInput
          id="coupon"
          className="min-w-0 flex-1 py-2.25 font-en tracking-4 uppercase placeholder:font-f placeholder:tracking-2 placeholder:normal-case"
          value={code}
          placeholder={text.coupon.placeholder}
          autoComplete="off"
          aria-invalid={problem ? true : undefined}
          aria-describedby={problem ? "coupon-problem" : undefined}
          onChange={(event) => setCode(event.target.value)}
        />
        <ShopButton type="submit" tone="g" size="sm" className="shrink-0">
          {text.coupon.apply}
        </ShopButton>
      </div>
      {problem && (
        <Note id="coupon-problem" role="alert" tone="alert" className="mt-1.5">
          {problem}
        </Note>
      )}
    </form>
  );
}
