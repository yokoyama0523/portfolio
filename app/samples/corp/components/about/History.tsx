import { aboutPage } from "../../content/about";

export function History() {
  return (
    <section aria-labelledby="history-title" className="px-gut py-sec">
      <div className="grid gap-12 lg:grid-cols-12">
        <h2
          id="history-title"
          className="font-min text-head leading-head font-medium tracking-2 lg:col-span-4"
        >
          {aboutPage.historyTitle}
        </h2>
        <ol className="border-t border-ink lg:col-span-8">
          {aboutPage.history.map((row) => (
            <li
              key={row.year}
              className="grid grid-cols-year items-baseline gap-x-8 border-b border-rule py-6"
            >
              <span className="font-num text-24 tracking-2">{row.year}</span>
              <span className="text-15 leading-relaxed tracking-4">{row.event}</span>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
