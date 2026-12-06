import { useState } from "react";
import { Link, useNavigate, useSearchParams } from "react-router";
import { marketingPage, type SegmentId, segmentRules } from "../../content/office/marketing";
import { paths } from "../../content/paths";
import { addDays, ymd } from "../../lib/dates";
import { useOffice } from "../../store/office/OfficeContext";
import { membersOf, reachOf } from "../../store/office/segments";
import type { Newsletter } from "../../store/office/types";
import { yen } from "../../store/pricing";
import { useShop } from "../../store/ShopContext";
import { useToast } from "../../ui/ToastContext";
import { PlusIcon } from "../Icons";
import {
  BackLink,
  Badge,
  Field,
  Kpi,
  KpiRow,
  Lead,
  Panel,
  ratio,
  Tabs,
  type Tone,
  useNow,
} from "../kit";
import { compactYen, timeStamp } from "../stats";
import {
  card,
  control,
  empty,
  mute,
  primary,
  quiet,
  row,
  rowLink,
  secondary,
  selectControl,
  tableBase,
  tableWrap,
  td,
  tdRight,
  th,
  thRight,
} from "../ui";

const text = marketingPage.newsletters;
const editor = text.editor;
const c = text.columns;
const RECENT = 3;
const MONTH = 30;

const tones: Record<Newsletter["status"], Tone> = {
  sent: "ok",
  scheduled: "info",
  draft: "neutral",
};

const segmentName = (id: string) => segmentRules.find((rule) => rule.id === id)?.name ?? id;

const fill = (body: string, name: string, url: string) =>
  body.replaceAll("{{name}}", name).replaceAll("{{shop_url}}", url);

type EditorProps = { letter: Newsletter | null; preset: SegmentId; onDone: () => void };

