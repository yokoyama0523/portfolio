import { company } from "../../content/company";

export function Logo({ className }: { className: string }) {
  return (
    <>
      <span className="hidden" aria-hidden="true">
        {company.mark}
      </span>
      <span>
        <b className={`font-min font-bold tracking-14 ${className}`}>{company.name}</b>
        <small className="hidden">{company.latin}</small>
      </span>
    </>
  );
}
