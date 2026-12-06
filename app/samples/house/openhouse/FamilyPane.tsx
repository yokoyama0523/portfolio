import { openhouse } from "../content/openhouse";
import { Chips } from "./Chips";
import { OpenhouseField } from "./OpenhouseField";
import { OpenhouseFieldset } from "./OpenhouseFieldset";
import { OpenhouseSelect } from "./OpenhouseSelect";
import { StepNav } from "./StepNav";
import { type OpenhouseForm, STEP } from "./useOpenhouseForm";

const text = openhouse.family;

const asOptions = (values: readonly string[]) => values.map((value) => ({ value, label: value }));

export function FamilyPane({ form }: { form: OpenhouseForm }) {
  return (
    <section>
      <OpenhouseFieldset legend={text.legend} hint={text.hint}>
        <div className="grid grid-cols-two gap-x-5 gap-y-4 max-sm:grid-cols-one">
          <OpenhouseField id="adults" label={text.adults.label}>
            <OpenhouseSelect
              id="adults"
              options={text.adults.options}
              value={form.adults}
              onChange={form.setAdults}
            />
          </OpenhouseField>
          <OpenhouseField id="kids" label={text.kids.label}>
            <OpenhouseSelect
              id="kids"
              options={text.kids.options}
              value={form.kids}
              onChange={form.setKids}
            />
          </OpenhouseField>
        </div>
      </OpenhouseFieldset>
      <OpenhouseFieldset legend={text.stageLegend}>
        <Chips
          type="single"
          label={text.stageLegend}
          options={asOptions(text.stages)}
          value={form.stage}
          onChange={form.setStage}
        />
      </OpenhouseFieldset>
      <OpenhouseFieldset legend={text.interestLegend}>
        <Chips
          type="multiple"
          label={text.interestLegend}
          options={asOptions(text.interests)}
          value={form.interests}
          onChange={form.setInterests}
        />
      </OpenhouseFieldset>
      <OpenhouseFieldset legend={text.accessLegend}>
        <Chips
          type="single"
          label={text.accessLegend}
          options={text.access}
          value={form.access}
          onChange={form.setAccess}
        />
      </OpenhouseFieldset>
      <StepNav
        back={{ label: openhouse.back, onClick: () => form.go(STEP.schedule) }}
        next={{ label: text.next, onClick: () => form.go(STEP.contact) }}
      />
    </section>
  );
}
