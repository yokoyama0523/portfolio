import { useState } from "react";
import { Link, useSearchParams } from "react-router";
import { customersPage, inquiryTopics } from "../../content/office/customers";
import { paths } from "../../content/paths";
import { useOffice } from "../../store/office/OfficeContext";
import type { Inquiry, InquiryStatus } from "../../store/office/types";
import { useToast } from "../../ui/ToastContext";
import { Badge, Lead, Tabs, type Tone } from "../kit";
import { initialOf, timeStamp } from "../stats";
import {
  avatar,
  card,
  control,
  empty,
  mute,
  primary,
  quiet,
  secondary,
  selectControl,
} from "../ui";
import { customerHref } from "./CustomerList";

const text = customersPage.inquiries;

export const inquiryTone: Record<InquiryStatus, Tone> = {
  open: "warn",
  pending: "info",
  closed: "ok",
};

const topicOf = (id: string) => inquiryTopics.find((item) => item.id === id)?.label ?? id;

function Thread({ inquiry }: { inquiry: Inquiry }) {
  const office = useOffice();
  const toast = useToast();
  const [reply, setReply] = useState("");
  const staff = office.data?.staff.filter((member) => member.active) ?? [];
  const save = (changes: Partial<Inquiry>) =>
    office.update("inquiries", (list) =>
      list.map((item) => (item.id === inquiry.id ? { ...item, ...changes } : item)),
    );
  const send = () => {
    const by = inquiry.assignee || text.staffName;
    save({
      status: "pending",
      assignee: by,
      messages: [
        ...inquiry.messages,
        { from: "staff", at: new Date().toISOString(), body: reply.trim(), by },
      ],
    });
    setReply("");
    toast(text.sent);
  };
  return (
    <section className={`${card} flex min-h-thread flex-col`}>
      <header className="grid gap-3 border-b border-line px-5 py-4">
        <div className="flex flex-wrap items-start justify-between gap-3">
          <div className="grid gap-1">
            <h2 className="text-15 font-medium">{inquiry.subject}</h2>
            <p className={`${mute} flex flex-wrap gap-x-3 gap-y-1`}>
              <span className="font-en">{inquiry.id}</span>
              <span>{topicOf(inquiry.topic)}</span>
              <span className="font-en">{timeStamp(inquiry.at)}</span>
            </p>
          </div>
          <Badge tone={inquiryTone[inquiry.status]}>{text.status[inquiry.status]}</Badge>
        </div>
        <div className="flex flex-wrap items-center gap-x-5 gap-y-2 text-12.5">
          <span className="flex items-center gap-2">
            <span className={mute}>{text.customer}</span>
            <Link className="underline-offset-4 hover:underline" to={customerHref(inquiry.email)}>
              {inquiry.name}
            </Link>
          </span>
          {inquiry.orderNo && (
            <span className="flex items-center gap-2">
              <span className={mute}>{text.order}</span>
              <Link
                className="font-en underline-offset-4 hover:underline"
                to={paths.admin("orders", "detail", `no=${inquiry.orderNo}`)}
              >
                {inquiry.orderNo}
              </Link>
            </span>
          )}
          <label className="flex items-center gap-2">
            <span className={mute}>{text.assignee}</span>
            <select
              className={`${selectControl} h-8`}
              value={inquiry.assignee}
              onChange={(event) => save({ assignee: event.target.value })}
            >
              <option value="">{text.unassigned}</option>
              {staff.map((member) => (
                <option key={member.id} value={member.name}>
                  {member.name}
                </option>
              ))}
            </select>
          </label>
        </div>
      </header>
      <ol className="grid flex-1 content-start gap-4 px-5 py-5">
        {inquiry.messages.map((message) => (
          <li
            key={`${message.from}-${message.at}`}
            className={`flex max-w-panel gap-3 ${message.from === "staff" ? "flex-row-reverse justify-self-end" : ""}`}
          >
            <i className={avatar}>{initialOf(message.by)}</i>
            <div className="grid gap-1">
              <p
                className={`rounded-card px-4 py-3 text-12.5 leading-relaxed whitespace-pre-wrap ${message.from === "staff" ? "bg-ink text-w" : "bg-admin-bg"}`}
              >
                {message.body}
              </p>
              <span className={`${mute} font-en ${message.from === "staff" ? "text-right" : ""}`}>
                {message.by}　{timeStamp(message.at)}
              </span>
            </div>
          </li>
        ))}
      </ol>
      <form
        className="grid gap-2 border-t border-line px-5 py-4"
        onSubmit={(event) => {
          event.preventDefault();
          if (reply.trim()) send();
        }}
      >
        <div className="flex flex-wrap items-center gap-2">
          <span className={mute}>{text.templates}</span>
          {text.templateList.map((template) => (
            <button
              key={template.label}
              type="button"
              className={`${secondary} h-7 px-2.5 text-11.5`}
              onClick={() =>
                setReply((current) => (current ? `${current}\n${template.body}` : template.body))
              }
            >
              {template.label}
            </button>
          ))}
        </div>
        <textarea
          className={`${control} h-auto min-h-24 py-2 leading-relaxed`}
          aria-label={text.reply}
          placeholder={text.replyPlaceholder}
          value={reply}
          onChange={(event) => setReply(event.target.value)}
        />
        <div className="flex flex-wrap items-center justify-end gap-2">
          {inquiry.status === "closed" ? (
            <button type="button" className={quiet} onClick={() => save({ status: "pending" })}>
              {text.reopen}
            </button>
          ) : (
            <button
              type="button"
              className={secondary}
              onClick={() => {
                save({ status: "closed" });
                toast(text.closed);
              }}
            >
              {text.close}
            </button>
          )}
          <button type="submit" className={primary} disabled={!reply.trim()}>
            {text.send}
          </button>
        </div>
      </form>
    </section>
  );
}

