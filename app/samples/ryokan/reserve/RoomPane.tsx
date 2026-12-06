import type { ReactNode } from "react";
import { Img } from "../components/Img";
import { ToggleGroup, ToggleGroupItem } from "../components/ui/toggle-group";
import { reserve } from "../content/reserve";
import { yen } from "../content/rooms";
import { jpDate } from "../lib/dates";
import { isoToDate } from "./availability";
import { Chips } from "./Chips";
import { ReserveFieldset } from "./ReserveFieldset";
import { StepNav } from "./StepNav";
import { STEP, type StayForm } from "./useStayForm";

const text = reserve.room;

function BillLine({ label, note, amount }: { label: string; note?: string; amount: number }) {
  return (
    <div className="flex justify-between gap-3 py-1.5 text-13">
      <span>
        {label}
        {note && <small className="text-smaller text-fg-2">{note}</small>}
      </span>
      <span>{yen(amount)}</span>
    </div>
  );
}

function BillBox({ children }: { children: ReactNode }) {
  return <div className="max-w-form border border-line bg-white px-5.5 py-4.5">{children}</div>;
}

function Bill({ form }: { form: StayForm }) {
  const { room, bill } = form;
  if (!room || !bill) {
    return (
      <BillBox>
        <p className="py-1.5 text-13">{text.noRoom}</p>
      </BillBox>
    );
  }
  const kids = Number(form.kids);
  return (
    <BillBox>
      <BillLine label={text.adultsLine(room.name, form.adults, form.nights)} amount={bill.adults} />
      {kids > 0 && (
        <BillLine
          label={text.kidsLine(kids, form.nights)}
          note={text.kidsNote}
          amount={bill.kids}
        />
      )}
      <BillLine
        label={text.taxLabel}
        note={text.taxNote(form.people, form.nights)}
        amount={bill.tax}
      />
      <div className="mt-2 flex justify-between gap-3 border-t border-fg pt-3 pb-1.5 font-min text-18">
        <span>{text.totalLabel}</span>
        <span>{yen(form.total)}</span>
      </div>
    </BillBox>
  );
}

function Rooms({ form }: { form: StayForm }) {
  return (
    <ToggleGroup
      type="single"
      spacing={2}
      aria-label={text.legend}
      value={form.room?.id ?? ""}
      onValueChange={(value) => value && form.setRoomId(value)}
      className="grid w-full gap-3.5"
    >
      {form.choices.map(({ room, available, reason }) => (
        <ToggleGroupItem
          key={room.id}
          value={room.id}
          disabled={!available}
          className="grid h-auto w-full grid-cols-room items-center justify-normal gap-5 rounded-none border border-line bg-white p-3.5 text-left text-13.5 font-light whitespace-normal hover:bg-white hover:text-fg on:bg-white on:text-fg on:outline-2 on:-outline-offset-1 on:outline-fg on:outline-solid max-md:grid-cols-one max-md:gap-2.5"
        >
          <div className="aspect-4/3 overflow-hidden">
            <Img className="size-full object-cover" image={room.image} />
          </div>
          <div>
            <h3 className="font-min text-18 font-normal tracking-16">
              {room.name}
              <small className="ml-2.5 font-got text-11 tracking-14 text-fg-2">{room.count}</small>
            </h3>
            <p className="mt-1 text-12.5 text-fg-2">{room.text}</p>
            <p className="mt-1 text-12.5 text-fg-2">{text.capacity(room.capacity)}</p>
          </div>
          <div className="text-right whitespace-nowrap max-md:text-left">
            {available ? (
              <>
                <b className="block font-min text-20 font-normal tracking-4">{yen(room.price)}</b>
                <small className="text-11 text-fg-2">{text.perNight}</small>
              </>
            ) : (
              <span className="text-12 text-shu">{reason}</span>
            )}
          </div>
        </ToggleGroupItem>
      ))}
    </ToggleGroup>
  );
}

export function RoomPane({ form }: { form: StayForm }) {
  const stayLabel = form.date
    ? text.stayHint(jpDate(isoToDate(form.date)), form.nights, form.adults, Number(form.kids))
    : "";
  return (
    <section>
      <ReserveFieldset legend={text.legend} hint={stayLabel}>
        <Rooms form={form} />
      </ReserveFieldset>
      <ReserveFieldset legend={text.dinnerLegend}>
        <Chips
          label={text.dinnerLegend}
          options={text.dinners}
          value={form.dinner}
          onChange={form.setDinner}
        />
      </ReserveFieldset>
      <ReserveFieldset legend={text.pickupLegend}>
        <Chips
          label={text.pickupLegend}
          options={text.pickups}
          value={form.pickup}
          onChange={form.setPickup}
        />
      </ReserveFieldset>
      <ReserveFieldset legend={text.billLegend}>
        <Bill form={form} />
      </ReserveFieldset>
      <StepNav
        back={{ label: reserve.back, onClick: () => form.go(STEP.stay) }}
        next={{ label: text.next, disabled: !form.room, onClick: () => form.go(STEP.guest) }}
      />
    </section>
  );
}
