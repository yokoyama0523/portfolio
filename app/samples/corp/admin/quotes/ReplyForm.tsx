import { SendIcon } from "lucide-react";
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
} from "../../components/ui/alert-dialog";
import { Button } from "../../components/ui/button";
import {
  Field,
  FieldDescription,
  FieldError,
  FieldGroup,
  FieldLabel,
} from "../../components/ui/field";
import { Input } from "../../components/ui/input";
import { Textarea } from "../../components/ui/textarea";
import { adminPage } from "../../content/admin";
import { yen } from "../../lib/format";
import type { Quote } from "../../store/office";
import { useReplyForm } from "./useReplyForm";

const text = adminPage.quote.reply;

export function ReplyForm({ quote }: { quote: Quote }) {
  const form = useReplyForm(quote.id);
  const formId = `reply-${quote.id}`;
  return (
    <form id={formId} noValidate onSubmit={form.review}>
      <FieldGroup className="gap-5">
        <div className="grid gap-5 sm:grid-cols-two">
          <Field data-invalid={Boolean(form.errors.amount) || undefined}>
            <FieldLabel htmlFor={`${formId}-amount`}>{text.amount}</FieldLabel>
            <div className="relative">
              <span className="pointer-events-none absolute top-1/2 left-3 -translate-y-1/2 text-muted-foreground">
                ¥
              </span>
              <Input
                id={`${formId}-amount`}
                inputMode="numeric"
                autoComplete="off"
                className="pl-7 tabular-nums"
                value={form.amount}
                aria-invalid={Boolean(form.errors.amount) || undefined}
                aria-describedby={`${formId}-amount-note`}
                onChange={(event) => form.setAmount(event.target.value)}
              />
            </div>
            {form.errors.amount ? (
              <FieldError id={`${formId}-amount-note`}>{form.errors.amount}</FieldError>
            ) : (
              <FieldDescription id={`${formId}-amount-note`}>{text.amountHint}</FieldDescription>
            )}
          </Field>
          <Field data-invalid={Boolean(form.errors.days) || undefined}>
            <FieldLabel htmlFor={`${formId}-days`}>{text.days}</FieldLabel>
            <div className="relative">
              <Input
                id={`${formId}-days`}
                inputMode="numeric"
                autoComplete="off"
                className="pr-16 tabular-nums"
                value={form.days}
                aria-invalid={Boolean(form.errors.days) || undefined}
                aria-describedby={form.errors.days ? `${formId}-days-error` : undefined}
                onChange={(event) => form.setDays(event.target.value)}
              />
              <span className="pointer-events-none absolute top-1/2 right-3 -translate-y-1/2 text-muted-foreground">
                {text.daysUnit}
              </span>
            </div>
            {form.errors.days && (
              <FieldError id={`${formId}-days-error`}>{form.errors.days}</FieldError>
            )}
          </Field>
        </div>
        <Field>
          <FieldLabel htmlFor={`${formId}-message`}>{text.message}</FieldLabel>
          <Textarea
            id={`${formId}-message`}
            className="min-h-28"
            value={form.message}
            onChange={(event) => form.setMessage(event.target.value)}
          />
        </Field>
        <div className="flex justify-end">
          <Button type="submit">
            <SendIcon />
            {text.submit}
          </Button>
        </div>
      </FieldGroup>
      <AlertDialog open={form.confirming} onOpenChange={form.setConfirming}>
        <AlertDialogContent className="font-got">
          <AlertDialogHeader>
            <AlertDialogTitle>{text.confirm.title}</AlertDialogTitle>
            <AlertDialogDescription>
              {text.confirm.description(quote.client.company, yen(form.parsed.amount ?? 0))}
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel>{adminPage.common.cancel}</AlertDialogCancel>
            <AlertDialogAction onClick={form.send}>{text.confirm.action}</AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    </form>
  );
}
