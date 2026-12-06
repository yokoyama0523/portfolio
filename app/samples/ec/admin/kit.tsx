import { cloneElement, type ReactElement, type ReactNode, useEffect, useId, useState } from "react";
import { Link } from "react-router";
import { officeCommon } from "../content/office/nav";
import { BackIcon, ChevronIcon } from "./Icons";
import {
  big,
  card,
  cardBody,
  cardHead,
  cardTitle,
  mute,
  primary,
  quiet,
  secondary,
  tab,
  tabCount,
  tabs,
} from "./ui";

export const download = (name: string, content: string, type = "text/csv") => {
  const link = document.createElement("a");
  link.href = URL.createObjectURL(new Blob([content], { type }));
  link.download = name;
  link.click();
  URL.revokeObjectURL(link.href);
};

export function useNow() {
  const [now, setNow] = useState<Date | null>(null);
  useEffect(() => setNow(new Date()), []);
  return now;
}

const same = (a: unknown, b: unknown) => JSON.stringify(a) === JSON.stringify(b);

export function useDraft<T>(source: T) {
  const [base, setBase] = useState(source);
  const [draft, setDraft] = useState(source);
  if (base !== source) {
    setBase(source);
    setDraft(source);
  }
  return {
    draft,
    setDraft,
    set: <K extends keyof T>(key: K, value: T[K]) =>
      setDraft((current) => ({ ...current, [key]: value })),
    dirty: !same(draft, source),
    reset: () => setDraft(source),
  };
}

export function Lead({ children }: { children: ReactNode }) {
  return <p className="mb-5 max-w-lead text-12.5 leading-relaxed text-mute">{children}</p>;
}

export function BackLink({ to, label }: { to: string; label: string }) {
  return (
    <Link className={`${quiet} mb-3`} to={to}>
      <BackIcon className="size-3.5" />
      {label}
    </Link>
  );
}

type PanelProps = {
  title?: ReactNode;
  action?: ReactNode;
  children: ReactNode;
  className?: string;
  flush?: boolean;
};

export function Panel({ title, action, children, className = "", flush = false }: PanelProps) {
  return (
    <section className={`${card} ${className}`}>
      {(title || action) && (
        <div className={cardHead}>
          {title && <h2 className={cardTitle}>{title}</h2>}
          {action}
        </div>
      )}
      {flush ? children : <div className={cardBody}>{children}</div>}
    </section>
  );
}

type FieldProps = {
  label: string;
  hint?: ReactNode;
  error?: ReactNode;
  children: ReactElement<{ id?: string }>;
  className?: string;
};

export function Field({ label, hint, error, children, className = "" }: FieldProps) {
  const id = useId();
  return (
    <div className={`grid content-start gap-1.5 ${className}`}>
      <label htmlFor={id} className="text-12 text-body-soft">
        {label}
      </label>
      {cloneElement(children, { id })}
      {error && <span className="text-11.5 text-sale">{error}</span>}
      {hint && <span className={`${mute} leading-relaxed`}>{hint}</span>}
    </div>
  );
}

type ToggleProps = {
  checked: boolean;
  onChange: (checked: boolean) => void;
  label: ReactNode;
  disabled?: boolean;
  hint?: ReactNode;
};

export function Toggle({ checked, onChange, label, disabled, hint }: ToggleProps) {
  return (
    <label className="flex cursor-pointer items-start gap-3 has-disabled:cursor-not-allowed">
      <input
        type="checkbox"
        role="switch"
        aria-checked={checked}
        className="peer sr-only"
        checked={checked}
        disabled={disabled}
        onChange={(event) => onChange(event.target.checked)}
      />
      <span className="relative mt-0.5 h-4.5 w-8 shrink-0 rounded-pill bg-line transition-colors duration-200 peer-checked:bg-ink peer-focus-visible:outline-2 peer-focus-visible:outline-offset-2 peer-focus-visible:outline-ink peer-disabled:opacity-40 after:absolute after:top-0.5 after:left-0.5 after:size-3.5 after:rounded-circle after:bg-w after:transition-transform after:duration-200 peer-checked:after:translate-x-3.5" />
      <span className="grid gap-0.5 text-12.5 peer-disabled:opacity-60">
        {label}
        {hint && <span className={`${mute} leading-relaxed`}>{hint}</span>}
      </span>
    </label>
  );
}

