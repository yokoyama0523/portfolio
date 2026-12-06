import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
} from "../components/ui/alert-dialog";
import { quote } from "../content/quote";
import { QuoteFields } from "./QuoteFields";
import { StepNav } from "./StepNav";
import type { QuoteForm } from "./useQuoteForm";
import { VisitFields } from "./VisitFields";

const skip = quote.drawings.skip;

export function ContentPane({ form }: { form: QuoteForm }) {
  return (
    <section>
      {form.mode === "quote" ? <QuoteFields form={form} /> : <VisitFields form={form} />}
      <StepNav next={{ label: quote.next.content, onClick: form.leaveContent }} />
      <AlertDialog open={form.askingSkip} onOpenChange={form.setAskingSkip}>
        <AlertDialogContent className="font-got text-ink">
          <AlertDialogHeader>
            <AlertDialogTitle className="font-min text-17 font-semibold tracking-6">
              {skip.title}
            </AlertDialogTitle>
            <AlertDialogDescription className="text-13 text-mute">
              {skip.text}
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel>{skip.cancel}</AlertDialogCancel>
            <AlertDialogAction onClick={form.confirmSkip}>{skip.confirm}</AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    </section>
  );
}
