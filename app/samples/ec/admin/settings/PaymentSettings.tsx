import { adminPage } from "../../content/admin";
import { settingsPage } from "../../content/office/settings";
import { allBrands } from "../../content/shipping";
import { yen } from "../../store/pricing";
import { useShop } from "../../store/ShopContext";
import type { Capture, Payment, Settings } from "../../store/types";
import { useToast } from "../../ui/ToastContext";
import { Badge, SaveBar, Toggle, useDraft } from "../kit";
import { check, mute, smallControl, tableBase, td, th, thRight } from "../ui";
import { Section, toNumber, YenField, YenInput } from "./parts";

const text = settingsPage.payments;
const cod = adminPage.settings.payment;
const methods = Object.keys(text.methodNames) as Payment[];
const captures = Object.keys(text.captureOptions) as Capture[];

export function PaymentSettings() {
  const { settings, admin } = useShop();
  const toast = useToast();
  const { draft, setDraft, dirty, reset } = useDraft<Settings>(settings);
  const set = (changes: Partial<Settings>) => setDraft((current) => ({ ...current, ...changes }));

  return (
    <>
      <div className="max-w-auth">
        <Section title={text.methods} lead={text.methodsLead}>
          <div className="grid gap-3">
            {methods.map((method) => (
              <Toggle
                key={method}
                checked={draft.methods.includes(method)}
                disabled={method === "card"}
                label={text.methodNames[method]}
                onChange={(on) =>
                  set({
                    methods: methods.filter((item) =>
                      item === method ? on : draft.methods.includes(item),
                    ),
                  })
                }
              />
            ))}
          </div>
          <p className="flex items-center gap-2 border-t border-line pt-4 text-12.5">
            <span className={mute}>{text.providerTitle}</span>
            <Badge tone="ok">{text.provider}</Badge>
          </p>
        </Section>

        <Section title={text.card}>
          <fieldset>
            <legend className={`${mute} mb-2.5`}>{text.brands}</legend>
            <div className="flex flex-wrap gap-x-5 gap-y-2.5">
              {allBrands.map((brand) => (
                <label
                  key={brand}
                  className="inline-flex cursor-pointer items-center gap-2 text-12.5"
                >
                  <input
                    className={check}
                    type="checkbox"
                    checked={draft.brands.includes(brand)}
                    onChange={() =>
                      set({
                        brands: allBrands.filter((item) =>
                          item === brand
                            ? !draft.brands.includes(brand)
                            : draft.brands.includes(item),
                        ),
                      })
                    }
                  />
                  <span className="font-en">{brand}</span>
                </label>
              ))}
            </div>
          </fieldset>
          <Toggle
            checked={draft.secure}
            label={text.secure}
            hint={text.secureNote}
            onChange={(secure) => set({ secure })}
          />
          <fieldset className="grid gap-2">
            <legend className={`${mute} mb-2`}>{text.capture}</legend>
            {captures.map((capture) => (
              <label key={capture} className="flex items-center gap-2.5 text-12.5">
                <input
                  type="radio"
                  name="capture"
                  className="size-3.5 accent-ink"
                  checked={draft.capture === capture}
                  onChange={() => set({ capture })}
                />
                {text.captureOptions[capture]}
              </label>
            ))}
            <p className={`${mute} mt-1 leading-relaxed`}>{text.captureNote}</p>
          </fieldset>
        </Section>

        <Section title={text.cvs}>
          <div className="grid gap-1.5">
            <span className={mute}>{text.cvsDays}</span>
            <span className="inline-flex items-center gap-1.5">
              <input
                className={smallControl}
                type="number"
                min={1}
                max={14}
                aria-label={text.cvsDays}
                value={draft.cvsDays}
                disabled={!draft.methods.includes("cvs")}
                onChange={(event) => set({ cvsDays: Math.max(1, toNumber(event.target.value)) })}
              />
              <span className={mute}>{text.cvsDaysUnit}</span>
            </span>
            <p className={`${mute} leading-relaxed`}>{text.cvsNote}</p>
          </div>
        </Section>

        <Section title={cod.title} lead={cod.text}>
          <div className="relative -mx-5 -mt-5 overflow-x-auto">
            <table className={tableBase}>
              <thead>
                <tr>
                  <th className={th}>{cod.columns.upTo}</th>
                  <th className={thRight}>{cod.columns.fee}</th>
                </tr>
              </thead>
              <tbody>
                {draft.codTiers.map((tier, i) => (
                  <tr key={tier.upTo}>
                    <td className={`${td} font-en tabular-nums`}>{cod.upTo(yen(tier.upTo))}</td>
                    <td className={`${td} w-36`}>
                      <YenInput
                        id={`cod-${tier.upTo}`}
                        label={`${cod.upTo(yen(tier.upTo))} ${cod.columns.fee}`}
                        value={tier.fee}
                        onChange={(fee) =>
                          set({
                            codTiers: draft.codTiers.map((item, index) =>
                              index === i ? { ...item, fee } : item,
                            ),
                          })
                        }
                      />
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <div className="grid grid-cols-two gap-4 max-md:grid-cols-one">
            <YenField
              id="s-limit"
              label={cod.payLimit}
              value={draft.payLimit}
              onChange={(payLimit) => set({ payLimit })}
            />
          </div>
        </Section>
      </div>
      <SaveBar
        dirty={dirty}
        onDiscard={reset}
        onSave={() => {
          admin.saveSettings(draft);
          toast(settingsPage.saved);
        }}
      />
    </>
  );
}
