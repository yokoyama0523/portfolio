import type { Status } from "../../store/clinic";
import type { NewsState } from "../../store/news";

type Tone = "active" | "done" | "alert" | "live";

export const statusTone: Record<Status, Tone> = {
  booked: "active",
  arrived: "done",
  cancelled: "alert",
};

export const newsTone: Record<NewsState, Tone> = {
  live: "live",
  scheduled: "active",
  draft: "done",
};
