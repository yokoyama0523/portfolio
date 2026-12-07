import { toast } from "sonner";
import { adminPage } from "../../content/admin";
import type { StaffId } from "../../content/staff";
import { type Kind, officeActions } from "../../store/office";
import { staffName } from "../../store/requests";
import { Panel } from "../page/Panel";
import { OwnerSelect } from "./OwnerSelect";

type Props = { kind: Kind; id: string; owner: string };

export function OwnerPanel({ kind, id, owner }: Props) {
  const change = (next: string) => {
    officeActions.setOwner(kind, [id], next as StaffId | "");
    toast.success(adminPage.ownerField.changed(staffName(next)));
  };
  return (
    <Panel title={adminPage.ownerField.label}>
      <OwnerSelect id={`${id}-owner`} value={owner} onChange={change} />
    </Panel>
  );
}
