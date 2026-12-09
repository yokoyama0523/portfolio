import { home } from "../../content/home";
import { Logo } from "../Logo";

export function Opening() {
  return (
    <div aria-hidden="true" className="pointer-events-none fixed inset-0 z-50">
      <div className="absolute inset-x-0 top-0 h-1/2 -translate-y-full bg-ink motion-safe:animate-open lag-1050" />
      <div className="absolute inset-x-0 bottom-0 h-1/2 translate-y-full bg-ink motion-safe:animate-open lag-1050" />
      <div className="absolute inset-0 grid place-content-center justify-items-center gap-5 text-white opacity-0 motion-safe:animate-glimpse">
        <Logo />
        <span className="h-px w-gauge origin-left bg-sky motion-safe:animate-draw-x lag-200 animation-duration-800" />
        <span className="font-got text-11 tracking-16 text-sky">{home.opening}</span>
      </div>
    </div>
  );
}
