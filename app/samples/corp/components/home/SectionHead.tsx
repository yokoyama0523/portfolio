import type { ReactNode } from "react";
import { h2, wrap } from "./ui";

export function SectionHead({
  label,
  title,
  text,
  textClassName = "mt-3.5",
}: {
  label: string;
  title: ReactNode;
  text?: string;
  textClassName?: string;
}) {
  return (
    <div className={`${wrap} mb-head`}>
      <div className="pt-label text-12 text-mute">{label}</div>
      <div>
        <h2 className={h2}>{title}</h2>
        {text && <p className={`${textClassName} max-w-lede text-mute`}>{text}</p>}
      </div>
    </div>
  );
}
