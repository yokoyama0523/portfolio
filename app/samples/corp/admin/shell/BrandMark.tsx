import { company } from "../../content/company";

export function BrandMark() {
  return (
    <span
      aria-hidden="true"
      className="border-thick grid aspect-square size-8 flex-none place-items-center border-sidebar-primary bg-sidebar-primary font-min text-base font-bold text-sidebar-primary-foreground"
    >
      {company.mark}
    </span>
  );
}
