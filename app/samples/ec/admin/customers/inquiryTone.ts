import type { InquiryStatus } from "../../store/office/types";
import type { Tone } from "../common/StatusBadge";

export const inquiryTone: Record<InquiryStatus, Tone> = {
  open: "warn",
  pending: "info",
  closed: "ok",
};
