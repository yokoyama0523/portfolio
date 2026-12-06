import { Link } from "react-router";
import { checkoutPage as text } from "../content/checkout";
import { paths } from "../content/paths";
import { fromYmd } from "../lib/dates";
import { longDate } from "../store/dates";
import { yen } from "../store/pricing";
import { lineLink, note } from "../ui";
import { agree, agreeInput, back, fieldset, legend, nav, next } from "./ui";
import { type Checkout, STEP } from "./useCheckout";

const box =
  "mb-3 grid grid-cols-confirm items-start gap-x-3 gap-y-1.5 border border-line px-4 py-3.5 text-12.5";

export function ConfirmPane({ form }: { form: Checkout }) {
  const a = form.currentAddress();
  const last4 = form.card.values.cno.replace(/\D/g, "").slice(-4);
  const payName =
    form.pay === "card" ? text.confirm.payNames.card(last4) : text.confirm.payNames[form.pay];
  const date =
    form.canPick && form.dateMode === "pick"
      ? longDate(fromYmd(form.pickedDate))
      : text.delivery.fastest;
  const time = form.canPick && form.time !== text.delivery.none ? form.time : null;
  const rows = [
    {
      label: text.confirm.address,
      step: STEP.address,
      body: (
        <>
          {a.name}
          <br />〒{a.zip} {a.pref}
          {a.addr1} {a.addr2}
          <br />
          {a.tel}　{form.email}
        </>
      ),
    },
    {
      label: text.confirm.delivery,
      step: STEP.delivery,
      body: (
        <>
          {text.delivery.when(date, time)}
          {form.gift && (
            <>
              <br />
              {text.confirm.giftLine}
            </>
          )}
        </>
      ),
    },
    { label: text.confirm.payment, step: STEP.payment, body: payName },
  ];
  return (
    <section>
      <fieldset className={fieldset}>
        <legend className={legend}>{text.confirm.legend}</legend>
        {rows.map((row) => (
          <div key={row.label} className={box}>
            <b className="font-medium">{row.label}</b>
            <span>{row.body}</span>
            <button
              type="button"
              className="border-b border-line text-11.5 text-mute"
              onClick={() => form.go(row.step)}
            >
              {text.confirm.edit}
            </button>
          </div>
        ))}
        <div className={box}>
          <b className="font-medium">{text.confirm.total}</b>
          <span className="text-16 font-medium">
            {yen(form.totals.total)}
            <span className={`${note} ml-2`}>{text.confirm.totalNote(form.totals.ship === 0)}</span>
          </span>
          <span />
        </div>
      </fieldset>
      <label className={agree}>
        <input
          className={agreeInput}
          type="checkbox"
          checked={form.agree}
          onChange={(event) => form.setAgree(event.target.checked)}
        />
        <span>
          <Link className={lineLink} to={paths.guide("return")}>
            {text.confirm.agree.link}
          </Link>
          {text.confirm.agree.after}
        </span>
      </label>
      <div className={nav}>
        <button type="button" className={back} onClick={() => form.go(STEP.payment)}>
          {text.back}
        </button>
        <button type="submit" className={next} disabled={!form.agree}>
          {text.confirm.place}
        </button>
      </div>
    </section>
  );
}
