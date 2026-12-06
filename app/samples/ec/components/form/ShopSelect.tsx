import type { ComponentProps } from "react";
import { cn } from "../../lib/utils";
import { NativeSelect } from "../ui/native-select";

export function ShopSelect({ className, ...props }: ComponentProps<typeof NativeSelect>) {
  return (
    <div className="*:w-full">
      <NativeSelect
        className={cn(
          "h-auto rounded-none border-line bg-w py-2.75 pl-3 text-14 shadow-none focus-visible:border-ink focus-visible:ring-0 aria-invalid:border-sale aria-invalid:ring-0",
          className,
        )}
        {...props}
      />
    </div>
  );
}
