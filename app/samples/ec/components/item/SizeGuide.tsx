import type { Product } from "../../content/catalog";
import { itemPage as text } from "../../content/item";
import { note } from "../../ui";
import { Measurements } from "../Measurements";

export function SizeGuide({
  product,
  open,
  onClose,
}: {
  product: Product;
  open: boolean;
  onClose: () => void;
}) {
  return (
    <div
      className="fixed inset-0 z-70 hidden place-items-center bg-scrim p-5 data-on:grid"
      data-on={open || undefined}
      role="dialog"
      aria-modal="true"
      aria-label={text.modal.label}
      onClick={(event) => {
        if (event.target === event.currentTarget) onClose();
      }}
      onKeyDown={(event) => {
        if (event.key === "Escape") onClose();
      }}
    >
      <div className="max-h-modal w-full max-w-panel overflow-auto bg-w p-7">
        <button type="button" className="float-right text-12.5" onClick={onClose}>
          {text.modal.close}
        </button>
        <h2 className="mb-3 text-16 font-medium">{text.modal.title}</h2>
        <Measurements product={product} />
        <p className={`${note} mt-3`}>{text.modal.note}</p>
      </div>
    </div>
  );
}
