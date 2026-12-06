import { home } from "../../content/home";

export function Notice() {
  return (
    <p className="flex justify-center gap-10 bg-ink px-gut py-2.5 font-en text-9.5 leading-relaxed tracking-20 text-on-photo uppercase">
      {home.notice.map((line) => (
        <span key={line} className="last:max-md:hidden">
          {line}
        </span>
      ))}
    </p>
  );
}
