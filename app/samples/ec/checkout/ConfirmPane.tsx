import { AgreeCheck } from "../components/form/AgreeCheck";
import { PlainButton } from "../components/PlainButton";
import { UnderlineLink } from "../components/UnderlineLink";
import { checkoutPage as text } from "../content/checkout";
import { paths } from "../content/paths";
import { fromYmd } from "../lib/dates";
import { longDate } from "../store/dates";
import { yen } from "../store/pricing";
import { CheckoutSection } from "./CheckoutSection";
import { ConfirmRow } from "./ConfirmRow";
import { StepNav } from "./StepNav";
import { type Checkout, STEP } from "./useCheckout";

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
      <CheckoutSection legend={text.confirm.legend}>
        {rows.map((row) => (
          <ConfirmRow
            key={row.label}
            label={row.label}
            action={
              <PlainButton
                type="button"
                className="border-b border-line text-11.5 text-mute"
                onClick={() => form.go(row.step)}
              >
                {text.confirm.edit}
              </PlainButton>
            }
          >
            {row.body}
          </ConfirmRow>
        ))}
        <ConfirmRow label={text.confirm.total}>
          <span className="text-16 font-medium">
            {yen(form.totals.total)}
            <span className="ml-2 text-12 font-normal text-mute">
              {text.confirm.totalNote(form.totals.ship === 0)}
            </span>
          </span>
        </ConfirmRow>
      </CheckoutSection>
      <AgreeCheck id="agree" checked={form.agree} onChange={form.setAgree}>
        <UnderlineLink to={paths.guide("return")}>{text.confirm.agree.link}</UnderlineLink>
        {text.confirm.agree.after}
      </AgreeCheck>
      <StepNav
        back={{ label: text.back, onClick: () => form.go(STEP.payment) }}
        next={text.confirm.place}
        submit
        disabled={!form.agree}
      />
    </section>
  );
}
