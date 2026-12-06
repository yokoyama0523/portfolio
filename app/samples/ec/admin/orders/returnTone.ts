import type { ReturnStatus } from "../../store/office/types";
import type { Tone } from "../common/StatusBadge";

export const returnTone: Record<ReturnStatus, Tone> = {
  requested: "warn",
  awaiting: "info",
  inspecting: "info",
  done: "ok",
  declined: "neutral",
};
