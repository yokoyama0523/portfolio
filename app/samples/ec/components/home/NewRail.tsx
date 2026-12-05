import { useCallback, useEffect, useRef, useState } from "react";
import { Link } from "react-router";
import type { Product } from "../../content/catalog";
import { home } from "../../content/home";
import { paths } from "../../content/paths";
import { revealChildren } from "../../ui";
import { ProductCard } from "../ProductCard";
import { more, sectionTitle, textLink } from "./ui";

const arrow =
  "absolute top-arrow z-2 grid size-11.5 place-items-center rounded-circle bg-arrow text-ink transition-opacity duration-400 ease-out-lux disabled:pointer-events-none disabled:opacity-0 max-md:hidden";
const chevron = {
  className: "size-3.75",
  viewBox: "0 0 16 16",
  fill: "none",
  stroke: "currentColor",
  strokeWidth: 1.6,
  strokeLinecap: "round",
  strokeLinejoin: "round",
} as const;

const EDGE_PX = 2;

export function NewRail({ products }: { products: Product[] }) {
  const rail = useRef<HTMLDivElement>(null);
  const [edge, setEdge] = useState({ start: true, end: false });

  const measure = useCallback(() => {
    const el = rail.current;
    if (!el) return;
    setEdge({
      start: el.scrollLeft <= EDGE_PX,
      end: el.scrollLeft + el.clientWidth >= el.scrollWidth - EDGE_PX,
    });
  }, []);

  useEffect(() => {
    measure();
    window.addEventListener("resize", measure);
    return () => window.removeEventListener("resize", measure);
  }, [measure]);

  const go = (dir: 1 | -1) => {
    const el = rail.current;
    const card = el?.firstElementChild;
    if (!el || !card) return;
    const smooth = !window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    el.scrollBy({
      left: dir * card.getBoundingClientRect().width,
      behavior: smooth ? "smooth" : "auto",
    });
  };

  return (
    <section className="pt-home" id="new" aria-labelledby="new-title">
      <h2 id="new-title" className={`${sectionTitle} mb-title`}>
        {home.newTitle}
      </h2>
      <div className="relative">
        <button
          type="button"
          className={`${arrow} left-7`}
          aria-label={home.railPrev}
          disabled={edge.start}
          onClick={() => go(-1)}
        >
          <svg aria-hidden="true" {...chevron}>
            <path d="M10 3 5 8l5 5" fill="none" stroke="currentColor" strokeWidth="1.2" />
          </svg>
        </button>
        <div
          className={`grid auto-cols-rail grid-flow-col gap-4 overflow-x-auto overscroll-x-contain scroll-px-4 px-4 scrollbar-none snap-x snap-mandatory stagger-4 *:snap-start ${revealChildren} webkit-scrollbar:hidden max-md:auto-cols-rail-md max-md:gap-2.5`}
          ref={rail}
          onScroll={measure}
        >
          {products.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
        <button
          type="button"
          className={`${arrow} right-7`}
          aria-label={home.railNext}
          disabled={edge.end}
          onClick={() => go(1)}
        >
          <svg aria-hidden="true" {...chevron}>
            <path d="m6 3 5 5-5 5" fill="none" stroke="currentColor" strokeWidth="1.2" />
          </svg>
        </button>
      </div>
      <p className={more}>
        <Link className={`${textLink} text-13`} to={paths.list("new=1")}>
          {home.seeAll}
        </Link>
      </p>
    </section>
  );
}
