import { useId } from "react";
import { Button } from "../../../components/ui/button";
import { Field, FieldLabel, FieldLegend, FieldSet } from "../../../components/ui/field";
import { Input } from "../../../components/ui/input";
import { RadioGroup, RadioGroupItem } from "../../../components/ui/radio-group";
import { Textarea } from "../../../components/ui/textarea";
import { marketingPage, segmentRules } from "../../../content/office/marketing";
import { ymd } from "../../../lib/dates";
import { ConfirmButton } from "../../common/ConfirmButton";
import { FilterSelect } from "../../common/FilterSelect";
import { FormRow } from "../../common/FormRow";
import { Panel } from "../../common/Panel";
import { segmentIdOf } from "../useNewsletters";
import type { LetterAction, NewsletterDraft, Timing } from "./useNewsletterDraft";

const text = marketingPage.newsletters;
const editor = text.editor;
const timings: Timing[] = ["now", "later"];

type Props = {
  draft: NewsletterDraft;
  reach: number;
  now: Date;
  onAction: (action: LetterAction) => void;
  onRemove?: () => void;
};

export function NewsletterForm({ draft, reach, now, onAction, onRemove }: Props) {
  const formId = useId();
  return (
    <Panel>
      <div className="grid gap-5">
        <FormRow
          id={`${formId}-subject`}
          label={editor.subject}
          error={draft.missing ? editor.needSubject : undefined}
        >
          <Input
            id={`${formId}-subject`}
            value={draft.subject}
            aria-invalid={draft.missing || undefined}
            onChange={(event) => draft.setSubject(event.target.value)}
          />
        </FormRow>
        <FormRow id={`${formId}-segment`} label={editor.segment} hint={editor.reach(reach)}>
          <FilterSelect
            id={`${formId}-segment`}
            className="w-full"
            label={editor.segment}
            value={draft.segment}
            onChange={(value) => draft.setSegment(segmentIdOf(value))}
            options={segmentRules.map((rule) => ({ value: rule.id, label: rule.name }))}
          />
        </FormRow>
        <FormRow id={`${formId}-body`} label={editor.body} hint={editor.bodyHint}>
          <Textarea
            id={`${formId}-body`}
            className="min-h-60"
            value={draft.body}
            onChange={(event) => draft.setBody(event.target.value)}
          />
        </FormRow>
        <FieldSet>
          <FieldLegend variant="label">{editor.when}</FieldLegend>
          <RadioGroup
            value={draft.timing}
            onValueChange={(value) => draft.setTiming(value as Timing)}
          >
            {timings.map((value) => (
              <Field key={value} orientation="horizontal">
                <RadioGroupItem id={`${formId}-${value}`} value={value} />
                <FieldLabel htmlFor={`${formId}-${value}`} className="font-normal">
                  {editor[value]}
                </FieldLabel>
              </Field>
            ))}
          </RadioGroup>
          {draft.timing === "later" && (
            <div className="flex flex-wrap gap-2">
              <Input
                className="w-auto font-en"
                type="date"
                aria-label={editor.date}
                min={ymd(now)}
                value={draft.date}
                onChange={(event) => draft.setDate(event.target.value)}
              />
              <FilterSelect
                label={editor.time}
                value={draft.time}
                onChange={draft.setTime}
                options={text.times.map((item) => ({ value: item, label: item }))}
              />
            </div>
          )}
        </FieldSet>
        <div className="flex flex-wrap items-center gap-2 border-t pt-4">
          {onRemove && (
            <ConfirmButton
              title={editor.remove}
              description={editor.removeConfirm}
              confirm={editor.remove}
              destructive
              onConfirm={onRemove}
            >
              <Button variant="ghost" className="text-destructive hover:text-destructive">
                {editor.remove}
              </Button>
            </ConfirmButton>
          )}
          <span className="flex-1" />
          <Button variant="outline" onClick={() => onAction("draft")}>
            {editor.draft}
          </Button>
          <Button onClick={() => onAction("send")}>
            {draft.timing === "later" ? editor.schedule : editor.send}
          </Button>
        </div>
      </div>
    </Panel>
  );
}
