import { useId } from "react";
import { FieldError } from "../../components/ui/field";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "../../components/ui/select";
import { adminPage } from "../../content/admin";
import { fromYmd } from "../../lib/dates";
import { type ClinicData, fits, freeChairs, slotTimes } from "../../store/clinic";
import { FormRow } from "../common/FormRow";
import { DateInput } from "../DateInput";

const text = adminPage.drawer;
const L = text.labels;

type Props = {
  data: ClinicData;
  date: string;
  time: string;
  minutes: number;
  chair: number;
  ignore?: string;
  onDate: (value: string) => void;
  onTime: (value: string) => void;
  onChair: (value: number) => void;
};

export function WhenFields({
  data,
  date,
  time,
  minutes,
  chair,
  ignore,
  onDate,
  onTime,
  onChair,
}: Props) {
  const id = useId();
  const day = fromYmd(date);
  const times = slotTimes(day, data.settings);
  const chairs = fits(day, time, minutes, data.settings)
    ? freeChairs(data, date, time, minutes, ignore)
    : [];
  return (
    <div className="grid gap-3">
      <div className="grid grid-cols-2 gap-3">
        <FormRow id={`${id}-date`} label={L.date} className="col-span-full">
          <DateInput id={`${id}-date`} label={L.date} value={date} onChange={onDate} />
        </FormRow>
        <FormRow id={`${id}-time`} label={L.time}>
          <Select value={time} onValueChange={onTime} disabled={times.length === 0}>
            <SelectTrigger id={`${id}-time`} className="w-full">
              <SelectValue placeholder={text.empty} />
            </SelectTrigger>
            <SelectContent>
              {times.map((t) => (
                <SelectItem key={t} value={t}>
                  {t}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </FormRow>
        <FormRow id={`${id}-chair`} label={L.chair}>
          <Select
            value={chairs.includes(chair) ? String(chair) : ""}
            onValueChange={(value) => onChair(Number(value))}
            disabled={chairs.length === 0}
          >
            <SelectTrigger id={`${id}-chair`} className="w-full">
              <SelectValue placeholder={text.empty} />
            </SelectTrigger>
            <SelectContent>
              {chairs.map((c) => (
                <SelectItem key={c} value={String(c)}>
                  {adminPage.chair(c)}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </FormRow>
      </div>
      {chairs.length === 0 && <FieldError>{text.noFree}</FieldError>}
    </div>
  );
}
