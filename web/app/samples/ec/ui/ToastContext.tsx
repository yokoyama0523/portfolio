import { createContext, type ReactNode, useCallback, useContext, useEffect, useState } from "react";
import { Link } from "react-router";

const SHOWN_MS = 2600;

type Toast = { message: string; link?: { to: string; label: string }; stamp: number };

const ToastContext = createContext<((message: string, link?: Toast["link"]) => void) | null>(null);

export function ToastProvider({ children }: { children: ReactNode }) {
  const [toast, setToast] = useState<Toast | null>(null);
  const [visible, setVisible] = useState(false);
  const show = useCallback((message: string, link?: Toast["link"]) => {
    setToast({ message, link, stamp: Date.now() });
  }, []);
  useEffect(() => {
    if (!toast) return;
    setVisible(true);
    const timer = window.setTimeout(() => setVisible(false), SHOWN_MS);
    return () => window.clearTimeout(timer);
  }, [toast]);
  return (
    <ToastContext value={show}>
      {children}
      <div
        className="pointer-events-none fixed bottom-7 left-1/2 z-60 -translate-x-1/2 translate-y-4 bg-ink px-5 py-2.75 text-12.5 whitespace-nowrap text-w opacity-0 transition-all duration-300 data-on:pointer-events-auto data-on:translate-y-0 data-on:opacity-100 motion-reduce:transition-none"
        data-on={visible || undefined}
        role="status"
      >
        {toast?.message}
        {toast?.link && (
          <Link className="ml-2.5 border-b border-w text-w" to={toast.link.to}>
            {toast.link.label}
          </Link>
        )}
      </div>
    </ToastContext>
  );
}

export function useToast() {
  const value = useContext(ToastContext);
  if (!value) throw new Error("useToast must be used inside ToastProvider");
  return value;
}
