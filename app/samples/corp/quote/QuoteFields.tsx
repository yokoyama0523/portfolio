import { type DragEvent, type ReactNode, useState } from "react";
import { Button } from "../components/ui/button";
import { Input } from "../components/ui/input";
import { Label } from "../components/ui/label";
import { RadioGroup, RadioGroupItem } from "../components/ui/radio-group";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "../components/ui/table";
import { Textarea } from "../components/ui/textarea";
import { quote } from "../content/quote";
import { cn } from "../lib/utils";
import { ChoiceChip } from "./ChoiceChip";
import { QuoteFieldset } from "./QuoteFieldset";
import { QuoteInput } from "./QuoteInput";
import { QuoteSelect } from "./QuoteSelect";
import type { QuoteForm } from "./useQuoteForm";

const text = quote.parts;

function Drawings({ form }: { form: QuoteForm }) {
  const [over, setOver] = useState(false);
  const hold = (event: DragEvent<HTMLLabelElement>) => {
    event.preventDefault();
    setOver(true);
  };
  const release = (event: DragEvent<HTMLLabelElement>) => {
    event.preventDefault();
    setOver(false);
  };
  return (
    <QuoteFieldset legend={quote.drawings.legend} hint={quote.drawings.hint}>
      <Label
        className={cn(
          "relative block cursor-pointer border border-ink px-5 py-8 text-center leading-body font-normal transition-bg duration-200 has-focus-visible:outline-2 has-focus-visible:outline-offset-2 has-focus-visible:outline-blue",
          over ? "border-solid bg-drop" : "border-dashed bg-white",
        )}
        onDragEnter={hold}
        onDragOver={hold}
        onDragLeave={release}
        onDrop={(event) => {
          release(event);
          form.addDrawings(event.dataTransfer.files);
        }}
      >
        <Input
          className="sr-only size-px border-0 p-0"
          type="file"
          multiple
          accept={quote.drawings.accept}
          onChange={(event) => {
            form.addDrawings(event.target.files);
            event.target.value = "";
          }}
        />
        <b className="block text-15 font-medium">{quote.drawings.drop}</b>
        <small className="text-12 text-mute">{quote.drawings.multiple}</small>
      </Label>
      <ul className="mt-3 grid gap-1.5">
        {form.drawings.map((drawing) => (
          <li
            key={drawing.id}
            className="flex items-center justify-between border border-line bg-white px-3 py-2 text-12.5"
          >
            <span>
              {drawing.name}
              <small className="ml-2.5 text-smaller text-mute">
                {quote.drawings.size(drawing.size)}
              </small>
            </span>
            <Button
              type="button"
              variant="ghost"
              className="h-auto rounded-none px-1.5 py-px text-12 font-normal text-mute hover:bg-transparent hover:text-ink"
              aria-label={quote.drawings.removeLabel(drawing.name)}
              onClick={() => form.removeDrawing(drawing.id)}
            >
              {quote.drawings.remove}
            </Button>
          </li>
        ))}
      </ul>
    </QuoteFieldset>
  );
}

function HeadCell({ className, children }: { className?: string; children: ReactNode }) {
  return (
    <TableHead
      className={cn(
        "h-auto bg-steel px-2.5 py-2 text-10.5 font-normal tracking-14 whitespace-normal text-mute",
        className,
      )}
    >
      {children}
    </TableHead>
  );
}

function BodyCell({ className, children }: { className?: string; children: ReactNode }) {
  return (
    <TableCell className={cn("border-t border-line px-2 py-1.5 whitespace-normal", className)}>
      {children}
    </TableCell>
  );
}

function Parts({ form }: { form: QuoteForm }) {
  return (
    <QuoteFieldset legend={text.legend} hint={text.hint}>
      <div className="border border-ink bg-white">
        <Table className="text-12.5">
          <TableHeader>
            <TableRow className="border-0 hover:bg-transparent">
              <HeadCell>{text.columns.name}</HeadCell>
              <HeadCell>{text.columns.material}</HeadCell>
              <HeadCell>{text.columns.quantity}</HeadCell>
              <HeadCell className="max-sm:hidden">{text.columns.finish}</HeadCell>
              <HeadCell>
                <span className="sr-only">{text.removeLabel}</span>
              </HeadCell>
            </TableRow>
          </TableHeader>
          <TableBody>
            {form.parts.map((part) => (
              <TableRow key={part.id} className="border-0 hover:bg-transparent">
                <BodyCell>
                  <QuoteInput
                    density="cell"
                    type="text"
                    aria-label={text.columns.name}
                    placeholder={text.namePlaceholder}
                    value={part.name}
                    onChange={(event) => form.updatePart(part.id, "name", event.target.value)}
                  />
                </BodyCell>
                <BodyCell>
                  <QuoteSelect
                    density="cell"
                    label={text.columns.material}
                    options={text.materials}
                    value={part.material}
                    onChange={(value) => form.updatePart(part.id, "material", value)}
                  />
                </BodyCell>
                <BodyCell className="w-22.5">
                  <QuoteInput
                    density="cell"
                    type="text"
                    inputMode="numeric"
                    aria-label={text.columns.quantity}
                    placeholder={text.quantityPlaceholder}
                    value={part.quantity}
                    onChange={(event) => form.updatePart(part.id, "quantity", event.target.value)}
                  />
                </BodyCell>
                <BodyCell className="max-sm:hidden">
                  <QuoteSelect
                    density="cell"
                    label={text.columns.finish}
                    options={text.finishes}
                    value={part.finish}
                    onChange={(value) => form.updatePart(part.id, "finish", value)}
                  />
                </BodyCell>
                <BodyCell className="w-10">
                  <Button
                    type="button"
                    variant="ghost"
                    className="h-auto rounded-none px-1.5 py-px text-12.5 font-normal text-mute hover:bg-transparent hover:text-ink"
                    aria-label={text.removeLabel}
                    disabled={form.parts.length === 1}
                    onClick={() => form.removePart(part.id)}
                  >
                    {text.remove}
                  </Button>
                </BodyCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
        <Button
          type="button"
          variant="ghost"
          className="h-auto rounded-none p-2.5 text-12 font-normal text-blue hover:bg-transparent hover:text-blue"
          onClick={form.addPart}
        >
          {text.add}
        </Button>
      </div>
    </QuoteFieldset>
  );
}

export function QuoteFields({ form }: { form: QuoteForm }) {
  return (
    <div>
      <Drawings form={form} />
      <Parts form={form} />
      <QuoteFieldset legend={quote.due.legend}>
        <RadioGroup
          name="due"
          aria-label={quote.due.legend}
          value={form.due}
          onValueChange={form.setDue}
          className="flex flex-wrap gap-2.5"
        >
          {quote.due.options.map((due, i) => {
            const id = `due-${i}`;
            return (
              <ChoiceChip key={due} htmlFor={id}>
                <RadioGroupItem id={id} value={due} className="sr-only" />
                {due}
              </ChoiceChip>
            );
          })}
        </RadioGroup>
      </QuoteFieldset>
      <QuoteFieldset legend={quote.note.legend}>
        <Textarea
          className="min-h-22.5 resize-y rounded-none border-line bg-white px-3 py-2.5 text-13.5 tracking-normal text-ink shadow-none placeholder:text-placeholder focus-visible:border-ink md:text-13.5"
          aria-label={quote.note.legend}
          placeholder={quote.note.placeholder}
          value={form.note}
          onChange={(event) => form.setNote(event.target.value)}
        />
      </QuoteFieldset>
    </div>
  );
}
