import { technologyPage } from "../../content/technology";
import { stepNo } from "../../lib/format";

export function Flow() {
  return (
    <section
      id="flow"
      aria-labelledby="flow-title"
      className="scroll-mt-sticky bg-white px-gut py-sec"
    >
      <div className="grid gap-10 lg:grid-cols-12 lg:items-end">
        <h2
          id="flow-title"
          className="font-min text-head leading-head font-medium tracking-2 lg:col-span-6"
        >
          {technologyPage.flowTitle}
        </h2>
        <p className="text-15 leading-body tracking-4 text-ink-2 lg:col-span-5 lg:col-start-8">
          {technologyPage.flowLead}
        </p>
      </div>
      <ol className="mt-16 grid border-t border-ink sm:grid-cols-2 lg:grid-cols-3">
        {technologyPage.flow.map((item, i) => (
          <li key={item.name} className="border-b border-rule py-8 sm:pr-10">
            <span className="font-num text-13 tracking-4 text-blue">{stepNo(i)}</span>
            <h3 className="mt-3 font-min text-22 tracking-6">{item.name}</h3>
            <p className="mt-3 text-14 leading-relaxed tracking-4 text-ink-2">{item.body}</p>
          </li>
        ))}
      </ol>
    </section>
  );
}
