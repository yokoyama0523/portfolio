import { type ReactNode, useEffect } from "react";
import { adminPage } from "../content/admin";
import { ghost } from "./ui";

type Props = { title: string; onClose: () => void; children: ReactNode };

export function Sheet({ title, onClose, children }: Props) {
  useEffect(() => {
    const close = (event: KeyboardEvent) => {
      if (event.key === "Escape") onClose();
    };
    window.addEventListener("keydown", close);
    return () => window.removeEventListener("keydown", close);
  }, [onClose]);

  return (
    <div className="fixed inset-0 z-60">
      <button
        type="button"
        className="absolute inset-0 cursor-pointer bg-scrim px-1.5 py-px text-ink"
        aria-label={adminPage.drawer.close}
        onClick={onClose}
      />
      <aside
        className="absolute top-0 right-0 bottom-0 w-drawer overflow-y-auto bg-paper px-7 pt-5.5 pb-10 shadow-drawer max-md:px-4.5 max-md:pt-4.5"
        aria-label={title}
      >
        <div className="mb-3 flex items-center justify-between gap-3">
          <h2 className="font-min text-20 leading-normal font-semibold tracking-10">{title}</h2>
          <button type="button" className={ghost()} onClick={onClose}>
            {adminPage.drawer.close}
          </button>
        </div>
        {children}
      </aside>
    </div>
  );
}
