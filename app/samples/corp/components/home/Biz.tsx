import { home } from "../../content/home";
import { cn } from "../../lib/utils";
import { Img } from "../Img";
import { Lines } from "../Lines";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "../ui/table";
import { Section } from "./Section";
import { SectionBody } from "./SectionBody";
import { SectionHead } from "./SectionHead";

const { biz } = home;

export function Biz() {
  return (
    <Section id={biz.id}>
      <SectionHead label={biz.label} title={<Lines lines={biz.title} />} text={biz.text} />
      <SectionBody>
        <Table className="text-13">
          <TableHeader>
            <TableRow className="border-0 hover:bg-transparent">
              {biz.columns.map((column, i) => (
                <TableHead
                  key={column}
                  className={cn(
                    "h-auto border-b-2 border-ink px-0 pt-4.5 pr-4 pb-2.5 align-top text-11.5 font-normal text-mute",
                    i >= 2 && "max-md:hidden",
                  )}
                >
                  {column}
                </TableHead>
              ))}
            </TableRow>
          </TableHeader>
          <TableBody>
            {biz.rows.map((row) => (
              <TableRow key={row.no} className="border-0 hover:bg-transparent">
                <TableCell className="w-no border-b border-line px-0 pt-4.5 pr-4 pb-4.5 align-top font-min text-22 text-blue">
                  {row.no}
                </TableCell>
                <TableCell className="border-b border-line px-0 pt-4.5 pr-4 pb-4.5 align-top">
                  <h3 className="font-min text-18 font-bold">{row.name}</h3>
                </TableCell>
                <TableCell className="border-b border-line px-0 pt-4.5 pr-4 pb-4.5 align-top text-12.5 whitespace-normal text-mute max-md:hidden">
                  {row.text}
                </TableCell>
                <TableCell className="border-b border-line px-0 pt-4.5 pr-4 pb-4.5 align-top text-12.5 max-md:hidden">
                  <Lines lines={row.scope} />
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
        <div className="relative mt-10 aspect-21/9 overflow-hidden">
          <Img image={biz.image} alt={biz.alt} className="size-full object-cover" />
          <span className="absolute bottom-0 left-0 bg-ink px-3.5 py-1.5 text-11 tracking-10 text-white">
            {biz.caption}
          </span>
        </div>
      </SectionBody>
    </Section>
  );
}
