import { Fragment, type ReactNode, type Ref } from "react";
import { Form } from "react-router";
import { home } from "../../content/home";
import { inn } from "../../content/inn";
import { cn } from "../../lib/utils";
import { Reveal } from "../Reveal";
import { Button } from "../ui/button";
import { Field, FieldLabel } from "../ui/field";
import { Input } from "../ui/input";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "../ui/select";
import { SectionTitle } from "./SectionTitle";

const { book } = home;

type BookFieldProps = { id: string; label: string; wide?: boolean; children: ReactNode };

function BookField({ id, label, wide = false, children }: BookFieldProps) {
  return (
    <Field className={cn("gap-1.5", wide && "col-span-full")}>
      <FieldLabel htmlFor={id} className="text-11 leading-airy font-light tracking-20 text-fg-2">
        {label}
      </FieldLabel>
      {children}
    </Field>
  );
}

type BookSelectProps = { id: string; name: string; options: readonly string[]; suffix?: string };

function BookSelect({ id, name, options, suffix = "" }: BookSelectProps) {
  return (
    <Select name={name} defaultValue={options[0]}>
      <SelectTrigger
        id={id}
        className="min-h-12.5 w-full rounded-none border-0 border-b border-fg bg-transparent px-0 py-2 text-13.5 font-light tracking-6 text-fg shadow-none"
      >
        <SelectValue />
      </SelectTrigger>
      <SelectContent>
        {options.map((option) => (
          <SelectItem key={option} value={option} className="text-13.5">
            {option}
            {suffix}
          </SelectItem>
        ))}
      </SelectContent>
    </Select>
  );
}

export function Book({ sectionRef }: { sectionRef: Ref<HTMLElement> }) {
  return (
    <section
      ref={sectionRef}
      className="grid grid-cols-two gap-split py-sec pr-gut pl-indent max-lg:grid-cols-one max-lg:pl-gut"
      id={book.id}
    >
      <Reveal>
        <SectionTitle className="mb-4.5">{book.title}</SectionTitle>
        <Form
          className="grid max-w-form grid-cols-two gap-x-4.5 gap-y-3.5 max-sm:grid-cols-one"
          action={inn.paths.reserve}
          method="get"
        >
          <BookField id="book-date" label={book.fields.date}>
            <Input
              id="book-date"
              type="date"
              name="date"
              className="h-auto rounded-none border-0 border-b border-fg bg-transparent px-0 py-2 text-13.5 font-light tracking-6 text-fg shadow-none datetime:py-px md:text-13.5"
            />
          </BookField>
          <BookField id="book-nights" label={book.fields.nights.label}>
            <BookSelect
              id="book-nights"
              name="nights"
              options={book.fields.nights.options}
              suffix={book.fields.nights.suffix}
            />
          </BookField>
          <BookField id="book-adults" label={book.fields.adults.label} wide>
            <BookSelect id="book-adults" name="adults" options={book.fields.adults.options} />
          </BookField>
          <Button
            type="submit"
            className="col-span-full mt-3 h-auto rounded-none bg-fg p-4 text-12 font-light tracking-30 text-tone transition-tone duration-1400 hover:bg-fg"
          >
            {book.submit}
          </Button>
        </Form>
        <div className="mt-3.5 text-12 text-fg-2">
          {inn.telHours}
          <b className="block font-min text-20 font-normal tracking-6 text-fg">{inn.tel}</b>
        </div>
      </Reveal>
      <Reveal>
        <SectionTitle className="mb-4.5">{book.accessTitle}</SectionTitle>
        <dl className="grid grid-cols-access gap-x-3.5 text-12.5">
          {book.access.map((row) => (
            <Fragment key={row.term}>
              <dt className="border-b border-line py-2.5 tracking-14 text-fg-2">{row.term}</dt>
              <dd className="border-b border-line py-2.5">{row.value}</dd>
            </Fragment>
          ))}
        </dl>
      </Reveal>
    </section>
  );
}
