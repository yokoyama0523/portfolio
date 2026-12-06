import { Link } from "react-router";
import { checkout } from "../content/checkout";
import { store } from "../content/store";
import { CheckoutButton } from "./CheckoutButton";
import { CheckoutHeader } from "./CheckoutHeader";

const text = checkout.subscription;

export function PlanNotFound() {
  return (
    <>
      <CheckoutHeader />
      <main className="mx-auto max-w-main px-gut-sm pt-10 pb-30">
        <h1 className="mb-1.5 font-en text-36 leading-snug font-medium">{text.title}</h1>
        <p className="mb-6.5 text-fg-2">{text.notFound.text}</p>
        <CheckoutButton asChild tone="ghost">
          <Link to={store.paths.plans}>{text.notFound.back}</Link>
        </CheckoutButton>
      </main>
    </>
  );
}
