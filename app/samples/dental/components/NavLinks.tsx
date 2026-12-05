import { Link } from "react-router";
import { type NavItem, nav } from "../content/chrome";
import { clinic } from "../content/clinic";

type Props = { onHome: boolean; onPick?: () => void; className?: string; linkClassName?: string };

function NavLink({
  item,
  onHome,
  onPick,
  linkClassName,
}: Omit<Props, "className"> & { item: NavItem }) {
  if (item.to) {
    return (
      <Link className={linkClassName} to={item.to} onClick={onPick}>
        {item.label}
      </Link>
    );
  }
  const id = item.id ?? "";
  if (onHome) {
    return (
      <a className={linkClassName} href={`#${id}`} onClick={onPick}>
        {item.label}
      </a>
    );
  }
  return (
    <Link className={linkClassName} to={clinic.paths.section(id)} onClick={onPick}>
      {item.label}
    </Link>
  );
}

export function NavLinks({ onHome, onPick, className, linkClassName }: Props) {
  return (
    <ul className={className}>
      {nav.map((item) => (
        <li key={item.label}>
          <NavLink item={item} onHome={onHome} onPick={onPick} linkClassName={linkClassName} />
        </li>
      ))}
    </ul>
  );
}
