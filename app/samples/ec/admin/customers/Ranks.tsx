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
import { PageHeader } from "../common/PageHeader";
import { Panel } from "../common/Panel";
import { SaveBar } from "../common/SaveBar";
import type { ScreenProps } from "../screens";
import { useNow } from "../useNow";
import { useRanks } from "./useRanks";

const text = customersPage.ranks;
const head = text.columns;

function Editor({ now }: { now: Date }) {
  const ranks = useRanks(now);
  return (
    <>
      <Panel flush>
        <Table>
          <TableHeader className="bg-muted/50">
            <TableRow className="hover:bg-transparent">
              <TableHead className="px-4">{head.name}</TableHead>
              <TableHead className="px-4">{head.threshold}</TableHead>
              <TableHead className="px-4">{head.perks}</TableHead>
              <TableHead className="px-4 text-right">{head.members}</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {ranks.list.map((rank, index) => (
              <TableRow key={rank.id}>
                <TableCell className="px-4">
                  <Input
                    className="w-28"
                    aria-label={head.name}
                    value={rank.name}
                    onChange={(event) => ranks.change(rank.id, { name: event.target.value })}
                  />
                </TableCell>
                <TableCell className="px-4">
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
                <TableCell className="px-4">
                  <Input
                    className="min-w-60 xl:min-w-80"
                    aria-label={`${rank.name} ${head.perks}`}
                    value={rank.perks}
                    onChange={(event) => ranks.change(rank.id, { perks: event.target.value })}
                  />
                </TableCell>
                <TableCell className="px-4 text-right tabular-nums">
                  {text.people(ranks.members[rank.id] ?? 0)}
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </Panel>
      <Panel title={text.share}>
        <BarList
          rows={ranks.buyers.map(({ rank, count }) => ({
            id: rank.id,
            label: rank.name,
            value: count,
            display: text.people(count),
          }))}
        />
      </Panel>
      <SaveBar
        dirty={ranks.dirty}
        onDiscard={ranks.reset}
        onSave={() => {
          ranks.save();
          toast.success(text.saved);
        }}
      />
    </>
  );
}

export function Ranks({ title }: ScreenProps) {
  const now = useNow();
  return (
    <>
      <PageHeader title={title} description={text.lead} />
      {now && <Editor now={now} />}
    </>
  );
}
