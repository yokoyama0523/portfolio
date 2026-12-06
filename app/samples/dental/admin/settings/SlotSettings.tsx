import { useId } from "react";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "../../components/ui/select";
import { adminPage } from "../../content/admin";
import { FormRow } from "../common/FormRow";
import { Panel } from "../common/Panel";
import type { SettingsDraft } from "./useSettingsDraft";

const text = adminPage.settings;
const SLOTS = [15, 30, 60];
const CHAIRS = [1, 2, 3, 4, 5];

type Option = { value: number; label: string };

function NumberSelect({
  id,
  label,
  value,
  options,
  onChange,
}: {
  id: string;
  label: string;
  value: number;
  options: Option[];
  onChange: (value: number) => void;
}) {
  return (
    <FormRow id={id} label={label}>
      <Select value={String(value)} onValueChange={(next) => onChange(Number(next))}>
        <SelectTrigger id={id} className="w-full">
          <SelectValue />
        </SelectTrigger>
        <SelectContent>
          {options.map((option) => (
            <SelectItem key={option.value} value={String(option.value)}>
              {option.label}
            </SelectItem>
          ))}
        </SelectContent>
      </Select>
    </FormRow>
  );
}

export function SlotSettings({ settings }: { settings: SettingsDraft }) {
  const id = useId();
  const { draft, set } = settings;
  return (
    <Panel title={text.slotTitle}>
      <div className="grid grid-cols-3 gap-4 max-md:grid-cols-1">
        <NumberSelect
          id={`${id}-slot`}
          label={text.slotMinutes}
          value={draft.slotMinutes}
          options={SLOTS.map((n) => ({ value: n, label: adminPage.minutes(n) }))}
          onChange={(slotMinutes) => set({ slotMinutes })}
        />
        <NumberSelect
          id={`${id}-chairs`}
          label={text.chairs}
          value={draft.chairs}
          options={CHAIRS.map((n) => ({ value: n, label: String(n) }))}
          onChange={(chairs) => set({ chairs })}
        />
        <NumberSelect
          id={`${id}-ahead`}
          label={text.lookahead}
          value={draft.lookaheadDays}
          options={text.lookaheadOptions.map((n) => ({ value: n, label: text.days(n) }))}
          onChange={(lookaheadDays) => set({ lookaheadDays })}
        />
      </div>
    </Panel>
  );
}