const badgeTones = {
  neutral: "bg-done-soft text-body-soft",
  ok: "bg-ok-soft text-ok",
  warn: "bg-received-soft text-received",
  info: "bg-preparing-soft text-preparing",
  sale: "bg-sale-soft text-sale",
  ink: "bg-ink text-w",
};

export type Tone = keyof typeof badgeTones;

export function Badge({ tone = "neutral", children }: { tone?: Tone; children: ReactNode }) {
  return (
    <span
      className={`inline-flex items-center rounded-pill px-2.25 py-0.5 text-11 leading-snug whitespace-nowrap ${badgeTones[tone]}`}
    >
      {children}
    </span>
  );
}

export function KpiRow({
  children,
  columns = "grid-cols-kpi",
}: {
  children: ReactNode;
  columns?: string;
}) {
  return <div className={`mb-4 grid gap-3 ${columns}`}>{children}</div>;
}

export function Kpi({ label, value, note }: { label: string; value: ReactNode; note?: ReactNode }) {
  return (
    <div className={`${card} px-5 py-4`}>
      <p className={mute}>{label}</p>
      <p className={`${big} mt-1.5`}>{value}</p>
      {note && <p className={`${mute} mt-1 font-en tabular-nums`}>{note}</p>}
    </div>
  );
}

export type TabItem = { id: string; label: string; count?: number };

type TabsProps = {
  items: TabItem[];
  value: string;
  onChange: (id: string) => void;
  label: string;
  className?: string;
};

export function Tabs({ items, value, onChange, label, className = "" }: TabsProps) {
  return (
    <div className={`${tabs} ${className}`} role="tablist" aria-label={label}>
      {items.map((item) => (
        <button
          key={item.id}
          type="button"
          role="tab"
          aria-selected={item.id === value}
          className={tab}
          onClick={() => onChange(item.id)}
        >
          {item.label}
          {item.count !== undefined && <span className={tabCount}>{item.count}</span>}
        </button>
      ))}
    </div>
  );
}

export const pageOf = <T,>(rows: T[], page: number, perPage: number) => {
  const pages = Math.max(1, Math.ceil(rows.length / perPage));
  const current = Math.min(Math.max(1, page), pages);
  const start = (current - 1) * perPage;
  return { pages, current, start, rows: rows.slice(start, start + perPage) };
};

type PagerProps = {
  total: number;
  start: number;
  shown: number;
  current: number;
  pages: number;
  onPage: (page: number) => void;
};

export function Pager({ total, start, shown, current, pages, onPage }: PagerProps) {
  if (total === 0) return null;
  return (
    <div className="flex items-center justify-between gap-3 px-5 py-3">
      <span className={`${mute} font-en tabular-nums`}>
        {officeCommon.range(start + 1, start + shown, total)}
      </span>
      <span className="flex gap-1">
        <button
          type="button"
          className={`${secondary} w-9 px-0`}
          aria-label={officeCommon.prev}
          disabled={current === 1}
          onClick={() => onPage(current - 1)}
        >
          <BackIcon className="size-3.5" />
        </button>
        <button
          type="button"
          className={`${secondary} w-9 px-0`}
          aria-label={officeCommon.next}
          disabled={current === pages}
          onClick={() => onPage(current + 1)}
        >
          <ChevronIcon className="size-3.5" />
        </button>
      </span>
    </div>
  );
}

type SaveBarProps = {
  dirty: boolean;
  onSave: () => void;
  onDiscard: () => void;
  label?: string;
  note?: string;
};

export function SaveBar({
  dirty,
  onSave,
  onDiscard,
  label = officeCommon.save,
  note = officeCommon.unsaved,
}: SaveBarProps) {
  return (
    <div className="sticky bottom-0 z-2 mt-5 flex items-center justify-end gap-3 border-t border-line bg-admin-bg py-3.5 md:pr-40 max-md:pb-safe-62">
      {dirty && <span className={`${mute} mr-auto`}>{note}</span>}
      <button type="button" className={secondary} disabled={!dirty} onClick={onDiscard}>
        {officeCommon.discard}
      </button>
      <button type="button" className={primary} disabled={!dirty} onClick={onSave}>
        {label}
      </button>
    </div>
  );
}

