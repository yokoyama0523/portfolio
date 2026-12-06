import { type FormEvent, useState } from "react";
import { categories } from "../content/catalog";
import { checkoutPage as text } from "../content/checkout";
import { yen } from "../store/pricing";
import { alert, btn, label, note } from "../ui";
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
        <p>
          <span className="font-en tracking-4">{form.coupon.code}</span>
          <span className={`${note} block`}>{text.coupon.applied(form.coupon.name)}</span>
        </p>
        <button
          type="button"
          className="shrink-0 border-b border-ink text-12"
          onClick={form.removeCoupon}
        >
          {text.coupon.remove}
        </button>
      </div>
    );
  const problem = problemText(form);
  return (
    <form className="mt-3 border-t border-line pt-3" onSubmit={apply}>
      <label htmlFor="coupon" className={label}>
        {text.coupon.label}
      </label>
      <div className="mt-1.5 flex gap-2">
        <input
          id="coupon"
          className="min-w-0 flex-1 border border-line bg-w px-3 py-2.25 font-en text-14 tracking-4 uppercase placeholder:font-f placeholder:tracking-2 placeholder:text-placeholder placeholder:normal-case aria-invalid:border-sale"
          value={code}
          placeholder={text.coupon.placeholder}
          autoComplete="off"
          aria-invalid={problem ? true : undefined}
          aria-describedby={problem ? "coupon-problem" : undefined}
          onChange={(event) => setCode(event.target.value)}
        />
        <button type="submit" className={btn("g", "sm", "inline-flex shrink-0")}>
          {text.coupon.apply}
        </button>
      </div>
      {problem && (
        <p id="coupon-problem" role="alert" className={`${alert} mt-1.5`}>
          {problem}
        </p>
      )}
    </form>
  );
}
