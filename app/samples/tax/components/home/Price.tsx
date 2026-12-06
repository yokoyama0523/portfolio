import { home } from "../../content/home";
import { cn } from "../../lib/utils";
import { Highlighted } from "../Highlighted";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "../ui/table";
import { Section } from "./Section";
import { SectionTitle } from "./SectionTitle";

const { price } = home;
const lastPlan = price.head.plans.length - 1;

function ColumnHead({ phone = true, children }: { phone?: boolean; children: string }) {
  return (
    <TableHead
      className={cn(
        "h-auto border-b-2 border-ink px-5 pt-4.5 pb-3 align-top text-11.5 font-normal whitespace-normal text-mute max-sm:px-2.5 max-sm:pt-3",
        !phone && "max-sm:hidden",
      )}
    >
      {children}
    </TableHead>
  );
}

function RowHead({ ruled = true, children }: { ruled?: boolean; children: string }) {
  return (
    <TableHead
      scope="row"
      className={cn(
        "h-auto px-5 py-4.5 align-top text-13 font-bold text-ink max-sm:px-2.5 max-sm:py-3",
        ruled && "border-b border-line",
      )}
    >
      {children}
    </TableHead>
  );
}

export function Price() {
  return (
    <Section id={price.id} gray>
      <SectionTitle>{price.title}</SectionTitle>
      <p className="mt-4 max-w-lede text-mute">{price.lead}</p>
      <Table className="mt-9 bg-white text-13">
        <TableHeader>
          <TableRow className="border-0 hover:bg-transparent">
            <ColumnHead>{price.head.sales}</ColumnHead>
            {price.head.plans.map((plan, i) => (
              <ColumnHead key={plan} phone={i !== lastPlan}>
                {plan}
              </ColumnHead>
            ))}
          </TableRow>
        </TableHeader>
        <TableBody>
          {price.rows.map((row) => (
            <TableRow key={row.sales} className="border-0 hover:bg-transparent">
              <RowHead>{row.sales}</RowHead>
              {row.fees.map((fee, i) => (
                <TableCell
                  key={fee.monthly + fee.closing}
                  className={cn(
                    "num border-b border-line px-5 py-4.5 align-top text-22 leading-figure font-light tracking-n2 max-sm:px-2.5 max-sm:py-3 max-sm:text-18",
                    i === lastPlan && "max-sm:hidden",
                  )}
                >
                  {fee.monthly}
                  <small className="mt-1.5 block text-11 tracking-none text-mute">
                    {fee.closing}
                  </small>
                </TableCell>
              ))}
            </TableRow>
          ))}
          <TableRow className="border-0 hover:bg-transparent">
            <RowHead ruled={false}>{price.custom.sales}</RowHead>
            <TableCell
              className="px-5 py-4.5 align-top font-normal whitespace-normal max-sm:px-2.5 max-sm:py-3"
              colSpan={price.head.plans.length}
            >
              {price.custom.text}
            </TableCell>
          </TableRow>
        </TableBody>
      </Table>
      <p className="mt-4.5 max-w-notes text-12 text-mute">
        <Highlighted parts={price.notes} />
      </p>
    </Section>
  );
}
