import { useState } from "react";
import { Link } from "react-router";
import { toast } from "sonner";
import { Avatar, AvatarFallback } from "../../components/ui/avatar";
import { Button } from "../../components/ui/button";
import { Card } from "../../components/ui/card";
import { Textarea } from "../../components/ui/textarea";
import { customersPage } from "../../content/office/customers";
import { paths } from "../../content/paths";
import { cn } from "../../lib/utils";
import type { Inquiry } from "../../store/office/types";
import { FilterSelect } from "../common/FilterSelect";
import { StatusBadge } from "../common/StatusBadge";
import { initialOf, timeStamp } from "../stats";
import { inquiryTone } from "./inquiryTone";
import { topicOf, useInquiries } from "./useInquiries";

const text = customersPage.inquiries;

export function InquiryThread({ inquiry }: { inquiry: Inquiry }) {
  const inquiries = useInquiries();
  const [reply, setReply] = useState("");
  const body = reply.trim();

  return (
    <Card className="flex min-h-thread flex-col gap-0 border-border/60 py-0 shadow-none">
      <header className="grid gap-3 border-b border-border/50 px-6 py-5">
        <div className="flex flex-wrap items-start justify-between gap-3">
          <div className="grid gap-1">
            <h2 className="text-base font-semibold">{inquiry.subject}</h2>
            <p className="flex flex-wrap gap-x-3 gap-y-1 text-xs text-muted-foreground">
              <span className="font-en">{inquiry.id}</span>
              <span>{topicOf(inquiry.topic)}</span>
              <span className="font-en">{timeStamp(inquiry.at)}</span>
            </p>
          </div>
          <StatusBadge tone={inquiryTone[inquiry.status]}>
            {text.status[inquiry.status]}
          </StatusBadge>
        </div>
        <div className="flex flex-wrap items-center gap-x-5 gap-y-2 text-sm">
          <span className="flex items-center gap-2">
            <span className="text-muted-foreground">{text.customer}</span>
            <Link
              className="underline-offset-4 hover:underline"
              to={paths.admin("customers", "detail", inquiry.email)}
            >
              {inquiry.name}
            </Link>
          </span>
          {inquiry.orderNo && (
            <span className="flex items-center gap-2">
              <span className="text-muted-foreground">{text.order}</span>
              <Link
                className="font-en underline-offset-4 hover:underline"
                to={paths.admin("orders", "detail", inquiry.orderNo)}
              >
                {inquiry.orderNo}
              </Link>
            </span>
          )}
          <span className="flex items-center gap-2">
            <span className="text-muted-foreground">{text.assignee}</span>
            <FilterSelect
              className="h-8"
              label={text.assignee}
              value={inquiry.assignee}
              onChange={(assignee) => inquiries.save(inquiry.id, { assignee })}
              allLabel={text.unassigned}
              options={inquiries.staff.map((member) => ({
                value: member.name,
                label: member.name,
              }))}
            />
          </span>
        </div>
      </header>

      <ol className="grid flex-1 content-start gap-4 px-6 py-5">
        {inquiry.messages.map((message) => {
          const staff = message.from === "staff";
          return (
            <li
              key={`${message.from}-${message.at}`}
              className={cn("flex max-w-panel gap-3", staff && "flex-row-reverse justify-self-end")}
            >
              <Avatar className="size-7">
                <AvatarFallback className="text-xs">{initialOf(message.by)}</AvatarFallback>
              </Avatar>
              <div className="grid gap-1">
                <p
                  className={cn(
                    "rounded-lg px-4 py-3 text-sm leading-relaxed whitespace-pre-wrap",
                    staff ? "bg-primary text-primary-foreground" : "bg-muted",
                  )}
                >
                  {message.body}
                </p>
                <span
                  className={cn("font-en text-xs text-muted-foreground", staff && "text-right")}
                >
                  {message.by}　{timeStamp(message.at)}
                </span>
              </div>
            </li>
          );
        })}
      </ol>

      <form
        className="grid gap-2 border-t border-border/50 px-6 py-4"
        onSubmit={(event) => {
          event.preventDefault();
          if (!body) return;
          inquiries.reply(inquiry, body);
          setReply("");
          toast.success(text.sent);
        }}
      >
        <div className="flex flex-wrap items-center gap-2">
          <span className="text-xs text-muted-foreground">{text.templates}</span>
          {text.templateList.map((template) => (
            <Button
              key={template.label}
              type="button"
              variant="outline"
              size="xs"
              onClick={() =>
                setReply((current) => (current ? `${current}\n${template.body}` : template.body))
              }
            >
              {template.label}
            </Button>
          ))}
        </div>
        <Textarea
          className="min-h-24"
          aria-label={text.reply}
          placeholder={text.replyPlaceholder}
          value={reply}
          onChange={(event) => setReply(event.target.value)}
        />
        <div className="flex flex-wrap items-center justify-end gap-2">
          {inquiry.status === "closed" ? (
            <Button
              type="button"
              variant="ghost"
              onClick={() => inquiries.save(inquiry.id, { status: "pending" })}
            >
              {text.reopen}
            </Button>
          ) : (
            <Button
              type="button"
              variant="outline"
              onClick={() => {
                inquiries.save(inquiry.id, { status: "closed" });
                toast.success(text.closed);
              }}
            >
              {text.close}
            </Button>
          )}
          <Button type="submit" disabled={!body}>
            {text.send}
          </Button>
        </div>
      </form>
    </Card>
  );
}
