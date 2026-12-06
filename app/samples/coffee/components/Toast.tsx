import { useEffect, useState } from "react";

const SHOWN_MS = 1800;

type Props = { message: string; stamp: number; className: string };

export function Toast({ message, stamp, className }: Props) {
  const [visible, setVisible] = useState(false);
  useEffect(() => {
    if (!stamp) return;
    setVisible(true);
    const timer = window.setTimeout(() => setVisible(false), SHOWN_MS);
    return () => window.clearTimeout(timer);
  }, [stamp]);
  return (
    <div className={className} data-on={visible || undefined} role="status">
      {message}
    </div>
  );
}
