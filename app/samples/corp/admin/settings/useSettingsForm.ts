import { toast } from "sonner";
import { adminPage } from "../../content/admin";
import { useDraft } from "../../hooks/useDraft";
import { startOfToday } from "../../lib/dates";
import { type OfficeData, officeActions, type Settings } from "../../store/office";
import { visitSlots } from "../../store/requests";

const PREVIEW_SLOTS = 8;

export function useSettingsForm(data: OfficeData) {
  const draft = useDraft<Settings>(data.settings);
  const settings = draft.value;
  const change = (patch: Partial<Settings>) => draft.set({ ...settings, ...patch });
  const noWeekday = settings.visitWeekdays.length === 0;
  return {
    settings,
    dirty: draft.dirty,
    noWeekday,
    preview: visitSlots(settings, data.visits, startOfToday(), PREVIEW_SLOTS),
    setReplyDays: (replyDays: number) => change({ replyDays }),
    setVisitTime: (visitTime: string) => change({ visitTime }),
    setLookahead: (visitLookahead: number) => change({ visitLookahead }),
    toggleWeekday: (day: number) =>
      change({
        visitWeekdays: settings.visitWeekdays.includes(day)
          ? settings.visitWeekdays.filter((item) => item !== day)
          : [...settings.visitWeekdays, day].sort(),
      }),
    discard: draft.reset,
    save: () => {
      if (noWeekday) return;
      officeActions.saveSettings(settings);
      draft.reset();
      toast.success(adminPage.common.saved);
    },
    reset: () => {
      officeActions.reset();
      draft.reset();
      toast.success(adminPage.settings.reset.done);
    },
  };
}
