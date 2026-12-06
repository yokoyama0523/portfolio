import { clinic } from "../content/clinic";
import { cn } from "../lib/utils";

type Props = { label: string; className?: string; labelClassName?: string };

export function TelLink({ label, className, labelClassName }: Props) {
  return (
    <>
      <small className={cn("block text-12 leading-normal text-ink-2", labelClassName)}>
        {label}
      </small>
      <a
        className={cn("font-min font-medium leading-tight tracking-8 whitespace-nowrap", className)}
        href={clinic.telHref}
      >
        {clinic.tel}
      </a>
    </>
  );
}
