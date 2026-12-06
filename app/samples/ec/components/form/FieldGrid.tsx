import type { ComponentProps } from "react";
import { cn } from "../../lib/utils";
import { FieldGroup } from "../ui/field";

export function FieldGrid({ className, ...props }: ComponentProps<typeof FieldGroup>) {
  return (
    <FieldGroup
      className={cn("grid grid-cols-two gap-x-4.5 gap-y-3.5 max-md:grid-cols-one", className)}
      {...props}
    />
  );
}
