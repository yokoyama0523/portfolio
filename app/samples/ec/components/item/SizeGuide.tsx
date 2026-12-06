import type { Product } from "../../content/catalog";
import { itemPage as text } from "../../content/item";
import { Measurements } from "../Measurements";
import { Note } from "../Note";
import { Dialog, DialogContent, DialogDescription, DialogTitle } from "../ui/dialog";

type Props = { product: Product; open: boolean; onOpenChange: (open: boolean) => void };

export function SizeGuide({ product, open, onOpenChange }: Props) {
  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-h-modal max-w-panel gap-3 overflow-auto rounded-none border-0 bg-w p-7 font-f text-ink sm:max-w-panel">
        <DialogTitle className="text-16 font-medium">{text.modal.title}</DialogTitle>
        <DialogDescription className="sr-only">{text.modal.label}</DialogDescription>
        <Measurements product={product} />
        <Note>{text.modal.note}</Note>
      </DialogContent>
    </Dialog>
  );
}
