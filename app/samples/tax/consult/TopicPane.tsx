import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "../components/ui/select";
import { consult } from "../content/consult";
import { ChoiceCards } from "./ChoiceCards";
import { ConsultField } from "./ConsultField";
import { ConsultFieldset } from "./ConsultFieldset";
import { StepNav } from "./StepNav";
import { type ConsultForm, type Field, STEP } from "./useConsultForm";

export function TopicPane({ form }: { form: ConsultForm }) {
  return (
    <section>
      <ConsultFieldset legend={consult.topic.legend}>
        <ChoiceCards
          name="topic"
          options={consult.topic.options}
          value={form.values.topic}
          onChange={(value) => form.update("topic", value)}
        />
      </ConsultFieldset>
      <ConsultFieldset legend={consult.company.legend} hint={consult.company.hint}>
        <div className="grid grid-cols-three gap-x-5 gap-y-4 max-sm:grid-cols-one">
          {consult.company.fields.map((field) => (
            <ConsultField key={field.id} id={field.id} label={field.label}>
              <Select
                name={field.id}
                value={form.values[field.id as Field]}
                onValueChange={(value) => form.update(field.id as Field, value)}
              >
                <SelectTrigger
                  id={field.id}
                  className="min-h-12.5 w-full rounded-none bg-white px-3 text-14 text-ink shadow-none"
                >
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  {field.options.map((choice) => (
                    <SelectItem key={choice} value={choice} className="text-14">
                      {choice}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </ConsultField>
          ))}
        </div>
      </ConsultFieldset>
      <StepNav next={{ label: consult.company.next, onClick: () => form.go(STEP.schedule) }} />
    </section>
  );
}
