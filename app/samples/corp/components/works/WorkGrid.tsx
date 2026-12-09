import type { Work } from "../../content/works";
import { WorkCard } from "./WorkCard";

export function WorkGrid({ items }: { items: readonly Work[] }) {
  return (
    <ul className="grid gap-x-8 gap-y-20 px-gut pb-sec md:grid-cols-2 xl:grid-cols-3">
      {items.map((work, i) => (
        <li key={work.slug} className={i % 3 === 1 ? "xl:mt-24" : undefined}>
          <WorkCard work={work} priority={i < 2} />
        </li>
      ))}
    </ul>
  );
}
