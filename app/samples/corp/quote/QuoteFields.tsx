import { type DragEvent, useState } from "react";
import { cx } from "~/samples/shared/cx";
import { quote } from "../content/quote";
import {
  cellControl,
  control,
  fieldset,
  hidden,
  hint,
  legend,
  option,
  options,
  plainButton,
} from "./ui";
import type { QuoteForm } from "./useQuoteForm";

const text = quote.parts;

const th = "bg-steel px-2.5 py-2 text-left text-10.5 font-normal tracking-14 text-mute";
const td = "border-t border-line px-2 py-1.5";
const hide = "max-sm:hidden";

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
    <fieldset className={fieldset}>
      <legend className={legend}>{quote.drawings.legend}</legend>
      <p className={hint}>{quote.drawings.hint}</p>
      <label
        className={cx(
          "relative block cursor-pointer border border-ink px-5 py-8 text-center transition-bg duration-200 has-focus-visible:outline-2 has-focus-visible:outline-offset-2 has-focus-visible:outline-blue",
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
        <input
          className={hidden}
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
      </label>
      <ul className="mt-3 grid gap-1.5">
        {form.drawings.map((drawing) => (
          <li
            key={drawing.id}
            className="flex items-center justify-between border border-line bg-white px-3 py-2 text-12.5"
          >
            <span>
              {drawing.name}
              <small className="ml-2.5 text-smaller text-mute">
                {(drawing.size / 1024).toFixed(0)} KB
              </small>
            </span>
            <button
              type="button"
              className={`${plainButton} text-12 text-mute`}
              onClick={() => form.removeDrawing(drawing.id)}
            >
              {quote.drawings.remove}
            </button>
          </li>
        ))}
      </ul>
    </fieldset>
  );
}

function Parts({ form }: { form: QuoteForm }) {
  return (
    <fieldset className={fieldset}>
      <legend className={legend}>{text.legend}</legend>
      <p className={hint}>{text.hint}</p>
      <div className="border border-ink bg-white">
        <table className="w-full text-12.5">
          <thead>
            <tr>
              <th className={th}>{text.columns.name}</th>
              <th className={th}>{text.columns.material}</th>
              <th className={th}>{text.columns.quantity}</th>
              <th className={cx(th, hide)}>{text.columns.finish}</th>
              <th className={th}>
                <span className="sr-only">{text.removeLabel}</span>
              </th>
            </tr>
          </thead>
          <tbody>
            {form.parts.map((part) => (
              <tr key={part.id}>
                <td className={td}>
                  <input
                    className={cellControl}
                    type="text"
                    aria-label={text.columns.name}
                    placeholder={text.namePlaceholder}
                    value={part.name}
                    onChange={(event) => form.updatePart(part.id, "name", event.target.value)}
                  />
                </td>
                <td className={td}>
                  <select
                    className={cellControl}
                    aria-label={text.columns.material}
                    value={part.material}
                    onChange={(event) => form.updatePart(part.id, "material", event.target.value)}
                  >
                    {text.materials.map((material) => (
                      <option key={material}>{material}</option>
                    ))}
                  </select>
                </td>
                <td className={`${td} w-22.5`}>
                  <input
                    className={cellControl}
                    type="text"
                    inputMode="numeric"
                    aria-label={text.columns.quantity}
                    placeholder={text.quantityPlaceholder}
                    value={part.quantity}
                    onChange={(event) => form.updatePart(part.id, "quantity", event.target.value)}
                  />
                </td>
                <td className={cx(td, hide)}>
                  <select
                    className={cellControl}
                    aria-label={text.columns.finish}
                    value={part.finish}
                    onChange={(event) => form.updatePart(part.id, "finish", event.target.value)}
                  >
                    {text.finishes.map((finish) => (
                      <option key={finish}>{finish}</option>
                    ))}
                  </select>
                </td>
                <td className={`${td} w-10`}>
                  <button
                    type="button"
                    className={`${plainButton} text-mute`}
                    aria-label={text.removeLabel}
                    onClick={() => form.removePart(part.id)}
                  >
                    {text.remove}
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
        <button
          type="button"
          className="cursor-pointer p-2.5 text-12 text-blue"
          onClick={form.addPart}
        >
          {text.add}
        </button>
      </div>
    </fieldset>
  );
}

export function QuoteFields({ form }: { form: QuoteForm }) {
  return (
    <div>
      <Drawings form={form} />
      <Parts form={form} />
      <fieldset className={fieldset}>
        <legend className={legend}>{quote.due.legend}</legend>
        <div className={options}>
          {quote.due.options.map((due) => (
            <label key={due} className={option}>
              <input
                className={hidden}
                type="radio"
                name="due"
                value={due}
                checked={form.due === due}
                onChange={() => form.setDue(due)}
              />
              {due}
            </label>
          ))}
        </div>
      </fieldset>
      <fieldset className={fieldset}>
        <legend className={legend}>{quote.note.legend}</legend>
        <textarea
          className={`${control} min-h-22.5 resize-y`}
          aria-label={quote.note.legend}
          placeholder={quote.note.placeholder}
          value={form.note}
          onChange={(event) => form.setNote(event.target.value)}
        />
      </fieldset>
    </div>
  );
}
