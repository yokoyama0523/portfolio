import { allBrands, allSlots } from "../../content/shipping";
import { useShop } from "../../store/ShopContext";
import type { CodTier, Payment, Settings, ShippingZone } from "../../store/types";
import { useDraft } from "../useDraft";

export const paymentMethods: Payment[] = ["card", "cvs", "cod"];

const toggled = <T>(all: readonly T[], picked: readonly T[], item: T, on: boolean) =>
  all.filter((value) => (value === item ? on : picked.includes(value)));

export function useShopSettings() {
  const { settings, admin } = useShop();
  const { draft, setDraft, dirty, reset } = useDraft<Settings>(settings);
  const patch = (changes: Partial<Settings>) => setDraft((current) => ({ ...current, ...changes }));
  return {
    draft,
    dirty,
    reset,
    patch,
    setZone: (id: string, changes: Partial<ShippingZone>) =>
      setDraft((current) => ({
        ...current,
        zones: current.zones.map((zone) => (zone.id === id ? { ...zone, ...changes } : zone)),
      })),
    setTier: (upTo: number, changes: Partial<CodTier>) =>
      setDraft((current) => ({
        ...current,
        codTiers: current.codTiers.map((tier) =>
          tier.upTo === upTo ? { ...tier, ...changes } : tier,
        ),
      })),
    toggleSlot: (slot: string, on: boolean) =>
      setDraft((current) => ({ ...current, slots: toggled(allSlots, current.slots, slot, on) })),
    toggleBrand: (brand: string, on: boolean) =>
      setDraft((current) => ({
        ...current,
        brands: toggled(allBrands, current.brands, brand, on),
      })),
    toggleMethod: (method: Payment, on: boolean) =>
      setDraft((current) => ({
        ...current,
        methods: toggled(paymentMethods, current.methods, method, on),
      })),
    save: () => admin.saveSettings(draft),
  };
}
