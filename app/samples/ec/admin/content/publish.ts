import { cmsPage } from "../../content/office/cms";
import type { PublishStatus } from "../../store/office/types";
import type { Tone } from "../common/StatusBadge";

export const publishTone: Record<PublishStatus, Tone> = {
  published: "ok",
  scheduled: "info",
  draft: "neutral",
};

export const publishOptions = (Object.keys(cmsPage.status) as PublishStatus[]).map((status) => ({
  value: status,
  label: cmsPage.status[status],
}));
