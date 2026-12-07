import { Children, isValidElement, type ReactNode } from "react";
import { PageActionBar } from "./PageActionBar";
import { PageDescription } from "./PageDescription";
import { PageTitle } from "./PageTitle";

const isOf = (child: ReactNode, type: unknown) => isValidElement(child) && child.type === type;

export function Page({ children }: { children: ReactNode }) {
  const items = Children.toArray(children);
  const title = items.find((child) => isOf(child, PageTitle));
  const description = items.find((child) => isOf(child, PageDescription));
  const actions = items.find((child) => isOf(child, PageActionBar));
  const content = items.filter(
    (child) => child !== title && child !== description && child !== actions,
  );
  return (
    <div className="m-4 space-y-4 print:m-0">
      <header className="flex flex-wrap items-center justify-between gap-4 print:hidden">
        <div className="flex min-w-0 flex-col gap-1">
          {title}
          {description}
        </div>
        {actions && (
          <div className="flex min-w-0 max-w-full shrink items-center gap-2">{actions}</div>
        )}
      </header>
      {content}
    </div>
  );
}
