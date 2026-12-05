import { jpDate } from "~/samples/shared/dates";
import { Choice } from "~/samples/shared/form/Choice";
import { Img } from "~/samples/shared/Img";
import { reserve } from "../content/reserve";
import { yen } from "../content/rooms";
import { isoToDate } from "./availability";
import { fieldset, ghost, hidden, hint, legend, nav, option, options, primary } from "./ui";
import { STEP, type StayForm } from "./useStayForm";

const text = reserve.room;
const billBox = "max-w-form border border-line bg-white px-5.5 py-4.5";
const row = "flex justify-between gap-3";
const line = `${row} py-1.5 text-13`;
const note = "text-smaller text-fg-2";
const detail = "mt-1 text-12.5 text-fg-2";
const roomCard =
  "relative grid cursor-pointer grid-cols-room items-center gap-5 border border-line bg-white p-3.5 has-checked:outline-2 has-checked:-outline-offset-1 has-checked:outline-fg has-disabled:cursor-not-allowed has-disabled:opacity-50 has-focus-visible:outline-2 has-focus-visible:outline-shu max-md:grid-cols-one max-md:gap-2.5";

function Bill({ form }: { form: StayForm }) {
  const { room, bill } = form;
  if (!room || !bill) {
    return (
      <div className={billBox}>
        <div className={line}>
          <span>{text.noRoom}</span>
        </div>
      </div>
    );
  }
  const kids = Number(form.kids);
  return (
    <div className={billBox}>
      <div className={line}>
        <span>{text.adultsLine(room.name, form.adults, form.nights)}</span>
        <span>{yen(bill.adults)}</span>
      </div>
      {kids > 0 && (
        <div className={line}>
          <span>
            {text.kidsLine(kids, form.nights)}
            <small className={note}>{text.kidsNote}</small>
          </span>
          <span>{yen(bill.kids)}</span>
        </div>
      )}
      <div className={line}>
        <span>
          {text.taxLabel}
          <small className={note}>{text.taxNote(form.people, form.nights)}</small>
        </span>
        <span>{yen(bill.tax)}</span>
      </div>
      <div className={`${row} mt-2 border-t border-fg pt-3 pb-1.5 font-min text-18`}>
        <span>{text.totalLabel}</span>
        <span>{yen(form.total)}</span>
      </div>
    </div>
  );
}

export function RoomPane({ form }: { form: StayForm }) {
  const stayLabel = form.date
    ? text.stayHint(jpDate(isoToDate(form.date)), form.nights, form.adults, Number(form.kids))
    : "";
  return (
    <section>
      <fieldset className={fieldset}>
        <legend className={legend}>{text.legend}</legend>
        <p className={hint}>{stayLabel}</p>
        <div className="grid gap-3.5">
          {form.choices.map(({ room, available, reason }) => (
            <label key={room.id} className={roomCard}>
              <input
                type="radio"
                name="room"
                value={room.id}
                disabled={!available}
                checked={form.room?.id === room.id}
                onChange={() => form.setRoomId(room.id)}
                className={hidden}
              />
              <div className="aspect-4/3 overflow-hidden">
                <Img className="size-full object-cover" image={room.image} />
              </div>
              <div>
                <h3 className="font-min text-18 font-normal tracking-16">
                  {room.name}
                  <small className="ml-2.5 font-got text-11 tracking-14 text-fg-2">
                    {room.count}
                  </small>
                </h3>
                <p className={detail}>{room.text}</p>
                <p className={detail}>{text.capacity(room.capacity)}</p>
              </div>
              <div className="text-right whitespace-nowrap max-md:text-left">
                {available ? (
                  <>
                    <b className="block font-min text-20 font-normal tracking-4">
                      {yen(room.price)}
                    </b>
                    <small className="text-11 text-fg-2">{text.perNight}</small>
                  </>
                ) : (
                  <span className="text-12 text-shu">{reason}</span>
                )}
              </div>
            </label>
          ))}
        </div>
      </fieldset>
      <fieldset className={fieldset}>
        <legend className={legend}>{text.dinnerLegend}</legend>
        <div className={options}>
          {text.dinners.map((time) => (
            <Choice
              key={time}
              type="radio"
              name="dinner"
              value={time}
              checked={form.dinner === time}
              onChange={() => form.setDinner(time)}
              className={option}
              inputClassName={hidden}
            >
              {time}
            </Choice>
          ))}
        </div>
      </fieldset>
      <fieldset className={fieldset}>
        <legend className={legend}>{text.pickupLegend}</legend>
        <div className={options}>
          {text.pickups.map((pickup) => (
            <Choice
              key={pickup}
              type="radio"
              name="pickup"
              value={pickup}
              checked={form.pickup === pickup}
              onChange={() => form.setPickup(pickup)}
              className={option}
              inputClassName={hidden}
            >
              {pickup}
            </Choice>
          ))}
        </div>
      </fieldset>
      <fieldset className={fieldset}>
        <legend className={legend}>{text.billLegend}</legend>
        <Bill form={form} />
      </fieldset>
      <div className={nav}>
        <button type="button" className={ghost} onClick={() => form.go(STEP.stay)}>
          {reserve.back}
        </button>
        <button
          type="button"
          className={primary}
          disabled={!form.room}
          onClick={() => form.go(STEP.guest)}
        >
          {text.next}
        </button>
      </div>
    </section>
  );
}
