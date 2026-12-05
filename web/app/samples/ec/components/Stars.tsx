const MAX = 5;

export function Stars({ value }: { value: number }) {
  return (
    <span className="text-13 tracking-n2 text-star">
      {"★".repeat(value) + "☆".repeat(MAX - value)}
    </span>
  );
}
