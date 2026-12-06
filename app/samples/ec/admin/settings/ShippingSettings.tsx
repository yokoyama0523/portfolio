import { useEffect, useState } from "react";
import { adminPage } from "../../content/admin";
import { allSlots, islands } from "../../content/shipping";
import { useShop } from "../../store/ShopContext";
import type { Settings, ShippingZone } from "../../store/types";
import { useToast } from "../../ui/ToastContext";
import { SaveBar } from "../kit";
import { check, mute, selectControl, tableBase, td, th, thRight } from "../ui";
import { DaysInput, Section, YenField, YenInput } from "./parts";

const text = adminPage.settings;

const stackRow =
  "max-md:grid max-md:grid-cols-two max-md:items-start max-md:gap-x-3 max-md:gap-y-2.5 max-md:border-b max-md:border-line max-md:px-4 max-md:py-3.5";
const stackCell = "max-md:border-0 max-md:p-0";
const stackLabel = `${mute} mb-1.5 block md:hidden`;

export function ShippingSettings() {
  const { settings, admin } = useShop();
  const toast = useToast();
  const [draft, setDraft] = useState<Settings>(settings);
  useEffect(() => setDraft(settings), [settings]);
  const changed = JSON.stringify(draft) !== JSON.stringify(settings);

  const set = (changes: Partial<Settings>) => setDraft((current) => ({ ...current, ...changes }));
  const setZone = (id: string, changes: Partial<ShippingZone>) =>
    setDraft((current) => ({
      ...current,
      zones: current.zones.map((zone) => (zone.id === id ? { ...zone, ...changes } : zone)),
    }));
  const toggleSlot = (slot: string) =>
    setDraft((current) => ({
      ...current,
      slots: allSlots.filter((item) =>
        item === slot ? !current.slots.includes(slot) : current.slots.includes(item),
      ),
    }));

  const save = () => {
    admin.saveSettings(draft);
    toast(text.saved);
  };

  const c = text.shipping.columns;

  return (
    <>
      <div className="max-w-auth">
        <Section title={text.shipping.title} lead={text.shipping.text}>
          <div className="relative -mx-5 -mt-5 overflow-x-auto">
            <table className={`${tableBase} max-md:block`}>
              <thead className="max-md:hidden">
                <tr>
                  <th className={th}>{c.zone}</th>
                  <th className={thRight}>{c.fee}</th>
                  <th className={thRight}>{c.days}</th>
                  <th className={`${th} text-center`}>{c.free}</th>
                </tr>
              </thead>
              <tbody className="max-md:block">
                {draft.zones.map((zone) => (
                  <tr key={zone.id} className={stackRow}>
                    <td className={`${td} ${stackCell} max-md:col-span-2`}>
                      <span className="block font-medium">{zone.name}</span>
                      {zone.prefs.length > 1 && (
                        <ul
                          className={`${mute} mt-0.5 flex max-w-caption flex-wrap gap-x-2 leading-cozy`}
                        >
                          {zone.prefs.map((pref) => (
                            <li key={pref}>{pref}</li>
                          ))}
                        </ul>
                      )}
                    </td>
                    <td className={`${td} ${stackCell} w-36 max-md:w-auto`}>
                      <span className={stackLabel}>{c.fee}</span>
                      <YenInput
                        id={`zone-${zone.id}`}
                        label={`${zone.name} ${c.fee}`}
                        value={zone.fee}
                        onChange={(fee) => setZone(zone.id, { fee })}
                      />
                    </td>
                    <td
                      className={`${td} ${stackCell} w-28 text-right max-md:w-auto max-md:text-left`}
                    >
                      <span className={stackLabel}>{c.days}</span>
                      <DaysInput
                        label={`${zone.name} ${c.days}`}
                        value={zone.days}
                        onChange={(days) => setZone(zone.id, { days })}
                      />
                    </td>
                    <td
                      className={`${td} ${stackCell} w-28 text-center max-md:col-span-2 max-md:w-auto max-md:text-left`}
                    >
                      <label className="inline-flex cursor-pointer items-center gap-2">
                        <input
                          className={check}
                          type="checkbox"
                          aria-label={`${zone.name} ${c.free}`}
                          checked={zone.free}
                          onChange={(event) => setZone(zone.id, { free: event.target.checked })}
                        />
                        <span className={`${mute} md:hidden`}>{c.free}</span>
                      </label>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <div className="grid grid-cols-three gap-4 max-md:grid-cols-one">
            <YenField
              id="s-free"
              label={text.shipping.freeFrom}
              value={draft.freeFrom}
              onChange={(freeFrom) => set({ freeFrom })}
            />
            <YenField
              id="s-island"
              label={text.shipping.islandFee}
              value={draft.islandFee}
              onChange={(islandFee) => set({ islandFee })}
            />
            <div className="grid gap-1.5">
              <span className={mute}>{text.shipping.islandDays}</span>
              <DaysInput
                label={text.shipping.islandDays}
                value={draft.islandDays}
                onChange={(islandDays) => set({ islandDays })}
              />
            </div>
          </div>
          <div className={`${mute} leading-cozy`}>
            <p>{text.shipping.islands}</p>
            <ul className="mt-1 flex flex-wrap gap-x-3 text-body-soft">
              {islands.map((island) => (
                <li key={island.name}>{island.name}</li>
              ))}
            </ul>
          </div>
        </Section>

        <Section title={text.delivery.title} lead={text.delivery.text}>
          <div className="grid grid-cols-two gap-4 max-md:grid-cols-one">
            <div className="grid gap-1.5">
              <label className={mute} htmlFor="s-cutoff">
                {text.delivery.cutoff}
              </label>
              <select
                id="s-cutoff"
                className={`${selectControl} w-full`}
                value={draft.cutoffHour}
                onChange={(event) => set({ cutoffHour: Number(event.target.value) })}
              >
                {text.delivery.cutoffHours.map((hour) => (
                  <option key={hour} value={hour}>
                    {text.delivery.hour(hour)}
                  </option>
                ))}
              </select>
            </div>
            <div className="grid gap-1.5">
              <span className={mute}>{text.delivery.pickDays}</span>
              <DaysInput
                label={text.delivery.pickDays}
                value={draft.pickDays}
                onChange={(pickDays) => set({ pickDays })}
              />
            </div>
          </div>
          <fieldset className="grid gap-2.5">
            <legend className={`${mute} mb-2.5`}>{text.delivery.slots}</legend>
            <div className="flex flex-wrap gap-x-5 gap-y-2.5">
              {allSlots.map((slot) => (
                <label
                  key={slot}
                  className="inline-flex cursor-pointer items-center gap-2 text-12.5"
                >
                  <input
                    className={check}
                    type="checkbox"
                    checked={draft.slots.includes(slot)}
                    onChange={() => toggleSlot(slot)}
                  />
                  {slot}
                </label>
              ))}
            </div>
          </fieldset>
        </Section>

        <Section title={text.gift.title} lead={text.gift.text}>
          <div className="grid grid-cols-two gap-4 max-md:grid-cols-one">
            <YenField
              id="s-gift"
              label={text.gift.fee}
              value={draft.giftFee}
              onChange={(giftFee) => set({ giftFee })}
            />
          </div>
        </Section>
      </div>
      <SaveBar dirty={changed} onSave={save} onDiscard={() => setDraft(settings)} />
    </>
  );
}
