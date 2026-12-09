import { home } from "../../content/home";
import { cn } from "../../lib/utils";
import { Img } from "../Img";
import { Parallax } from "../Parallax";
import { Reveal } from "../Reveal";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "../ui/table";
import { Section } from "./Section";
import { SectionBody } from "./SectionBody";
import { SectionHead } from "./SectionHead";

const { equip } = home;

const photoDelays = ["", "md:delay-150", "md:delay-300"];
const layouts = [
  { span: "col-span-6 max-md:col-span-2", shape: "aspect-4/3" },
  { span: "col-span-3 max-md:col-span-1", shape: "aspect-3/4" },
  { span: "col-span-3 max-md:col-span-1", shape: "aspect-square" },
];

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
        <Reveal>
          <Table className="text-13">
            <TableHeader>
              <TableRow className="border-0 show-in hover:bg-transparent">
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
              {equip.rows.map((row, i) => (
                <TableRow
                  key={row.name}
                  className={cn("border-0 rise-in hover:bg-transparent", `stagger-${i + 1}`)}
                >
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
        </Reveal>
        <div className="mt-16 grid grid-cols-12 items-end gap-3 max-md:mt-10 max-md:grid-cols-2">
          {equip.photos.map((item, i) => (
            <Reveal key={item.caption} className={layouts[i].span}>
              <figure>
                <div className={cn("overflow-hidden wipe-in", layouts[i].shape, photoDelays[i])}>
                  <Parallax>
                    <Img
                      image={item.image}
                      className={cn("size-full object-cover zoom-settle", photoDelays[i])}
                    />
                  </Parallax>
                </div>
                <figcaption className="mt-2 text-11.5 text-mute rise-in delay-500">
                  {item.caption}
                </figcaption>
              </figure>
            </Reveal>
          ))}
        </div>
      </SectionBody>
    </Section>
  );
}
