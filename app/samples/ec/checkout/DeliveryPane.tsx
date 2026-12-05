import { addDays, jpDate, ymd } from "~/samples/shared/dates";
import { Choice } from "~/samples/shared/form/Choice";
import { checkoutPage as text } from "../content/checkout";
import { control, option, optionInput, optionNote, options, optionTitle } from "../ui";
import { back, fieldset, legend, nav, next } from "./ui";
import { type Checkout, STEP } from "./useCheckout";

const dateChoices = (fastest: Date) =>
  Array.from({ length: text.delivery.pickDays }, (_, i) => {
    const date = addDays(fastest, i + 1);
    return { value: ymd(date), label: jpDate(date) };
  });

export function DeliveryPane({ form }: { form: Checkout }) {
  const { fastest } = form;
  return (
    <section>
      <fieldset className={fieldset}>
        <legend className={legend}>{text.delivery.dateLegend}</legend>
        <div className={options}>
          <Choice
            className={option}
            inputClassName={optionInput}
            type="radio"
            name="ddate"
            value="none"
            checked={form.dateMode === "none"}
            onChange={() => form.setDateMode("none")}
          >
            <b className={optionTitle}>{text.delivery.fastest}</b>
            <small className={optionNote}>
              {fastest ? text.delivery.fastestNote(fastest.getMonth() + 1, fastest.getDate()) : ""}
            </small>
          </Choice>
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
                {fastest &&
                  dateChoices(fastest).map((choice) => (
                    <option key={choice.value} value={choice.value}>
                      {choice.label}
                    </option>
                  ))}
              </select>
            </small>
          </Choice>
        </div>
      </fieldset>
      <fieldset className={fieldset}>
        <legend className={legend}>{text.delivery.timeLegend}</legend>
        <div className={options}>
          {text.delivery.times.map((time) => (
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
          <b className={optionTitle}>{text.delivery.gift}</b>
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
