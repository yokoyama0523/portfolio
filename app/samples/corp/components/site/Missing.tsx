import { nav } from "../../content/nav";
import { TextLink } from "./TextLink";

export function Missing() {
  return (
    <section className="px-gut pt-page pb-sec">
      <h1 className="font-min text-title leading-title font-medium tracking-2">
        {nav.missing.title}
      </h1>
      <p className="mt-8 text-15 leading-body tracking-4 text-ink-2">{nav.missing.body}</p>
      <TextLink to={nav.home.to} className="mt-10">
        {nav.missing.back}
      </TextLink>
    </section>
  );
}
