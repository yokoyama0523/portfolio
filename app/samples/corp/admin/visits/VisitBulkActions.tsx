import { CalendarCheckIcon, CalendarXIcon } from "lucide-react";
import { useState } from "react";
import { toast } from "sonner";
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
} from "../../components/ui/alert-dialog";
import { Button } from "../../components/ui/button";
import { adminPage } from "../../content/admin";
import { officeActions, type Visit } from "../../store/office";

const text = adminPage.visits.bulk;

type Props = { rows: Visit[]; clear: () => void };

export function VisitBulkActions({ rows, clear }: Props) {
  const [asking, setAsking] = useState(false);
  const pending = rows.filter((visit) => visit.status === "new").map((visit) => visit.id);
  const open = rows
    .filter((visit) => visit.status === "new" || visit.status === "confirmed")
    .map((visit) => visit.id);
  const confirm = () => {
    officeActions.setVisitStatus(pending, "confirmed");
    toast.success(text.confirmed(pending.length));
    clear();
  };
  const cancel = () => {
    officeActions.setVisitStatus(open, "cancelled");
    toast.success(text.cancelled(open.length));
    setAsking(false);
    clear();
  };
  return (
    <>
      <Button variant="outline" size="sm" disabled={!pending.length} onClick={confirm}>
        <CalendarCheckIcon />
        {text.confirm}
      </Button>
      <Button
        variant="outline"
        size="sm"
        disabled={!open.length}
        onClick={() => setAsking(true)}
        className="text-err"
      >
        <CalendarXIcon />
        {text.cancel}
      </Button>
      <AlertDialog open={asking} onOpenChange={setAsking}>
        <AlertDialogContent className="font-got">
          <AlertDialogHeader>
            <AlertDialogTitle>{text.cancelTitle(open.length)}</AlertDialogTitle>
            <AlertDialogDescription>{text.cancelText}</AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel>{adminPage.visit.actions.keep}</AlertDialogCancel>
            <AlertDialogAction onClick={cancel} variant="destructive">
              {text.cancel}
            </AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    </>
  );
}
