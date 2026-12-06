import { CheckTile } from "../components/form/CheckTile";
import { ChoiceGroup } from "../components/form/ChoiceGroup";
import { ChoiceTile } from "../components/form/ChoiceTile";
import { ShopSelect } from "../components/form/ShopSelect";
import { Note } from "../components/Note";
import { NativeSelectOption } from "../components/ui/native-select";
import { checkoutPage as text } from "../content/checkout";
import { fromYmd, jpDate } from "../lib/dates";
import { yen } from "../store/pricing";
import { CheckoutSection } from "./CheckoutSection";
import { StepNav } from "./StepNav";
import { type Checkout, STEP } from "./useCheckout";

export function DeliveryPane({ form }: { form: Checkout }) {
  const { fastest, quote } = form;
  const giftFee = form.settings.giftFee;
  const dateMode = !form.canPick ? "none" : form.dateMode;
  return (
    <section>
      {quote?.zone && (
        <Note className="mb-4">
          {text.delivery.zone(
            quote.zone.name,
            quote.island,
            quote.fee ? yen(quote.fee) : text.summary.free,
          )}
        </Note>
      )}
      <CheckoutSection legend={text.delivery.dateLegend}>
        <ChoiceGroup
          value={dateMode}
          onValueChange={(value) => form.setDateMode(value === "pick" ? "pick" : "none")}
        >
          <ChoiceTile
            value="none"
            title={text.delivery.fastest}
            note={
              fastest ? text.delivery.fastestNote(fastest.getMonth() + 1, fastest.getDate()) : ""
            }
          />
          {form.canPick && (
            <ChoiceTile
              value="pick"
              title={text.delivery.pick}
              note={
                <ShopSelect
                  className="mt-1.5"
                  aria-label={text.delivery.pickLabel}
                  value={form.pickedDate}
                  onFocus={() => form.setDateMode("pick")}
                  onChange={(event) => form.setPickedDate(event.target.value)}
                >
                  {form.dates.map((value) => (
                    <NativeSelectOption key={value} value={value}>
                      {jpDate(fromYmd(value))}
                    </NativeSelectOption>
                  ))}
                </ShopSelect>
              }
            />
          )}
        </ChoiceGroup>
        {quote?.island && <Note className="mt-2.5">{text.delivery.island(quote.island)}</Note>}
      </CheckoutSection>
      {form.canPick && (
        <CheckoutSection legend={text.delivery.timeLegend}>
          <ChoiceGroup value={form.time} onValueChange={form.setTime}>
            {form.times.map((time) => (
              <ChoiceTile key={time} value={time} title={time} />
            ))}
          </ChoiceGroup>
        </CheckoutSection>
      )}
      <CheckoutSection legend={text.delivery.giftLegend}>
        <CheckTile
          id="gift"
          checked={form.gift}
          onChange={form.setGift}
          title={text.delivery.gift(giftFee ? yen(giftFee) : text.summary.free)}
          note={text.delivery.giftNote}
        />
      </CheckoutSection>
      <StepNav
        back={{ label: text.back, onClick: () => form.go(STEP.address) }}
        next={text.delivery.next}
        onNext={form.next}
      />
    </section>
  );
}