export function Inquiries() {
  const office = useOffice();
  const [params, setParams] = useSearchParams();
  const all = [...(office.data?.inquiries ?? [])].sort((a, b) => {
    const last = (item: Inquiry) => item.messages.at(-1)?.at ?? item.at;
    return last(b).localeCompare(last(a));
  });
  const wanted = all.find((item) => item.id === params.get("id"));
  const [tab, setTab] = useState<string>(wanted ? "" : text.tabs[0].id);
  const rows = all.filter((item) => !tab || item.status === tab);
  const selected = wanted ?? rows[0] ?? null;
  return (
    <>
      <Lead>{text.lead}</Lead>
      <div className="grid grid-cols-inbox items-start gap-4 max-md:grid-cols-one">
        <section className={card}>
          <div className="px-4 pt-3">
            <Tabs
              items={text.tabs.map((item) => ({
                ...item,
                count: all.filter((entry) => !item.id || entry.status === item.id).length,
              }))}
              value={tab}
              label={text.lead}
              onChange={(id) => {
                setTab(id);
                setParams({}, { replace: true });
              }}
            />
          </div>
          <ul className="grid grid-cols-one">
            {rows.map((item) => {
              const last = item.messages.at(-1);
              return (
                <li key={item.id} className="border-b border-line last:border-b-0">
                  <button
                    type="button"
                    aria-current={selected?.id === item.id ? "true" : undefined}
                    className="grid w-full grid-cols-one gap-1 px-4 py-3 text-left transition-colors hover:bg-admin-row current:bg-admin-bg"
                    onClick={() => setParams({ id: item.id }, { replace: true })}
                  >
                    <span className="flex items-center justify-between gap-2">
                      <span className="truncate text-12.5 font-medium">{item.name}</span>
                      <span className={`${mute} shrink-0 font-en`}>
                        {timeStamp(last?.at ?? item.at).slice(5)}
                      </span>
                    </span>
                    <span className="truncate text-12.5">{item.subject}</span>
                    <span className="flex min-w-0 items-center gap-2">
                      <Badge tone={inquiryTone[item.status]}>{text.status[item.status]}</Badge>
                      <span className={`${mute} truncate`}>{last?.body}</span>
                    </span>
                  </button>
                </li>
              );
            })}
          </ul>
          {rows.length === 0 && <p className={empty}>{text.empty}</p>}
        </section>
        {selected ? (
          <Thread key={selected.id} inquiry={selected} />
        ) : (
          <p className={`${card} ${empty}`}>{text.pick}</p>
        )}
      </div>
    </>
  );
}
