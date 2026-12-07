import { Link } from "react-router";
import { adminPage } from "../../content/admin";

export function RowLink({ to, id }: { to: string; id: string }) {
  return (
    <Link
      to={to}
      aria-label={adminPage.common.open(id)}
      className="font-medium text-blue tabular-nums underline-offset-4 after:absolute after:inset-0 hover:underline"
    >
      {id}
    </Link>
  );
}
