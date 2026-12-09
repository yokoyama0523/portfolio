import { home } from "../../content/home";
import { cn } from "../../lib/utils";
import { Img } from "../Img";
import { Lines } from "../Lines";
import { Parallax } from "../Parallax";
import { Reveal } from "../Reveal";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "../ui/table";
import { Section } from "./Section";
import { SectionBody } from "./SectionBody";
import { SectionHead } from "./SectionHead";

const { biz } = home;

export function Biz() {
  return (
    <Section id={biz.id}>
      <SectionHead label={biz.label} title={biz.title} text={biz.text} />
      <SectionBody>
        <Reveal>
          <Table className="text-13">
            <TableHeader>
              <TableRow className="border-0 show-in hover:bg-transparent">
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
              {biz.rows.map((row, i) => (
                <TableRow
                  key={row.no}
                  className={cn("border-0 rise-in hover:bg-transparent", `stagger-${i + 1}`)}
                >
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
        </Reveal>
        <Reveal className="relative mt-10 aspect-21/9 overflow-hidden wipe-in">
          <Parallax>
            <Img image={biz.image} alt={biz.alt} className="size-full object-cover zoom-settle" />
          </Parallax>
          <span className="absolute bottom-0 left-0 bg-ink px-3.5 py-1.5 text-11 tracking-10 text-white show-in delay-1000">
            {biz.caption}
          </span>
        </Reveal>
      </SectionBody>
    </Section>
  );
}
