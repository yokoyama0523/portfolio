import { adminPage } from "../../content/admin";
import { staffName } from "../../store/requests";

export function OwnerName({ id }: { id: string }) {
  const name = staffName(id);
  return name ? (
    <span>{name}</span>
  ) : (
    <span className="text-muted-foreground">{adminPage.common.unassigned}</span>
  );
}
