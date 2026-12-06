import { Fragment } from "react";
import { home } from "../../content/home";
import { Table, TableBody, TableCell, TableRow } from "../ui/table";
import { Section } from "./Section";
import { SectionTitle } from "./SectionTitle";

const { menu } = home;
const lastColumn = menu.columns.length - 1;

export function Menu() {
  return (
    <Section id={menu.id} tinted>
      <SectionTitle>{menu.title}</SectionTitle>
      <div className="mt-list grid grid-cols-two gap-menu max-md:grid-cols-one max-md:gap-3">
        {menu.columns.map((groups, column) => (
          <div key={groups[0].title}>
            {groups.map((group) => (
              <Fragment key={group.title}>
                <h3 className="mt-8 mb-1.5 font-en text-13 font-bold font-stretch-125% tracking-2 first:mt-0">
                  {group.title}
                </h3>
                <Table className="text-12.5">
                  <TableBody>
                    {group.items.map((item) => (
                      <TableRow key={item.name} className="border-0 hover:bg-transparent">
                        <TableCell className="border-b border-rule px-0 py-3 align-top whitespace-normal">
                          {item.name}
                          {item.note && (
                            <small className="block text-11 text-sage-ink">{item.note}</small>
                          )}
                        </TableCell>
                        <TableCell className="border-b border-rule px-0 py-3 text-right align-top font-en text-14 tracking-none">
                          {item.price}
                        </TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              </Fragment>
            ))}
            {column === lastColumn && (
              <p className="mt-7 max-w-note text-11.5 text-sage-note">{menu.note}</p>
            )}
          </div>
        ))}
      </div>
    </Section>
  );
}
