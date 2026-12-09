import { companyPage } from "../../content/company";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "../ui/table";

export function Equipment() {
  const head = companyPage.equipmentHead;
  return (
    <section aria-labelledby="equipment-title" className="bg-white px-gut py-sec">
      <div className="grid gap-12 lg:grid-cols-12">
        <div className="lg:col-span-4">
          <h2
            id="equipment-title"
            className="font-min text-head leading-head font-medium tracking-2"
          >
            {companyPage.equipmentTitle}
          </h2>
          <p className="mt-6 text-13 tracking-6 text-mute">{companyPage.equipmentNote}</p>
        </div>
        <div className="lg:col-span-8">
          <Table className="text-15 tracking-4">
            <TableHeader>
              <TableRow className="border-ink hover:bg-transparent">
                <TableHead className="h-12 pl-0 text-13 font-normal tracking-6 text-mute">
                  {head.kind}
                </TableHead>
                <TableHead className="h-12 text-13 font-normal tracking-6 text-mute">
                  {head.name}
                </TableHead>
                <TableHead className="h-12 pr-0 text-right text-13 font-normal tracking-6 text-mute">
                  {head.count}
                </TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {companyPage.equipment.map((row) => (
                <TableRow key={row.name} className="border-rule hover:bg-paper">
                  <TableCell className="py-4 pl-0 text-mute">{row.kind}</TableCell>
                  <TableCell className="py-4">{row.name}</TableCell>
                  <TableCell className="py-4 pr-0 text-right font-num">{row.count}</TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </div>
      </div>
    </section>
  );
}
