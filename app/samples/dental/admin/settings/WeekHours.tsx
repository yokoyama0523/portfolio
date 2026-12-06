import { Lines } from "../../components/Lines";
import { Checkbox } from "../../components/ui/checkbox";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "../../components/ui/table";
import { adminPage } from "../../content/admin";
import { cn } from "../../lib/utils";
import type { Part, Session } from "../../store/clinic";
import { DAY_NAMES, WEEK_ORDER } from "../../store/hours";
import { Panel } from "../common/Panel";
import { TimeSelect } from "./TimeSelect";
import { PARTS, type SettingsDraft } from "./useSettingsDraft";

const text = adminPage.settings;

function SessionFields({
  day,
  part,
  session,
  onChange,
}: {
  day: number;
  part: Part;
  session: Session;
  onChange: (session: Session) => void;
}) {
  const name = DAY_NAMES[day];
  return (
    <div className="flex items-center gap-2">
      <Checkbox
        aria-label={text.openLabel(name, text[part])}
        checked={session.open}
        onCheckedChange={(checked) => onChange({ ...session, open: checked === true })}
      />
      <TimeSelect
        label={text.start(name, text[part])}
        value={session.start}
        disabled={!session.open}
        onChange={(start) => onChange({ ...session, start })}
      />
      <span className="text-muted-foreground" aria-hidden="true">
        {text.to}
      </span>
      <TimeSelect
        label={text.end(name, text[part])}
        value={session.end}
        disabled={!session.open}
        onChange={(end) => onChange({ ...session, end })}
      />
    </div>
  );
}

export function WeekHours({ settings }: { settings: SettingsDraft }) {
  return (
    <Panel title={text.weekTitle} description={<Lines lines={text.weekLead} />} flush>
      <Table>
        <TableHeader className="bg-muted/50 max-md:hidden">
          <TableRow className="hover:bg-transparent">
            {[text.day, text.am, text.pm].map((label) => (
              <TableHead key={label} className="h-10 px-5 text-xs text-muted-foreground">
                {label}
              </TableHead>
            ))}
          </TableRow>
        </TableHeader>
        <TableBody>
          {WEEK_ORDER.map((day) => (
            <TableRow key={day} className="hover:bg-transparent max-md:grid max-md:grid-cols-hours">
              <TableHead
                scope="row"
                className={cn(
                  "w-hours-day px-5 font-medium max-md:row-span-2 max-md:h-auto max-md:self-center",
                  day === 0 && "text-sun",
                  day === 6 && "text-sat",
                )}
              >
                {DAY_NAMES[day]}
              </TableHead>
              {PARTS.map((part) => (
                <TableCell
                  key={part}
                  className="px-5 py-2 max-md:flex max-md:items-center max-md:gap-2.5 max-md:px-0 max-md:py-1"
                >
                  <span className="hidden w-hours-label text-xs text-muted-foreground max-md:block">
                    {text[part]}
                  </span>
                  <SessionFields
                    day={day}
                    part={part}
                    session={settings.draft.week[day][part]}
                    onChange={(session) => settings.setSession(day, part, session)}
                  />
                </TableCell>
              ))}
            </TableRow>
          ))}
        </TableBody>
      </Table>
    </Panel>
  );
}
