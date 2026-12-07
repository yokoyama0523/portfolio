import { toast } from "sonner";
import { Input } from "../../components/ui/input";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "../../components/ui/table";
import { customersPage } from "../../content/office/customers";
import { officeCommon } from "../../content/office/nav";
import { yen } from "../../store/pricing";
import { BarList } from "../common/BarList";
import { NumberInput } from "../common/NumberInput";
import { DiscardItem } from "../page/DiscardItem";
import { Page } from "../page/Page";
import { PageActionBar } from "../page/PageActionBar";
import { PageBlock } from "../page/PageBlock";
import { PageLayout } from "../page/PageLayout";
import { PageTitle } from "../page/PageTitle";
import { SaveButton } from "../page/SaveButton";
import type { ScreenProps } from "../screens";
import { useNow } from "../useNow";
import { useRanks } from "./useRanks";

const text = customersPage.ranks;
const head = text.columns;

function Editor({ title, now }: { title: string; now: Date }) {
  const ranks = useRanks(now);
  return (
    <Page>
      <PageTitle>{title}</PageTitle>
      <PageActionBar menu={<DiscardItem dirty={ranks.dirty} onDiscard={ranks.reset} />}>
        <SaveButton
          dirty={ranks.dirty}
          onSave={() => {
            ranks.save();
            toast.success(text.saved);
          }}
        />
      </PageActionBar>
      <PageLayout>
        <PageBlock column="main" title={text.listTitle} description={text.lead} flush>
          <Table>
            <TableHeader>
              <TableRow className="hover:bg-transparent">
                <TableHead className="first:pl-6 last:pr-6">{head.name}</TableHead>
                <TableHead className="first:pl-6 last:pr-6">{head.threshold}</TableHead>
                <TableHead className="first:pl-6 last:pr-6">{head.perks}</TableHead>
                <TableHead className="first:pl-6 last:pr-6 text-right">{head.members}</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {ranks.list.map((rank, index) => (
                <TableRow key={rank.id}>
                  <TableCell className="first:pl-6 last:pr-6">
                    <Input
                      className="w-28"
                      aria-label={head.name}
                      value={rank.name}
                      onChange={(event) => ranks.change(rank.id, { name: event.target.value })}
                    />
                  </TableCell>
                  <TableCell className="first:pl-6 last:pr-6">
                    {index === 0 ? (
                      <span className="text-muted-foreground">{text.anyone}</span>
                    ) : (
                      <span className="flex items-center gap-2">
                        <NumberInput
                          className="w-40"
                          label={`${rank.name} ${head.threshold}`}
                          value={rank.threshold}
                          unit={officeCommon.yen}
                          onChange={(threshold) => ranks.change(rank.id, { threshold })}
                        />
                        <span className="text-xs text-muted-foreground max-xl:hidden">
                          {text.from(yen(rank.threshold))}
                        </span>
                      </span>
                    )}
                  </TableCell>
                  <TableCell className="first:pl-6 last:pr-6">
                    <Input
                      className="min-w-60 xl:min-w-80"
                      aria-label={`${rank.name} ${head.perks}`}
                      value={rank.perks}
                      onChange={(event) => ranks.change(rank.id, { perks: event.target.value })}
                    />
                  </TableCell>
                  <TableCell className="first:pl-6 last:pr-6 text-right tabular-nums">
                    {text.people(ranks.members[rank.id] ?? 0)}
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </PageBlock>
        <PageBlock column="side" title={text.share}>
          <BarList
            rows={ranks.buyers.map(({ rank, count }) => ({
              id: rank.id,
              label: rank.name,
              value: count,
              display: text.people(count),
            }))}
          />
        </PageBlock>
      </PageLayout>
    </Page>
  );
}

export function Ranks({ title }: ScreenProps) {
  const now = useNow();
  return now ? (
    <Editor title={title} now={now} />
  ) : (
    <Page>
      <PageTitle>{title}</PageTitle>
    </Page>
  );
}
