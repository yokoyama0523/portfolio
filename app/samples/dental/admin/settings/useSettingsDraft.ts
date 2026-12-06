import { useState } from "react";
import { toast } from "sonner";
import { adminPage } from "../../content/admin";
import {
  clinicActions,
  defaultSettings,
  type Part,
  type Session,
  type Settings,
  toMinutes,
} from "../../store/clinic";
import { DAY_NAMES, WEEK_ORDER } from "../../store/hours";

const text = adminPage.settings;
export const PARTS: Part[] = ["am", "pm"];

const problems = (settings: Settings) =>
  WEEK_ORDER.flatMap((day) => {
    const { am, pm } = settings.week[day];
    const name = DAY_NAMES[day];
    const list = PARTS.filter((part) => {
      const s = settings.week[day][part];
      return s.open && toMinutes(s.end) <= toMinutes(s.start);
    }).map((part) => text.orderError(name, text[part]));
    if (am.open && pm.open && toMinutes(pm.start) < toMinutes(am.end))
      list.push(text.overlapError(name));
    return list;
  });

export function useSettingsDraft(settings: Settings) {
  const [draft, setDraft] = useState(settings);
  const errors = problems(draft);
  const dirty = JSON.stringify(draft) !== JSON.stringify(settings);

  const set = (patch: Partial<Settings>) => setDraft((current) => ({ ...current, ...patch }));

  return {
    draft,
    errors,
    dirty,
    set,
    setSession: (day: number, part: Part, session: Session) =>
      set({
        week: draft.week.map((value, i) => (i === day ? { ...value, [part]: session } : value)),
      }),
    addHoliday: (date: string) => {
      if (!date || draft.holidays.includes(date)) return false;
      set({ holidays: [...draft.holidays, date].sort() });
      return true;
    },
    removeHoliday: (date: string) => set({ holidays: draft.holidays.filter((d) => d !== date) }),
    discard: () => setDraft(settings),
    save: () => {
      if (errors.length > 0) return;
      clinicActions.saveSettings(draft);
      toast.success(text.saved);
    },
    reset: () => {
      clinicActions.reset();
      setDraft(defaultSettings);
      toast.success(text.resetDone);
    },
  };
}

export type SettingsDraft = ReturnType<typeof useSettingsDraft>;