function Editor({ letter, preset, onDone }: EditorProps) {
  const office = useOffice();
  const { users, orders } = useShop();
  const toast = useToast();
  const now = useNow() ?? new Date();
  const [subject, setSubject] = useState(letter?.subject ?? "");
  const [segment, setSegment] = useState<SegmentId>(letter?.segment ?? preset);
  const [body, setBody] = useState(letter?.body ?? "");
  const [timing, setTiming] = useState<"now" | "later">(
    letter?.status === "scheduled" ? "later" : "now",
  );
  const [date, setDate] = useState(() =>
    letter?.status === "scheduled" ? ymd(new Date(letter.at)) : ymd(addDays(new Date(), 1)),
  );
  const [time, setTime] = useState(() =>
    letter?.status === "scheduled" ? new Date(letter.at).toTimeString().slice(0, 5) : text.times[1],
  );
  const [missing, setMissing] = useState(false);
  const members = membersOf(users, orders.all);
  const reach = reachOf(members, segment, now);
  const readOnly = letter?.status === "sent";

  const store = (status: Newsletter["status"], at: string, recipients = 0) => {
    const entry: Newsletter = {
      id: letter?.id ?? `N-${Date.now().toString(36)}`,
      subject: subject.trim(),
      segment,
      status,
      at,
      recipients,
      opens: 0,
      clicks: 0,
      sales: 0,
      body,
    };
    office.update("newsletters", (list) =>
      letter ? list.map((item) => (item.id === letter.id ? entry : item)) : [entry, ...list],
    );
  };
  const act = (kind: "draft" | "send") => {
    if (!subject.trim()) {
      setMissing(true);
      return;
    }
    if (kind === "draft") {
      store("draft", new Date().toISOString());
      toast(editor.saved);
    } else if (timing === "later") {
      store("scheduled", new Date(`${date}T${time}`).toISOString());
      toast(editor.scheduled);
    } else {
      store("sent", new Date().toISOString(), reach);
      toast(editor.sent(reach));
    }
    onDone();
  };

  if (readOnly && letter)
    return (
      <>
        <KpiRow>
          <Kpi label={c.recipients} value={text.people(letter.recipients)} />
          <Kpi
            label={c.open}
            value={ratio(letter.opens, letter.recipients)}
            note={text.people(letter.opens)}
          />
          <Kpi
            label={c.click}
            value={ratio(letter.clicks, letter.recipients)}
            note={text.people(letter.clicks)}
          />
          <Kpi label={c.sales} value={letter.sales ? compactYen(letter.sales) : text.none} />
        </KpiRow>
        <Panel title={letter.subject} action={<Badge tone="ok">{text.status.sent}</Badge>}>
          <p className={`${mute} mb-4`}>
            {segmentName(letter.segment)}　{timeStamp(letter.at)}
          </p>
          <p className="max-w-lead text-13 leading-cozy whitespace-pre-wrap">
            {fill(letter.body, editor.previewName, paths.home)}
          </p>
        </Panel>
      </>
    );

  return (
    <div className="grid grid-cols-page items-start gap-4 max-md:grid-cols-one">
      <Panel>
        <div className="grid grid-cols-one gap-4">
          <Field
            label={editor.subject}
            error={missing && !subject.trim() ? editor.needSubject : undefined}
          >
            <input
              className={control}
              value={subject}
              aria-invalid={missing && !subject.trim() ? true : undefined}
              onChange={(event) => {
                setMissing(false);
                setSubject(event.target.value);
              }}
            />
          </Field>
          <Field label={editor.segment} hint={editor.reach(reach)}>
            <select
              className={selectControl}
              value={segment}
              onChange={(event) => setSegment(event.target.value as SegmentId)}
            >
              {segmentRules.map((rule) => (
                <option key={rule.id} value={rule.id}>
                  {rule.name}
                </option>
              ))}
            </select>
          </Field>
          <Field label={editor.body} hint={editor.bodyHint}>
            <textarea
              className={`${control} h-auto min-h-60 py-2 leading-relaxed`}
              value={body}
              onChange={(event) => setBody(event.target.value)}
            />
          </Field>
          <fieldset className="grid gap-2">
            <legend className="mb-1.5 text-12 text-body-soft">{editor.when}</legend>
            {(["now", "later"] as const).map((value) => (
              <label key={value} className="flex items-center gap-2.5 text-12.5">
                <input
                  type="radio"
                  name="timing"
                  className="size-3.5 accent-ink"
                  checked={timing === value}
                  onChange={() => setTiming(value)}
                />
                {editor[value]}
              </label>
            ))}
            {timing === "later" && (
              <div className="mt-1 flex flex-wrap gap-2">
                <input
                  className={`${control} font-en`}
                  type="date"
                  aria-label={editor.date}
                  min={ymd(now)}
                  value={date}
                  onChange={(event) => setDate(event.target.value)}
                />
                <select
                  className={selectControl}
                  aria-label={editor.time}
                  value={time}
                  onChange={(event) => setTime(event.target.value)}
                >
                  {text.times.map((item) => (
                    <option key={item}>{item}</option>
                  ))}
                </select>
              </div>
            )}
          </fieldset>
          <div className="flex flex-wrap items-center gap-2 border-t border-line pt-4">
            {letter && (
              <button
                type="button"
                className={`${quiet} text-sale hover:text-sale`}
                onClick={() => {
                  if (!window.confirm(editor.removeConfirm)) return;
                  office.update("newsletters", (list) =>
                    list.filter((item) => item.id !== letter.id),
                  );
                  toast(editor.removed);
                  onDone();
                }}
              >
                {editor.remove}
              </button>
            )}
            <span className="flex-1" />
            <button type="button" className={secondary} onClick={() => act("draft")}>
              {editor.draft}
            </button>
            <button type="button" className={primary} onClick={() => act("send")}>
              {timing === "later" ? editor.schedule : editor.send}
            </button>
          </div>
        </div>
      </Panel>
      <Panel title={editor.preview} className="sticky top-24 max-md:static">
        <div className="rounded-tab border border-line">
          <div className="grid gap-0.5 border-b border-line px-4 py-3">
            <span className={`${mute} font-en`}>ASAGI &lt;news@asagi.example&gt;</span>
            <span className="text-13 font-medium">{subject || editor.subject}</span>
          </div>
          <div className="px-4 py-5">
            <p className="mb-5 text-center font-display text-18 tracking-20 opsz-28">ASAGI</p>
            <p className="text-12.5 leading-cozy whitespace-pre-wrap">
              {fill(body, editor.previewName, paths.home)}
            </p>
          </div>
        </div>
      </Panel>
    </div>
  );
}

