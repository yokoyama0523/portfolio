import type { TaxSettings } from "../../store/office/types";
import { useOfficeDraft } from "./useOfficeDraft";

export const TAX_EXAMPLE = 198000;
const round = { floor: Math.floor, round: Math.round, ceil: Math.ceil };
const fallback: TaxSettings = {
  rate: 10,
  reduced: 8,
  display: "included",
  rounding: "floor",
  invoice: "",
};

export function useTaxSettings() {
  const tax = useOfficeDraft("tax", fallback);
  const { draft } = tax;
  return {
    ...tax,
    exampleTax: round[draft.rounding]((TAX_EXAMPLE * draft.rate) / (100 + draft.rate)),
    invoiceInvalid: draft.invoice !== "" && !/^T\d{13}$/.test(draft.invoice),
    setInvoice: (value: string) => tax.set("invoice", value.toUpperCase().replace(/[^T0-9]/g, "")),
  };
}
