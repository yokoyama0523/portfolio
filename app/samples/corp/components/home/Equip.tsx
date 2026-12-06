import { home } from "../../content/home";
import { cn } from "../../lib/utils";
import { Img } from "../Img";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "../ui/table";
import { Section } from "./Section";
import { SectionBody } from "./SectionBody";
import { SectionHead } from "./SectionHead";

const { equip } = home;

const columns = [
  { key: "name", wide: false },
  { key: "model", wide: false },
  { key: "spec", wide: true },
  { key: "count", wide: false },
] as const;

export function Equip() {
  return (
    <Section id={equip.id} tone="steel">
      <SectionHead label={equip.label} title={equip.title} text={equip.text} />
      <SectionBody>
        <Table className="text-13">
          <TableHeader>
            <TableRow className="border-0 hover:bg-transparent">
              {columns.map(({ key, wide }) => (
                <TableHead
                  key={key}
                  className={cn(
                    "h-auto border-b-2 border-ink px-0 py-3 pr-4 text-left text-11.5 font-normal text-mute last:text-right",
                    wide && "max-md:hidden",
                  )}
                >
                  {equip.columns[key]}
                </TableHead>
              ))}
            </TableRow>
          </TableHeader>
          <TableBody>
            {equip.rows.map((row) => (
              <TableRow key={row.name} className="border-0 hover:bg-transparent">
                {columns.map(({ key, wide }) => (
                  <TableCell
                    key={key}
                    className={cn(
                      "border-b border-line-strong px-0 py-3 pr-4 text-left last:text-right",
                      wide && "max-md:hidden",
                    )}
                  >
                    {row[key]}
                  </TableCell>
                ))}
              </TableRow>
            ))}
          </TableBody>
        </Table>
        <div className="mt-10 grid grid-cols-three gap-3 max-md:grid-cols-one">
          {equip.photos.map((item) => (
            <figure key={item.caption}>
              <div className="aspect-4/3 overflow-hidden">
                <Img image={item.image} className="size-full object-cover" />
              </div>
              <figcaption className="mt-2 text-11.5 text-mute">{item.caption}</figcaption>
            </figure>
          ))}
        </div>
      </SectionBody>
    </Section>
  );
}
