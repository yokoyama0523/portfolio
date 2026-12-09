import { cva, type VariantProps } from "class-variance-authority";
import { company } from "../content/company";

const logo = cva("flex items-center font-min font-semibold", {
  variants: {
    size: {
      sm: "gap-2 text-15 tracking-12",
      md: "gap-2.5 text-18 tracking-14",
      lg: "gap-4 text-30 tracking-14",
    },
  },
  defaultVariants: { size: "md" },
});

const mark = cva(
  "border-thick grid flex-none place-items-center border-current font-semibold tracking-normal",
  {
    variants: {
      size: {
        sm: "size-6 text-12",
        md: "size-7 text-14",
        lg: "size-11 text-22",
      },
    },
    defaultVariants: { size: "md" },
  },
);

export function Logo({ size }: VariantProps<typeof logo>) {
  return (
    <span className={logo({ size })}>
      <span aria-hidden="true" className={mark({ size })}>
        {company.mark}
      </span>
      <span>{company.name}</span>
    </span>
  );
}
