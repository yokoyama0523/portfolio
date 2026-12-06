export function WindowMark({
  className = "size-7.5 flex-none fill-none stroke-ink stroke-icon",
}: {
  className?: string;
}) {
  return (
    <svg className={className} viewBox="0 0 32 32" aria-hidden="true">
      <rect x="4" y="3" width="24" height="26" rx="12" />
      <path d="M16 3v26M4 17h24" />
    </svg>
  );
}
