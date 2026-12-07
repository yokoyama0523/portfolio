import { RotateCcwIcon } from "lucide-react";
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
  AlertDialogTrigger,
} from "../../components/ui/alert-dialog";
import { Avatar, AvatarFallback } from "../../components/ui/avatar";
import { Button } from "../../components/ui/button";
import { Checkbox } from "../../components/ui/checkbox";
import { Field, FieldError, FieldLabel, FieldLegend, FieldSet } from "../../components/ui/field";
import { Label } from "../../components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "../../components/ui/select";
import { adminPage } from "../../content/admin";
import { staff } from "../../content/staff";
import { shortDayAt } from "../../lib/dates";
import { cn } from "../../lib/utils";
import type { OfficeData } from "../../store/office";
import { LeaveGuard } from "../common/LeaveGuard";
import { Columns } from "../page/Columns";
import { PageHeader } from "../page/PageHeader";
import { Panel } from "../page/Panel";
import { useSettingsForm } from "./useSettingsForm";

const text = adminPage.settings;

const weekOrder = [1, 2, 3, 4, 5, 6, 0];

type Props = { title: string; description: string; data: OfficeData };

export function SettingsView({ title, description, data }: Props) {
  const form = useSettingsForm(data);
  const { settings } = form;
  return (
    <>
      <PageHeader
        title={title}
        description={description}
        actions={
          <>
            {form.dirty && (
              <Button variant="ghost" onClick={form.discard}>
                {adminPage.common.discard}
              </Button>
            )}
            <Button disabled={!form.dirty || form.noWeekday} onClick={form.save}>
              {adminPage.common.save}
            </Button>
          </>
        }
      />
      {form.dirty && (
        <p className="border border-blue bg-drop px-4 py-2.5 text-sm text-blue">{text.dirty}</p>
      )}
      <Columns
        main={
          <>
            <Panel title={text.visit.title} description={text.visit.description}>
              <div className="grid gap-6">
                <FieldSet data-invalid={form.noWeekday || undefined}>
                  <FieldLegend variant="label">{text.visit.weekdays}</FieldLegend>
                  <div className="flex flex-wrap gap-2">
                    {weekOrder.map((day) => {
                      const id = `weekday-${day}`;
                      return (
                        <Label
                          key={day}
                          htmlFor={id}
                          className="flex h-9 min-w-12 cursor-pointer items-center justify-center gap-2 border px-3 font-normal has-focus-visible:outline-2 has-focus-visible:outline-offset-2 has-focus-visible:outline-ring has-aria-checked:border-ink has-aria-checked:bg-ink has-aria-checked:text-white"
                        >
                          <Checkbox
                            id={id}
                            className="sr-only"
                            checked={settings.visitWeekdays.includes(day)}
                            onCheckedChange={() => form.toggleWeekday(day)}
                          />
                          {text.weekdayNames[day]}
                        </Label>
                      );
                    })}
                  </div>
                  {form.noWeekday && <FieldError>{text.visit.weekdayRequired}</FieldError>}
                </FieldSet>
                <div className="grid gap-5 sm:grid-cols-two">
                  <Field>
                    <FieldLabel htmlFor="visit-time">{text.visit.time}</FieldLabel>
                    <Select value={settings.visitTime} onValueChange={form.setVisitTime}>
                      <SelectTrigger id="visit-time" className="w-full">
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        {text.visit.times.map((time) => (
                          <SelectItem key={time} value={time}>
                            {time}
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  </Field>
                  <Field>
                    <FieldLabel htmlFor="visit-lookahead">{text.visit.lookahead}</FieldLabel>
                    <Select
                      value={String(settings.visitLookahead)}
                      onValueChange={(value) => form.setLookahead(Number(value))}
                    >
                      <SelectTrigger id="visit-lookahead" className="w-full">
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        {text.visit.lookaheads.map((days) => (
                          <SelectItem key={days} value={String(days)}>
                            {text.visit.lookaheadOption(days)}
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  </Field>
                </div>
              </div>
            </Panel>
            <Panel title={text.preview.title} description={text.preview.description}>
              {form.preview.length ? (
                <ul className="grid grid-cols-slots gap-2">
                  {form.preview.map((slot) => (
                    <li
                      key={slot.date}
                      className={cn("border px-3 py-2", slot.full && "bg-steel text-mute")}
                    >
                      <span className="block font-medium tabular-nums">
                        {shortDayAt(slot.date, settings.visitTime)}
                      </span>
                      <span className="text-xs text-muted-foreground">
                        {slot.full ? text.preview.full : text.preview.open}
                      </span>
                    </li>
                  ))}
                </ul>
              ) : (
                <p className="text-sm text-muted-foreground">{text.preview.empty}</p>
              )}
            </Panel>
            <Panel title={text.reply.title} description={text.reply.description}>
              <Field className="max-w-60">
                <FieldLabel htmlFor="reply-days">{text.reply.label}</FieldLabel>
                <Select
                  value={String(settings.replyDays)}
                  onValueChange={(value) => form.setReplyDays(Number(value))}
                >
                  <SelectTrigger id="reply-days" className="w-full">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    {text.reply.options.map((days) => (
                      <SelectItem key={days} value={String(days)}>
                        {text.reply.option(days)}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </Field>
            </Panel>
          </>
        }
        side={
          <>
            <Panel title={text.staff.title} description={text.staff.description} flush>
              <ul className="divide-y">
                {staff.map((member) => (
                  <li key={member.id} className="flex items-center gap-3 px-5 py-3">
                    <Avatar className="size-8">
                      <AvatarFallback className="bg-steel text-xs">
                        {member.name.charAt(0)}
                      </AvatarFallback>
                    </Avatar>
                    <span className="grid leading-tight">
                      <span className="font-medium">{member.name}</span>
                      <span className="text-xs text-muted-foreground">{member.role}</span>
                    </span>
                  </li>
                ))}
              </ul>
            </Panel>
            <Panel title={text.reset.title} description={text.reset.description}>
              <AlertDialog>
                <AlertDialogTrigger asChild>
                  <Button variant="outline" className="w-full">
                    <RotateCcwIcon />
                    {text.reset.action}
                  </Button>
                </AlertDialogTrigger>
                <AlertDialogContent className="font-got">
                  <AlertDialogHeader>
                    <AlertDialogTitle>{text.reset.confirmTitle}</AlertDialogTitle>
                    <AlertDialogDescription>{text.reset.confirmText}</AlertDialogDescription>
                  </AlertDialogHeader>
                  <AlertDialogFooter>
                    <AlertDialogCancel>{adminPage.common.cancel}</AlertDialogCancel>
                    <AlertDialogAction variant="destructive" onClick={form.reset}>
                      {text.reset.confirm}
                    </AlertDialogAction>
                  </AlertDialogFooter>
                </AlertDialogContent>
              </AlertDialog>
            </Panel>
          </>
        }
      />
      <LeaveGuard when={form.dirty} />
    </>
  );
}
