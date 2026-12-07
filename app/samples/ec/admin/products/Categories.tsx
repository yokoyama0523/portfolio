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
import { DiscardItem } from "../page/DiscardItem";
import { Page } from "../page/Page";
import { PageActionBar } from "../page/PageActionBar";
import { PageBlock } from "../page/PageBlock";
import { PageLayout } from "../page/PageLayout";
import { PageTitle } from "../page/PageTitle";
import { SaveButton } from "../page/SaveButton";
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
    <PageBlock title={text.add} description={text.addNote}>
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
    </PageBlock>
  );
}

export function Categories({ title }: ScreenProps) {
  const categories = useCategories();
  const last = categories.list.length - 1;
  return (
    <Page>
      <PageTitle>{title}</PageTitle>
      <PageActionBar menu={<DiscardItem dirty={categories.dirty} onDiscard={categories.reset} />}>
        <SaveButton
          dirty={categories.dirty}
          onSave={() => {
            categories.save();
            toast.success(text.saved);
          }}
        />
      </PageActionBar>
      <PageLayout>
        <PageBlock column="main" title={text.listTitle} description={text.lead} flush>
          <Table>
            <TableHeader>
              <TableRow className="hover:bg-transparent">
                <TableHead className="w-24 first:pl-6 last:pr-6">{head.order}</TableHead>
                <TableHead className="first:pl-6 last:pr-6">{head.name}</TableHead>
                <TableHead className="first:pl-6 last:pr-6">{head.ja}</TableHead>
                <TableHead className="first:pl-6 last:pr-6 text-right">{head.products}</TableHead>
                <TableHead className="first:pl-6 last:pr-6">{head.visible}</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {categories.list.map((item, index) => (
                <TableRow key={item.id}>
                  <TableCell className="first:pl-6 last:pr-6">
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
                  <TableCell className="first:pl-6 last:pr-6 font-en">{item.name}</TableCell>
                  <TableCell className="first:pl-6 last:pr-6">{item.ja}</TableCell>
                  <TableCell className="first:pl-6 last:pr-6 text-right tabular-nums">
                    {text.count(categories.counts[item.id] ?? 0)}
                  </TableCell>
                  <TableCell className="first:pl-6 last:pr-6">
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
        </PageBlock>
        <PageBlock column="side" layout="bare">
          <AddCategory onAdd={categories.add} />
        </PageBlock>
      </PageLayout>
    </Page>
  );
}
