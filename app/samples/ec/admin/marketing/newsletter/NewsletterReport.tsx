import { marketingPage } from "../../../content/office/marketing";
import { paths } from "../../../content/paths";
import type { Newsletter } from "../../../store/office/types";
import { StatusBadge } from "../../common/StatusBadge";
import { PageBlock } from "../../page/PageBlock";
import { StatCard } from "../../page/StatCard";
import { compactYen, ratio, timeStamp } from "../../stats";
import { fillLetter, segmentName } from "../useNewsletters";

const text = marketingPage.newsletters;
const head = text.columns;

export function NewsletterReport({ letter }: { letter: Newsletter }) {
  return (
    <>
      <div className="grid grid-cols-kpi gap-4">
        <StatCard label={head.recipients} value={text.people(letter.recipients)} />
        <StatCard
          label={head.open}
          value={ratio(letter.opens, letter.recipients)}
          description={text.people(letter.opens)}
        />
        <StatCard
          label={head.click}
          value={ratio(letter.clicks, letter.recipients)}
          description={text.people(letter.clicks)}
        />
        <StatCard label={head.sales} value={letter.sales ? compactYen(letter.sales) : text.none} />
      </div>
      <PageBlock
        title={letter.subject}
        description={`${segmentName(letter.segment)}　${timeStamp(letter.at)}`}
        action={<StatusBadge tone="ok">{text.status.sent}</StatusBadge>}
      >
        <p className="max-w-lead text-sm leading-relaxed whitespace-pre-wrap">
          {fillLetter(letter.body, text.editor.previewName, paths.home)}
        </p>
      </PageBlock>
    </>
  );
}
