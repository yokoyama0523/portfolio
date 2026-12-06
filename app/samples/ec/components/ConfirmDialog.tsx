import { ShopButton } from "./ShopButton";
import {
  AlertDialog,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
} from "./ui/alert-dialog";

type Props = {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  title: string;
  description?: string;
  confirm: string;
  cancel: string;
  onConfirm: () => void;
};

export function ConfirmDialog({
  open,
  onOpenChange,
  title,
  description,
  confirm,
  cancel,
  onConfirm,
}: Props) {
  return (
    <AlertDialog open={open} onOpenChange={onOpenChange}>
      <AlertDialogContent className="max-w-panel gap-5 rounded-none border-0 bg-w p-7 font-f text-ink sm:max-w-panel">
        <AlertDialogHeader className="text-left sm:text-left">
          <AlertDialogTitle className="text-15 font-medium">{title}</AlertDialogTitle>
          <AlertDialogDescription className={description ? "text-12.5 text-mute" : "sr-only"}>
            {description ?? title}
          </AlertDialogDescription>
        </AlertDialogHeader>
        <AlertDialogFooter className="gap-2">
          <ShopButton type="button" tone="g" size="sm" onClick={() => onOpenChange(false)}>
            {cancel}
          </ShopButton>
          <ShopButton
            type="button"
            size="sm"
            onClick={() => {
              onConfirm();
              onOpenChange(false);
            }}
          >
            {confirm}
          </ShopButton>
        </AlertDialogFooter>
      </AlertDialogContent>
    </AlertDialog>
  );
}
