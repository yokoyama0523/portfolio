import { cx } from "~/samples/shared/cx";
import { type Mode, quote } from "../content/quote";

const modes: Mode[] = ["quote", "visit"];

export function ModeTabs({ mode, onChange }: { mode: Mode; onChange: (mode: Mode) => void }) {
  return (
    <div className="mb-8.5 flex max-w-tabs border border-ink bg-white">
      {modes.map((item) => (
        <button
          key={item}
          type="button"
          className={cx(
            "flex-1 cursor-pointer p-3 text-13 tracking-8",
            item === mode && "bg-ink text-white",
          )}
          aria-pressed={item === mode}
          onClick={() => onChange(item)}
        >
          {quote.modes[item].tab}
        </button>
      ))}
    </div>
  );
}
