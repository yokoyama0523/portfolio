import { Fragment, type Ref } from "react";
import { home } from "../../content/home";
import { store } from "../../content/store";
import { lead, short, title } from "./ui";

const { shop } = home;

export function Shop({ sectionRef }: { sectionRef: Ref<HTMLElement> }) {
  return (
    <section ref={sectionRef} id={shop.id} className={short}>
      <div>
        <h3 className={title}>{shop.title}</h3>
        <div className={lead}>{shop.lead}</div>
        <dl className="grid max-w-info grid-cols-info gap-x-4 gap-y-0.5 text-12.5">
          {shop.rows.map((row) => (
            <Fragment key={row.term}>
              <dt className="text-fg-2">{row.term}</dt>
              <dd>{row.value}</dd>
            </Fragment>
          ))}
        </dl>
      </div>
      <footer className="mt-10 flex flex-wrap justify-between gap-x-10 gap-y-3 border-t border-line pt-10 pb-12 text-11 text-fg-2">
        <div className="font-en text-15 font-bold text-fg">{store.name}</div>
        <div>{shop.copy}</div>
      </footer>
    </section>
  );
}
