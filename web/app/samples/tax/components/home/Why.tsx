import { home } from "../../content/home";
import { g2, g2Title, row, sec } from "./ui";

const { why } = home;

export function Why() {
  return (
    <section className={`${sec} ${g2}`} id={why.id}>
      <h2 className={g2Title}>{why.title}</h2>
      <ul>
        {why.items.map((item) => (
          <li key={item.title} className={`${row} py-7.5`}>
            <b className="mb-2 block text-why leading-normal font-bold">{item.title}</b>
            <p className="max-w-lede text-mute">{item.text}</p>
          </li>
        ))}
      </ul>
    </section>
  );
}
