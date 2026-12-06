import { home } from "../../content/home";
import { Reveal } from "../Reveal";
import { Table, TableBody, TableCell, TableHead, TableRow } from "../ui/table";
import { Section } from "./Section";
import { SectionHead } from "./SectionHead";

const { guide } = home;

export function Guide() {
  return (
    <Section id={guide.id}>
      <SectionHead title={guide.title} />
      <Reveal className="max-w-guide">
        <Table className="text-12.5">
          <TableBody>
            {guide.rows.map((row) => (
              <TableRow key={row.term} className="border-0 hover:bg-transparent">
                <TableHead
                  scope="row"
                  className="h-auto w-label border-b border-line px-0 py-3.5 align-top text-11.5 font-normal tracking-16 whitespace-normal text-sumi-2"
                >
                  {row.term}
                </TableHead>
                <TableCell className="border-b border-line px-0 py-3.5 align-top font-normal whitespace-normal">
                  {row.value}
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </Reveal>
    </Section>
  );
}
