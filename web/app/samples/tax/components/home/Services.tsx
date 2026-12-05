import { home } from "../../content/home";
import { g2, g2Title, row, sec } from "./ui";

const { services } = home;

export function Services() {
  return (
    <section className={`${sec} ${g2}`} id={services.id}>
      <h2 className={g2Title}>{services.title}</h2>
      <div>
        {services.items.map((item) => (
          <div
            key={item.title}
            className={`${row} grid grid-cols-svc items-baseline gap-6 py-6 max-sm:grid-cols-one max-sm:gap-1`}
          >
            <h3 className="text-16 font-bold">{item.title}</h3>
            <p className="text-mute">{item.text}</p>
            <div className="num text-15 font-light tracking-n1 whitespace-nowrap">
              {item.price}
              <small className="ml-1 text-11 text-mute">{item.note}</small>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
