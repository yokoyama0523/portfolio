import { ArrowDownIcon, ArrowUpIcon, PlusIcon } from "lucide-react";
import { useId, useState } from "react";
import { toast } from "sonner";
import { Button } from "../../components/ui/button";
import { Input } from "../../components/ui/input";
import { Switch } from "../../components/ui/switch";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "../../components/ui/table";
import { productsPage } from "../../content/office/products";
import { FormRow } from "../common/FormRow";
import { PageHeader } from "../common/PageHeader";
import { Panel } from "../common/Panel";
import { SaveBar } from "../common/SaveBar";
import type { ScreenProps } from "../screens";
import { useCategories } from "./useCategories";

const text = productsPage.categories;
const head = text.columns;

function AddCategory({ onAdd }: { onAdd: (name: string, ja: string) => void }) {
  const formId = useId();
  const [name, setName] = useState("");
  const [ja, setJa] = useState("");
  const ready = name.trim() !== "" && ja.trim() !== "";
  return (
    <Panel title={text.add} description={text.addNote}>
      <form
        className="flex flex-wrap items-end gap-3"
        onSubmit={(event) => {
          event.preventDefault();
          if (!ready) return;
          onAdd(name, ja);
          setName("");
          setJa("");
          toast.success(text.added);
        }}
      >
        <FormRow id={`${formId}-name`} label={text.newName} className="flex-1 basis-48">
          <Input
            id={`${formId}-name`}
            className="font-en"
            value={name}
            onChange={(event) => setName(event.target.value)}
          />
        </FormRow>
        <FormRow id={`${formId}-ja`} label={text.newJa} className="flex-1 basis-48">
          <Input id={`${formId}-ja`} value={ja} onChange={(event) => setJa(event.target.value)} />
        </FormRow>
        <Button type="submit" variant="outline" disabled={!ready}>
          <PlusIcon />
          {text.add}
        </Button>
      </form>
    </Panel>
  );
}

export function Categories({ title }: ScreenProps) {
  const categories = useCategories();
  const last = categories.list.length - 1;
  return (
    <>
      <PageHeader title={title} description={text.lead} />
      <Panel flush>
        <Table>
          <TableHeader className="bg-muted/50">
            <TableRow className="hover:bg-transparent">
              <TableHead className="w-24 px-4">{head.order}</TableHead>
              <TableHead className="px-4">{head.name}</TableHead>
              <TableHead className="px-4">{head.ja}</TableHead>
              <TableHead className="px-4 text-right">{head.products}</TableHead>
              <TableHead className="px-4">{head.visible}</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {categories.list.map((item, index) => (
              <TableRow key={item.id}>
                <TableCell className="px-4">
                  <span className="flex gap-1">
                    <Button
                      variant="outline"
                      size="icon-sm"
                      aria-label={text.up(item.ja)}
                      disabled={index === 0}
                      onClick={() => categories.move(index, index - 1)}
                    >
                      <ArrowUpIcon />
                    </Button>
                    <Button
                      variant="outline"
                      size="icon-sm"
                      aria-label={text.down(item.ja)}
                      disabled={index === last}
                      onClick={() => categories.move(index, index + 1)}
                    >
                      <ArrowDownIcon />
                    </Button>
                  </span>
                </TableCell>
                <TableCell className="px-4 font-en">{item.name}</TableCell>
                <TableCell className="px-4">{item.ja}</TableCell>
                <TableCell className="px-4 text-right tabular-nums">
                  {text.count(categories.counts[item.id] ?? 0)}
                </TableCell>
                <TableCell className="px-4">
                  <Switch
                    checked={item.visible}
                    aria-label={text.visible(item.ja)}
                    onCheckedChange={(visible) => categories.setVisible(item.id, visible)}
                  />
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </Panel>
      <AddCategory onAdd={categories.add} />
      <SaveBar
        dirty={categories.dirty}
        onDiscard={categories.reset}
        onSave={() => {
          categories.save();
          toast.success(text.saved);
        }}
      />
    </>
  );
}
