import type { ComponentProps } from "react";
import { cn } from "../../lib/utils";
import { RadioGroup } from "../ui/radio-group";

export function ChoiceGroup({ className, ...props }: ComponentProps<typeof RadioGroup>) {
  return <RadioGroup className={cn("grid grid-cols-options gap-2.5", className)} {...props} />;
}
