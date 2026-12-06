import { useOffice } from "../../store/office/OfficeContext";
import type { StoreProfile } from "../../store/office/types";
import { useOfficeDraft } from "./useOfficeDraft";

const empty: StoreProfile = {};

export function useLegalSettings() {
  const office = useOffice();
  const legal = useOfficeDraft("legal", empty);
  const profile = office.data?.profile ?? empty;
  return {
    ...legal,
    fillFromStore: () =>
      legal.setDraft((current) => ({
        ...current,
        seller: profile.company ?? current.seller,
        manager: profile.representative ?? current.manager,
        address: `〒${profile.zip} ${profile.address}`,
        tel: `${profile.tel}（受付 ${profile.hours}）`,
        email: profile.email ?? current.email,
      })),
  };
}
