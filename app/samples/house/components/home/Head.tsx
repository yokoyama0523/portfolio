import { cx } from "~/samples/shared/cx";

export function Head({ title, text, dark }: { title: string; text?: string; dark?: boolean }) {
  return (
    <div className="mb-head flex items-baseline gap-10 max-md:flex-col max-md:gap-2">
      <h2 className="font-min text-h2 leading-normal font-bold tracking-10">{title}</h2>
      {text && (
        <p className={cx("max-w-lede", dark ? "text-12.5 text-paper-mute" : "text-mute")}>{text}</p>
      )}
    </div>
  );
}
