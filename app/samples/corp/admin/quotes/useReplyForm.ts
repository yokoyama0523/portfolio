import { type FormEvent, useState } from "react";
import { toast } from "sonner";
import { adminPage } from "../../content/admin";
import { officeActions } from "../../store/office";

const text = adminPage.quote.reply;

const toNumber = (value: string) => {
  const digits = value.replace(/[０-９]/g, (c) => String.fromCharCode(c.charCodeAt(0) - 0xfee0));
  const parsed = Number(digits.replace(/[,，\s¥円]/g, ""));
  return Number.isFinite(parsed) && parsed > 0 ? Math.round(parsed) : null;
};

export function useReplyForm(id: string) {
  const [amount, setAmount] = useState("");
  const [days, setDays] = useState("");
  const [message, setMessage] = useState<string>(text.messageDefault);
  const [errors, setErrors] = useState<{ amount?: string; days?: string }>({});
  const [confirming, setConfirming] = useState(false);

  const parsed = { amount: toNumber(amount), days: toNumber(days) };

  const review = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const next = {
      amount: parsed.amount ? undefined : text.errors.amount,
      days: parsed.days ? undefined : text.errors.days,
    };
    setErrors(next);
    if (next.amount || next.days) return;
    setConfirming(true);
  };

  const send = () => {
    if (!parsed.amount || !parsed.days) return;
    officeActions.sendReply(id, { amount: parsed.amount, days: parsed.days, message });
    setConfirming(false);
    toast.success(text.sent);
  };

  return {
    amount,
    setAmount,
    days,
    setDays,
    message,
    setMessage,
    errors,
    parsed,
    confirming,
    setConfirming,
    review,
    send,
  };
}
