import { Link } from "react-router";
import { cn } from "../../lib/utils";

type Props = { to: string; children: string; tone?: "ink" | "white"; className?: string };

const tones = {
  ink: "text-ink before:bg-ink after:bg-blue hover:text-blue",
  white: "text-white before:bg-white/40 after:bg-white",
};

export function TextLink({ to, children, tone = "ink", className }: Props) {
  return (
    <Link
      to={to}
      className={cn(
        "relative inline-block pb-2 text-14 tracking-6 transition-colors duration-300 before:absolute before:inset-x-0 before:bottom-0 before:h-px after:absolute after:bottom-0 after:left-0 after:h-px after:w-full after:origin-left after:scale-x-0 after:transition-transform after:duration-500 after:ease-precise hover:after:scale-x-100 focus-visible:after:scale-x-100",
        tones[tone],
        className,
      )}
    >
      {children}
    </Link>
  );
}
