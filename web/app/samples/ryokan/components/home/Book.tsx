import { Fragment, type Ref } from "react";
import { Form } from "react-router";
import { Reveal } from "~/samples/shared/Reveal";
import { home } from "../../content/home";
import { inn } from "../../content/inn";
import { h2, reveal } from "../../ui";

const { book } = home;
const label = "block text-11 tracking-20 text-fg-2";
const control = "mt-1.5 w-full border-b border-fg py-2 tracking-6 text-fg";
const cell = "border-b border-line py-2.5";

export function Book({ sectionRef }: { sectionRef: Ref<HTMLElement> }) {
  return (
    <section
      ref={sectionRef}
      className="grid grid-cols-two gap-split py-sec pr-gut pl-indent max-lg:grid-cols-one max-lg:pl-gut"
      id={book.id}
    >
      <Reveal className={reveal}>
        <h2 className={`${h2} mb-4.5`}>{book.title}</h2>
        <Form
          className="grid max-w-form grid-cols-two gap-x-4.5 gap-y-3.5 max-sm:grid-cols-one"
          action={inn.paths.reserve}
          method="get"
        >
          <div>
            <label className={label}>
              {book.fields.date}
              <input className={`${control} datetime:py-px`} type="date" name="date" />
            </label>
          </div>
          <div>
            <label className={label}>
              {book.fields.nights.label}
              <select className={control} name="nights">
                {book.fields.nights.options.map((n) => (
                  <option key={n} value={n}>
                    {n}
                    {book.fields.nights.suffix}
                  </option>
                ))}
              </select>
            </label>
          </div>
          <div className="col-start-1 col-end-3 max-sm:col-end-auto">
            <label className={label}>
              {book.fields.adults.label}
              <select className={control} name="adults">
                {book.fields.adults.options.map((n) => (
                  <option key={n}>{n}</option>
                ))}
              </select>
            </label>
          </div>
          <button
            type="submit"
            className="col-start-1 col-end-3 mt-3 cursor-pointer bg-fg p-4 text-12 tracking-30 text-tone transition-tone duration-1400 max-sm:col-end-auto"
          >
            {book.submit}
          </button>
        </Form>
        <div className="mt-3.5 text-12 text-fg-2">
          {inn.telHours}
          <b className="block font-min text-20 font-normal tracking-6 text-fg">{inn.tel}</b>
        </div>
      </Reveal>
      <Reveal className={reveal}>
        <h2 className={`${h2} mb-4.5`}>{book.accessTitle}</h2>
        <dl className="grid grid-cols-access gap-x-3.5 text-12.5">
          {book.access.map((row) => (
            <Fragment key={row.term}>
              <dt className={`${cell} tracking-14 text-fg-2`}>{row.term}</dt>
              <dd className={cell}>{row.value}</dd>
            </Fragment>
          ))}
        </dl>
      </Reveal>
    </section>
  );
}
