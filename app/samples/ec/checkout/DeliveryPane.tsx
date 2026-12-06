import { Choice } from "../components/form/Choice";
import { checkoutPage as text } from "../content/checkout";
import { fromYmd, jpDate } from "../lib/dates";
import { yen } from "../store/pricing";
import { control, note, option, optionInput, optionNote, options, optionTitle } from "../ui";
import { back, fieldset, legend, nav, next } from "./ui";
import { type Checkout, STEP } from "./useCheckout";

export function DeliveryPane({ form }: { form: Checkout }) {
  const { fastest, quote } = form;
  const giftFee = form.settings.giftFee;
  return (
    <section>
      {quote?.zone && (
        <p className={`${note} mb-4`}>
          {text.delivery.zone(
            quote.zone.name,
            quote.island,
            quote.fee ? yen(quote.fee) : text.summary.free,
          )}
        </p>
      )}
      <fieldset className={fieldset}>
        <legend className={legend}>{text.delivery.dateLegend}</legend>
        <div className={options}>
          <Choice
            className={option}
            inputClassName={optionInput}
            type="radio"
            name="ddate"
            value="none"
            checked={!form.canPick || form.dateMode === "none"}
            onChange={() => form.setDateMode("none")}
          >
            <b className={optionTitle}>{text.delivery.fastest}</b>
            <small className={optionNote}>
              {fastest ? text.delivery.fastestNote(fastest.getMonth() + 1, fastest.getDate()) : ""}
            </small>
          </Choice>
          {form.canPick && (
            <Choice
              className={option}
              inputClassName={optionInput}
              type="radio"
              name="ddate"
              value="pick"
              checked={form.dateMode === "pick"}
              onChange={() => form.setDateMode("pick")}
            >
              <b className={optionTitle}>{text.delivery.pick}</b>
              <small className={optionNote}>
                <select
                  className={control}
                  aria-label={text.delivery.pickLabel}
                  value={form.pickedDate}
                  onFocus={() => form.setDateMode("pick")}
                  onChange={(event) => form.setPickedDate(event.target.value)}
                >
                  {form.dates.map((value) => (
                    <option key={value} value={value}>
                      {jpDate(fromYmd(value))}
                    </option>
                  ))}
                </select>
              </small>
            </Choice>
          )}
        </div>
        {quote?.island && <p className={`${note} mt-2.5`}>{text.delivery.island(quote.island)}</p>}
      </fieldset>
      {form.canPick && (
        <fieldset className={fieldset}>
          <legend className={legend}>{text.delivery.timeLegend}</legend>
          <div className={options}>
            {form.times.map((time) => (
              <Choice
                className={option}
                inputClassName={optionInput}
                key={time}
                type="radio"
                name="dtime"
                value={time}
                checked={form.time === time}
                onChange={() => form.setTime(time)}
              >
                <b className={optionTitle}>{time}</b>
              </Choice>
            ))}
          </div>
        </fieldset>
      )}
      <fieldset className={fieldset}>
        <legend className={legend}>{text.delivery.giftLegend}</legend>
        <Choice
          className={option}
          inputClassName={optionInput}
          type="checkbox"
          name="gift"
          value="gift"
          checked={form.gift}
          onChange={() => form.setGift(!form.gift)}
        >
          <b className={optionTitle}>
            {text.delivery.gift(giftFee ? yen(giftFee) : text.summary.free)}
          </b>
          <small className={optionNote}>{text.delivery.giftNote}</small>
        </Choice>
      </fieldset>
      <div className={nav}>
        <button type="button" className={back} onClick={() => form.go(STEP.address)}>
          {text.back}
        </button>
        <button type="button" className={next} onClick={form.next}>
          {text.delivery.next}
        </button>
      </div>
    </section>
  );
}
