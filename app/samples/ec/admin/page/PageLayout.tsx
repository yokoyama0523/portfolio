import { Children, isValidElement, type ReactNode } from "react";

type Column = "main" | "side" | "full";

const columnOf = (child: ReactNode): Column =>
  isValidElement<{ column?: Column }>(child) ? (child.props.column ?? "main") : "main";

export function PageLayout({ children }: { children: ReactNode }) {
  const items = Children.toArray(children);
  const full = items.filter((child) => columnOf(child) === "full");
  const main = items.filter((child) => columnOf(child) === "main");
  const side = items.filter((child) => columnOf(child) === "side");
  return (
    <div className="@container/layout w-full">
      <div className="grid grid-cols-1 gap-4 @3xl/layout:grid-cols-4">
        {full.length > 0 && <div className="min-w-0 space-y-4 @3xl/layout:col-span-4">{full}</div>}
        {main.length > 0 && (
          <div
            className={
              side.length > 0
                ? "min-w-0 space-y-4 @3xl/layout:col-span-3"
                : "min-w-0 space-y-4 @3xl/layout:col-span-4"
            }
          >
            {main}
          </div>
        )}
        {side.length > 0 && <div className="min-w-0 space-y-4 @3xl/layout:col-span-1">{side}</div>}
      </div>
    </div>
  );
}
