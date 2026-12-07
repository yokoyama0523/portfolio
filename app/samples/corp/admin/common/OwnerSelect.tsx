import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "../../components/ui/select";
import { adminPage } from "../../content/admin";
import { staff } from "../../content/staff";

const UNASSIGNED = "none";

type Props = { id: string; value: string; onChange: (owner: string) => void };

export function OwnerSelect({ id, value, onChange }: Props) {
  return (
    <Select
      value={value || UNASSIGNED}
      onValueChange={(next) => onChange(next === UNASSIGNED ? "" : next)}
    >
      <SelectTrigger id={id} aria-label={adminPage.ownerField.label} className="w-full">
        <SelectValue placeholder={adminPage.ownerField.placeholder} />
      </SelectTrigger>
      <SelectContent>
        <SelectItem value={UNASSIGNED}>{adminPage.common.unassigned}</SelectItem>
        {staff.map((member) => (
          <SelectItem key={member.id} value={member.id}>
            {member.name}
            <span className="text-xs text-muted-foreground">{member.role}</span>
          </SelectItem>
        ))}
      </SelectContent>
    </Select>
  );
}
