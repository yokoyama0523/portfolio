import { useId, useState } from "react";
import { toast } from "sonner";
import { Button } from "../../components/ui/button";
import { FieldError } from "../../components/ui/field";
import { Input } from "../../components/ui/input";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "../../components/ui/select";
import { Textarea } from "../../components/ui/textarea";
import { adminPage } from "../../content/admin";
import { fromYmd, ymd } from "../../lib/dates";
import {
  type ClinicData,
  clinicActions,
  fits,
  freeChairs,
  type Kind,
  newId,
} from "../../store/clinic";
import { FormRow } from "../common/FormRow";
import type { Slot } from "../useAdminScreen";
import { WhenFields } from "./WhenFields";

const text = adminPage.drawer;
const L = text.labels;

type Props = { slot: Slot; data: ClinicData; onDone: (id: string) => void };

type Choice = { value: string; label: string };

function ChoiceField({
  id,
  label,
  value,
  options,
  onChange,
  className,
}: {
  id: string;
  label: string;
  value: string;
  options: Choice[];
  onChange: (value: string) => void;
  className?: string;
}) {
  return (
    <FormRow id={id} label={label} className={className}>
      <Select value={value} onValueChange={onChange}>
        <SelectTrigger id={id} className="w-full">
          <SelectValue />
        </SelectTrigger>
        <SelectContent>
          {options.map((option) => (
            <SelectItem key={option.value} value={option.value}>
              {option.label}
            </SelectItem>
          ))}
        </SelectContent>
      </Select>
    </FormRow>
  );
}

export function ReservationForm({ slot, data, onDone }: Props) {
  const id = useId();
  const [date, setDate] = useState(slot.date);
  const [time, setTime] = useState(slot.time);
  const [chair, setChair] = useState(slot.chair);
  const [minutes, setMinutes] = useState(30);
  const [kind, setKind] = useState<Kind>("再診");
  const [menu, setMenu] = useState(text.menus[0]);
  const [name, setName] = useState("");
  const [kana, setKana] = useState("");
  const [tel, setTel] = useState("");
  const [note, setNote] = useState("");
  const [tried, setTried] = useState(false);

  const open =
    fits(fromYmd(date), time, minutes, data.settings) &&
    freeChairs(data, date, time, minutes).includes(chair);
  const nameError = tried && !name.trim() ? text.nameRequired : undefined;

  const create = () => {
    setTried(true);
    if (!name.trim() || !open) return;
    const reservation = newId(date);
    clinicActions.add({
      id: reservation,
      date,
      time,
      minutes,
      chair,
      kind,
      menu,
      name: name.trim(),
      kana: kana.trim(),
      tel: tel.trim(),
      email: "",
      birth: "",
      who: "本人",
      note: note.trim(),
      status: "booked",
      source: "tel",
      createdAt: ymd(new Date()),
    });
    toast.success(text.done.created);
    onDone(reservation);
  };

  return (
    <>
      <WhenFields
        data={data}
        date={date}
        time={time}
        minutes={minutes}
        chair={chair}
        onDate={setDate}
        onTime={setTime}
        onChair={setChair}
      />
      <div className="grid grid-cols-2 gap-3">
        <ChoiceField
          id={`${id}-length`}
          label={L.length}
          value={String(minutes)}
          options={text.lengths.map((n) => ({ value: String(n), label: adminPage.minutes(n) }))}
          onChange={(value) => setMinutes(Number(value))}
        />
        <ChoiceField
          id={`${id}-kind`}
          label={L.kind}
          value={kind}
          options={text.kinds.map((k) => ({ value: k, label: k }))}
          onChange={(value) => setKind(value as Kind)}
        />
        <ChoiceField
          id={`${id}-menu`}
          label={L.menu}
          value={menu}
          options={text.menus.map((m) => ({ value: m, label: m }))}
          onChange={setMenu}
          className="col-span-full"
        />
      </div>
      <div className="grid gap-3">
        <FormRow id={`${id}-name`} label={L.name} error={nameError}>
          <Input
            id={`${id}-name`}
            value={name}
            aria-invalid={Boolean(nameError) || undefined}
            aria-describedby={nameError ? `${id}-name-error` : undefined}
            onChange={(e) => setName(e.target.value)}
          />
        </FormRow>
        <FormRow id={`${id}-kana`} label={L.kana}>
          <Input id={`${id}-kana`} value={kana} onChange={(e) => setKana(e.target.value)} />
        </FormRow>
        <FormRow id={`${id}-tel`} label={L.tel}>
          <Input id={`${id}-tel`} type="tel" value={tel} onChange={(e) => setTel(e.target.value)} />
        </FormRow>
        <FormRow id={`${id}-note`} label={L.note}>
          <Textarea id={`${id}-note`} value={note} onChange={(e) => setNote(e.target.value)} />
        </FormRow>
      </div>
      {tried && !open && <FieldError>{text.noFree}</FieldError>}
      <Button className="justify-self-start" onClick={create}>
        {text.create}
      </Button>
    </>
  );
}
