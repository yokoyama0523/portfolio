import { aboutPage } from "../../content/about";

export function Quality() {
  return (
    <section aria-labelledby="quality-title" className="px-gut pb-sec">
      <h2 id="quality-title" className="font-min text-head leading-head font-medium tracking-2">
        {aboutPage.qualityTitle}
      </h2>
      <ul className="mt-14 grid gap-px border-y border-rule bg-rule md:grid-cols-3">
        {aboutPage.quality.map((item) => (
          <li key={item.name} className="bg-paper py-10 md:px-8 md:first:pl-0 md:last:pr-0">
            <h3 className="font-min text-24 tracking-6">{item.name}</h3>
            <p className="mt-4 text-15 leading-body tracking-4 text-ink-2">{item.body}</p>
          </li>
        ))}
      </ul>
    </section>
  );
}
