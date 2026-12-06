import { Children, isValidElement, type ReactNode } from "react";
import { home } from "../../content/home";
import { cn } from "../../lib/utils";
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from "../ui/carousel";
import { SectionHead } from "./SectionHead";

const arrow =
  "top-arrow z-2 size-11 translate-y-0 rounded-none border-0 bg-w text-ink shadow-none transition-opacity duration-400 ease-out-lux hover:bg-w hover:text-ink disabled:pointer-events-none disabled:opacity-0 max-md:hidden";

type Props = {
  id: string;
  kicker?: string;
  title: string;
  hint?: string;
  children: ReactNode;
  footer?: ReactNode;
};

export function Rail({ id, kicker, title, hint, children, footer }: Props) {
  return (
    <section className="pt-home" id={id} aria-labelledby={`${id}-title`}>
      <SectionHead id={`${id}-title`} kicker={kicker} title={title} hint={hint} />
      <Carousel opts={{ align: "start", containScroll: "trimSnaps" }} className="px-2">
        <CarouselContent className="reveal-children -ml-2 stagger-4">
          {Children.toArray(children).map((child) => (
            <CarouselItem
              key={isValidElement(child) ? child.key : null}
              className="basis-1/4 pl-2 max-md:basis-rail"
            >
              {child}
            </CarouselItem>
          ))}
        </CarouselContent>
        <CarouselPrevious className={cn(arrow, "left-0")} aria-label={home.railPrev} />
        <CarouselNext className={cn(arrow, "right-0")} aria-label={home.railNext} />
      </Carousel>
      {footer}
    </section>
  );
}
