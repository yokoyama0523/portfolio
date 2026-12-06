import { useState } from "react";
import { marketingPage, type SegmentId } from "../../../content/office/marketing";
import { addDays, ymd } from "../../../lib/dates";
import type { Newsletter } from "../../../store/office/types";

const text = marketingPage.newsletters;
const [, defaultTime] = text.times;

export type Timing = "now" | "later";
export type LetterAction = "draft" | "send";

export function useNewsletterDraft(letter: Newsletter | undefined, preset: SegmentId, now: Date) {
  const scheduled = letter?.status === "scheduled";
  const [subject, setSubjectValue] = useState(letter?.subject ?? "");
  const [segment, setSegment] = useState<SegmentId>(letter?.segment ?? preset);
  const [body, setBody] = useState(letter?.body ?? "");
  const [timing, setTiming] = useState<Timing>(scheduled ? "later" : "now");
  const [date, setDate] = useState(() =>
    scheduled ? ymd(new Date(letter.at)) : ymd(addDays(now, 1)),
  );
  const [time, setTime] = useState(() =>
    scheduled ? new Date(letter.at).toTimeString().slice(0, 5) : defaultTime,
  );
  const [missing, setMissing] = useState(false);

  const setSubject = (value: string) => {
    setMissing(false);
    setSubjectValue(value);
  };

  const build = (action: LetterAction, reach: number): Newsletter | null => {
    if (!subject.trim()) {
      setMissing(true);
      return null;
    }
    const status = action === "draft" ? "draft" : timing === "later" ? "scheduled" : "sent";
    return {
      id: letter?.id ?? `N-${Date.now().toString(36)}`,
      subject: subject.trim(),
      segment,
      status,
      at:
        status === "scheduled"
          ? new Date(`${date}T${time}`).toISOString()
          : new Date().toISOString(),
      recipients: status === "sent" ? reach : 0,
      opens: 0,
      clicks: 0,
      sales: 0,
      body,
    };
  };

  return {
    subject,
    setSubject,
    segment,
    setSegment,
    body,
    setBody,
    timing,
    setTiming,
    date,
    setDate,
    time,
    setTime,
    missing,
    build,
  };
}

export type NewsletterDraft = ReturnType<typeof useNewsletterDraft>;
