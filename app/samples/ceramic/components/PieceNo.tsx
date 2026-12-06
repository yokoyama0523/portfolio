import { cn } from "../lib/utils";

const size = { list: "text-26 tracking-none", detail: "text-24" };

export function PieceNo({ no, scale }: { no: string; scale: keyof typeof size }) {
  return (
    <div
      className={cn(
        "relative pb-5.5 font-min leading-none after:absolute after:bottom-0 after:left-1/2 after:h-4 after:w-px after:bg-sumi max-md:p-0 max-md:after:hidden",
        size[scale],
      )}
    >
      {no}
    </div>
  );
}
