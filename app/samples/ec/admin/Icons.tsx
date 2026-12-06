import { Icon } from "../ui/Icons";

type Props = { className?: string };

export function HomeIcon({ className }: Props) {
  return (
    <Icon className={className}>
      <path d="M4 10.5 12 4l8 6.5V20h-5.5v-6h-5v6H4z" />
    </Icon>
  );
}

export function OrdersIcon({ className }: Props) {
  return (
    <Icon className={className}>
      <path d="M6 3h12v18l-3-2-3 2-3-2-3 2z" />
      <path d="M9 8h6M9 12h6" />
    </Icon>
  );
}

export function TagIcon({ className }: Props) {
  return (
    <Icon className={className}>
      <path d="M3.5 12.5 12 4h8v8l-8.5 8.5z" />
      <circle cx="16" cy="8" r="1.2" />
    </Icon>
  );
}

export function ClientsIcon({ className }: Props) {
  return (
    <Icon className={className}>
      <circle cx="9" cy="8" r="3.5" />
      <path d="M2.5 20c0-3.6 2.9-6 6.5-6s6.5 2.4 6.5 6" />
      <path d="M16 4.6a3.5 3.5 0 0 1 0 6.8M18.5 14.4c1.8.8 3 2.8 3 5.6" />
    </Icon>
  );
}

export function SlidersIcon({ className }: Props) {
  return (
    <Icon className={className}>
      <path d="M4 7h10M18 7h2M4 17h2M10 17h10" />
      <circle cx="16" cy="7" r="2" />
      <circle cx="8" cy="17" r="2" />
    </Icon>
  );
}

export function ExternalIcon({ className }: Props) {
  return (
    <Icon className={className}>
      <path d="M14 4h6v6M20 4l-9 9" />
      <path d="M18 14v6H4V6h6" />
    </Icon>
  );
}

export function LogoutIcon({ className }: Props) {
  return (
    <Icon className={className}>
      <path d="M10 4H5v16h5" />
      <path d="M15 8l4 4-4 4M19 12H9" />
    </Icon>
  );
}

export function ChevronIcon({ className }: Props) {
  return (
    <Icon className={className}>
      <path d="m9 5 7 7-7 7" />
    </Icon>
  );
}

export function BackIcon({ className }: Props) {
  return (
    <Icon className={className}>
      <path d="m15 5-7 7 7 7" />
    </Icon>
  );
}

export function CloseIcon({ className }: Props) {
  return (
    <Icon className={className}>
      <path d="M6 6l12 12M18 6 6 18" />
    </Icon>
  );
}

export function DownloadIcon({ className }: Props) {
  return (
    <Icon className={className}>
      <path d="M12 4v11M7 10l5 5 5-5M5 20h14" />
    </Icon>
  );
}

export function MegaphoneIcon({ className }: Props) {
  return (
    <Icon className={className}>
      <path d="M4 10v4h3l7 4V6L7 10z" />
      <path d="M18 9.5a3.5 3.5 0 0 1 0 5M8 14l1.5 5" />
    </Icon>
  );
}

export function PageIcon({ className }: Props) {
  return (
    <Icon className={className}>
      <path d="M6 3h8l4 4v14H6z" />
      <path d="M14 3v4h4M9 12h6M9 16h6" />
    </Icon>
  );
}

export function ChartIcon({ className }: Props) {
  return (
    <Icon className={className}>
      <path d="M4 20h16" />
      <path d="M7 16v-5M12 16V6M17 16v-8" />
    </Icon>
  );
}

export function PrintIcon({ className }: Props) {
  return (
    <Icon className={className}>
      <path d="M7 9V4h10v5" />
      <path d="M7 17H4v-8h16v8h-3" />
      <path d="M7 14h10v6H7z" />
    </Icon>
  );
}

export function PlusIcon({ className }: Props) {
  return (
    <Icon className={className}>
      <path d="M12 5v14M5 12h14" />
    </Icon>
  );
}

export function UploadIcon({ className }: Props) {
  return (
    <Icon className={className}>
      <path d="M12 16V5M7 10l5-5 5 5M5 20h14" />
    </Icon>
  );
}