export type BarRow = { id: string; label: ReactNode; value: number; display: ReactNode };

export function BarList({ rows, max }: { rows: BarRow[]; max?: number }) {
  const top = max ?? Math.max(1, ...rows.map((row) => row.value));
  return (
    <ul className="grid gap-2.5">
      {rows.map((row) => (
        <li
          key={row.id}
          className="grid grid-cols-bar items-center gap-3 text-12.5 max-md:grid-cols-two"
        >
          <span className="truncate">{row.label}</span>
          <svg
            className="h-2 w-full max-md:order-last max-md:col-span-2"
            viewBox="0 0 100 2"
            preserveAspectRatio="none"
            aria-hidden="true"
          >
            <rect width="100" height="2" className="fill-admin-bg" />
            <rect width={(row.value / top) * 100} height="2" className="fill-ink" />
          </svg>
          <span className="text-right font-en tabular-nums">{row.display}</span>
        </li>
      ))}
    </ul>
  );
}

export type Column = { day: string; value: number };

export function Columns({
  data,
  label,
  format,
}: {
  data: Column[];
  label: string;
  format: (value: number) => string;
}) {
  const [hover, setHover] = useState<number | null>(null);
  const top = Math.max(1, ...data.map((item) => item.value));
  const width = 100 / Math.max(1, data.length);
  const shown = hover === null ? data.at(-1) : data[hover];
  return (
    <figure className="grid gap-2">
      <figcaption className="flex h-5 items-baseline gap-3 font-en text-12 tabular-nums">
        {shown && (
          <>
            <span className={mute}>{shown.day.replace(/-/g, "/")}</span>
            <span>{format(shown.value)}</span>
          </>
        )}
      </figcaption>
      <svg
        className="h-chart w-full"
        viewBox="0 0 100 60"
        preserveAspectRatio="none"
        role="img"
        aria-label={label}
        onPointerLeave={() => setHover(null)}
      >
        {data.map((item, i) => {
          const height = (item.value / top) * 58;
          return (
            <g key={item.day} onPointerEnter={() => setHover(i)}>
              <rect x={i * width} y="0" width={width} height="60" className="fill-transparent" />
              <rect
                x={i * width + width * 0.18}
                y={60 - height}
                width={width * 0.64}
                height={height}
                className={item === shown ? "fill-ink" : "fill-body-soft"}
              />
            </g>
          );
        })}
      </svg>
      <div className="flex justify-between font-en text-10.5 text-mute tabular-nums">
        <span>{data[0]?.day.slice(5).replace("-", "/")}</span>
        <span>{data.at(-1)?.day.slice(5).replace("-", "/")}</span>
      </div>
    </figure>
  );
}

type DialogProps = {
  open: boolean;
  title: string;
  onClose: () => void;
  children: ReactNode;
  wide?: boolean;
};

export function Dialog({ open, title, onClose, children, wide = false }: DialogProps) {
  useEffect(() => {
    if (!open) return;
    const close = (event: KeyboardEvent) => {
      if (event.key === "Escape") onClose();
    };
    document.addEventListener("keydown", close);
    return () => document.removeEventListener("keydown", close);
  }, [open, onClose]);
  if (!open) return null;
  return (
    <div className="fixed inset-0 z-70 grid place-items-center overflow-auto p-4 print:static print:block print:p-0">
      <button
        type="button"
        className="fixed inset-0 cursor-default bg-scrim print:hidden"
        aria-label={officeCommon.close}
        tabIndex={-1}
        onClick={onClose}
      />
      <div
        role="dialog"
        aria-modal="true"
        aria-label={title}
        className={`relative w-full rounded-card bg-w shadow-float print:max-w-none print:rounded-none print:shadow-none ${wide ? "max-w-sheet" : "max-w-box"}`}
      >
        {children}
      </div>
    </div>
  );
}

export const ratio = (value: number, total: number) =>
  total ? `${((value / total) * 100).toFixed(1)}%` : "0%";
