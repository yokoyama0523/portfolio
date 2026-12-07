import { CalendarCheckIcon, CalendarXIcon, CheckIcon } from "lucide-react";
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
import { fromYmd, startOfToday } from "../../lib/dates";
import { officeActions, type Visit, type VisitStatus } from "../../store/office";

const text = adminPage.visit.actions;

export function VisitActions({ visit }: { visit: Visit }) {
  const [asking, setAsking] = useState(false);
  const move = (status: VisitStatus, done: string) => {
    officeActions.setVisitStatus([visit.id], status);
    toast.success(done);
  };
  const open = visit.status === "new" || visit.status === "confirmed";
  const past = fromYmd(visit.date) <= startOfToday();
  return (
    <>
      {open && (
        <Button variant="outline" className="text-err" onClick={() => setAsking(true)}>
          <CalendarXIcon />
          {text.cancel}
        </Button>
      )}
      {visit.status === "new" && (
        <Button onClick={() => move("confirmed", text.confirmed)}>
          <CalendarCheckIcon />
          {text.confirm}
        </Button>
      )}
      {visit.status === "confirmed" && past && (
        <Button onClick={() => move("done", text.doneToast)}>
          <CheckIcon />
          {text.done}
        </Button>
      )}
      <AlertDialog open={asking} onOpenChange={setAsking}>
        <AlertDialogContent className="font-got">
          <AlertDialogHeader>
            <AlertDialogTitle>{text.cancelTitle}</AlertDialogTitle>
            <AlertDialogDescription>{text.cancelText}</AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel>{text.keep}</AlertDialogCancel>
            <AlertDialogAction
              variant="destructive"
              onClick={() => move("cancelled", text.cancelled)}
            >
              {text.cancel}
            </AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    </>
  );
}
