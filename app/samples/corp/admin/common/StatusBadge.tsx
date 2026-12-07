import { cva } from "class-variance-authority";
import { Badge } from "../../components/ui/badge";
import { quoteStatuses, visitStatuses } from "../../content/admin";
import type { QuoteStatus, VisitStatus } from "../../store/office";

const badge = cva("h-6 rounded-none px-2 font-medium", {
  variants: {
    tone: {
      fresh: "border-blue bg-blue text-white",
      working: "border-blue bg-white text-blue",
      waiting: "border-ink bg-white text-ink",
      closed: "border-ink bg-ink text-white",
      quiet: "border-line bg-steel text-mute",
    },
  },
});

type Tone = "fresh" | "working" | "waiting" | "closed" | "quiet";

const quoteTone: Record<QuoteStatus, Tone> = {
  new: "fresh",
  estimating: "working",
  answered: "waiting",
  won: "closed",
  lost: "quiet",
};

const visitTone: Record<VisitStatus, Tone> = {
  new: "fresh",
  confirmed: "working",
  done: "closed",
  cancelled: "quiet",
};

type Props = { kind: "quotes"; status: QuoteStatus } | { kind: "visits"; status: VisitStatus };

export function StatusBadge(props: Props) {
  const tone = props.kind === "quotes" ? quoteTone[props.status] : visitTone[props.status];
  const list: readonly { id: string; label: string }[] =
    props.kind === "quotes" ? quoteStatuses : visitStatuses;
  const label = list.find((item) => item.id === props.status)?.label;
  return (
    <Badge variant="outline" className={badge({ tone })}>
      {label}
    </Badge>
  );
}
