import type { ReactNode } from "react";
import { icon } from "../ui";

type Props = { className?: string };

const stroke = {
  fill: "none",
  stroke: "currentColor",
  strokeWidth: 1.6,
  strokeLinecap: "round",
  strokeLinejoin: "round",
} as const;

export function Icon({ className = icon, children }: Props & { children: ReactNode }) {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true" className={className} {...stroke}>
      {children}
    </svg>
  );
}

export function SearchIcon({ className }: Props) {
  return (
    <Icon className={className}>
      <circle cx="11" cy="11" r="7" />
      <path d="M20 20l-4-4" />
    </Icon>
  );
}

export function UserIcon({ className }: Props) {
  return (
    <Icon className={className}>
      <circle cx="12" cy="8" r="4" />
      <path d="M4 21c0-4 4-6 8-6s8 2 8 6" />
    </Icon>
  );
}

export function HeartIcon({ className }: Props) {
  return (
    <Icon className={className}>
      <path d="M12 20s-7-4.5-7-10a4 4 0 0 1 7-2.5A4 4 0 0 1 19 10c0 5.5-7 10-7 10z" />
    </Icon>
  );
}

export function BagIcon({ className }: Props) {
  return (
    <Icon className={className}>
      <path d="M5 7h14l-1 12H6z" />
      <path d="M9 7a3 3 0 0 1 6 0" />
    </Icon>
  );
}