export function Newsletters() {
  const office = useOffice();
  const { users } = useShop();
  const now = useNow() ?? new Date();
  const navigate = useNavigate();
  const [params] = useSearchParams();
  const [tab, setTab] = useState("");
  const letters = [...(office.data?.newsletters ?? [])].sort((a, b) => b.at.localeCompare(a.at));
  const editing = params.get("edit");
  const done = () => navigate(paths.admin("marketing"));

  if (editing) {
    const letter = letters.find((item) => item.id === editing) ?? null;
    const preset = params.get("segment");
    return (
      <>
        <BackLink to={paths.admin("marketing")} label={marketingPage.back} />
        <h2 className="mb-4 text-15 font-medium">{letter ? editor.editTitle : editor.newTitle}</h2>
        <Editor
          key={editing}
          letter={letter}
          preset={segmentRules.find((rule) => rule.id === preset)?.id ?? "all"}
          onDone={done}
        />
      </>
    );
  }

  const sent = letters.filter((item) => item.status === "sent");
  const recent = sent.slice(0, RECENT);
  const since = addDays(now, -MONTH).toISOString();
  const rows = letters.filter((item) => !tab || item.status === tab);
  const subscribers = Object.values(users).filter((user) => user.news).length;

  return (
    <>
      <div className="mb-4 flex flex-wrap items-start justify-between gap-3">
        <Lead>{text.lead}</Lead>
        <Link className={primary} to={paths.admin("marketing", "", "edit=new")}>
          <PlusIcon className="size-3.5" />
          {text.create}
        </Link>
      </div>
      <KpiRow>
        <Kpi label={text.stats.subscribers} value={text.people(subscribers)} />
        <Kpi
          label={text.stats.open}
          value={ratio(
            recent.reduce((sum, item) => sum + item.opens, 0),
            recent.reduce((sum, item) => sum + item.recipients, 0),
          )}
        />
        <Kpi
          label={text.stats.sales}
          value={yen(
            sent.filter((item) => item.at >= since).reduce((sum, item) => sum + item.sales, 0),
          )}
        />
      </KpiRow>
      <section className={card}>
        <div className="px-5 pt-3">
          <Tabs
            items={text.tabs.map((item) => ({
              ...item,
              count: letters.filter((letter) => !item.id || letter.status === item.id).length,
            }))}
            value={tab}
            label={text.lead}
            onChange={setTab}
          />
        </div>
        <div className={tableWrap}>
          <table className={tableBase}>
            <thead>
              <tr>
                <th className={th}>{c.subject}</th>
                <th className={th}>{c.segment}</th>
                <th className={th}>{c.at}</th>
                <th className={thRight}>{c.recipients}</th>
                <th className={thRight}>{c.open}</th>
                <th className={thRight}>{c.click}</th>
                <th className={thRight}>{c.sales}</th>
                <th className={th}>{c.status}</th>
              </tr>
            </thead>
            <tbody>
              {rows.map((letter) => {
                const isSent = letter.status === "sent";
                return (
                  <tr key={letter.id} className={row}>
                    <td className={td}>
                      <Link
                        className={`${rowLink} font-f font-normal whitespace-normal`}
                        to={paths.admin("marketing", "", `edit=${letter.id}`)}
                      >
                        {letter.subject}
                      </Link>
                    </td>
                    <td className={`${td} whitespace-nowrap`}>{segmentName(letter.segment)}</td>
                    <td className={`${td} font-en whitespace-nowrap text-mute tabular-nums`}>
                      {letter.status === "draft" ? text.none : timeStamp(letter.at)}
                    </td>
                    <td className={tdRight}>
                      {isSent ? text.people(letter.recipients) : text.none}
                    </td>
                    <td className={tdRight}>
                      {isSent ? ratio(letter.opens, letter.recipients) : text.none}
                    </td>
                    <td className={tdRight}>
                      {isSent ? ratio(letter.clicks, letter.recipients) : text.none}
                    </td>
                    <td className={tdRight}>{letter.sales ? yen(letter.sales) : text.none}</td>
                    <td className={td}>
                      <Badge tone={tones[letter.status]}>{text.status[letter.status]}</Badge>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
          {rows.length === 0 && <p className={empty}>{text.empty}</p>}
        </div>
      </section>
    </>
  );
}
