import { PlusIcon, XIcon } from "lucide-react";
import { useState } from "react";
import { Button } from "../../components/ui/button";
import { adminPage } from "../../content/admin";
import { fromYmd, jpDate } from "../../lib/dates";
import { Panel } from "../common/Panel";
import { DateInput } from "../DateInput";
import type { SettingsDraft } from "./useSettingsDraft";

const text = adminPage.settings;

export function HolidaySettings({ settings }: { settings: SettingsDraft }) {
  const [holiday, setHoliday] = useState("");
  const add = () => {
    if (settings.addHoliday(holiday)) setHoliday("");
  };
  return (
    <Panel title={text.holidaysTitle}>
      <div className="grid gap-4">
        <div className="flex flex-wrap items-center gap-2">
          <DateInput
            label={text.holidaysTitle}
            value={holiday}
            onChange={setHoliday}
            className="w-auto"
          />
          <Button variant="outline" disabled={!holiday} onClick={add}>
            <PlusIcon />
            {text.holidayAdd}
          </Button>
        </div>
        {settings.draft.holidays.length === 0 ? (
          <p className="text-sm text-muted-foreground">{text.holidayEmpty}</p>
        ) : (
          <ul className="max-w-95 divide-y border-y">
            {settings.draft.holidays.map((date) => (
              <li key={date} className="flex items-center justify-between py-1.5">
                {`${date.slice(0, 4)}年${jpDate(fromYmd(date))}`}
                <Button
                  variant="ghost"
                  size="sm"
                  aria-label={`${jpDate(fromYmd(date))}を${text.holidayRemove}`}
                  onClick={() => settings.removeHoliday(date)}
                >
                  <XIcon />
                  {text.holidayRemove}
                </Button>
              </li>
            ))}
          </ul>
        )}
      </div>
    </Panel>
  );
}
