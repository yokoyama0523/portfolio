import { marketingPage } from "../../../content/office/marketing";
import { paths } from "../../../content/paths";
import type { Newsletter } from "../../../store/office/types";
import { KpiCard } from "../../common/KpiCard";
import { KpiGrid } from "../../common/KpiGrid";
import { Panel } from "../../common/Panel";
import { StatusBadge } from "../../common/StatusBadge";
import { compactYen, ratio, timeStamp } from "../../stats";
import { fillLetter, segmentName } from "../useNewsletters";

const text = marketingPage.newsletters;
const head = text.columns;

export function NewsletterReport({ letter }: { letter: Newsletter }) {
  return (
    <>
      <KpiGrid>
        <KpiCard label={head.recipients} value={text.people(letter.recipients)} />
        <KpiCard
          label={head.open}
          value={ratio(letter.opens, letter.recipients)}
          note={text.people(letter.opens)}
        />
        <KpiCard
          label={head.click}
          value={ratio(letter.clicks, letter.recipients)}
          note={text.people(letter.clicks)}
        />
        <KpiCard label={head.sales} value={letter.sales ? compactYen(letter.sales) : text.none} />
      </KpiGrid>
      <Panel
        title={letter.subject}
        description={`${segmentName(letter.segment)}　${timeStamp(letter.at)}`}
        action={<StatusBadge tone="ok">{text.status.sent}</StatusBadge>}
      >
        <p className="max-w-lead text-sm leading-relaxed whitespace-pre-wrap">
          {fillLetter(letter.body, text.editor.previewName, paths.home)}
        </p>
      </Panel>
    </>
  );
}
