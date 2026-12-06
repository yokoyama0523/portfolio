import { CheckoutPage } from "../checkout/CheckoutPage";
import { checkout } from "../content/checkout";
import { pageMeta } from "../lib/meta";

export const meta = () => pageMeta(checkout.meta);

export const handle = { root: "font-maru text-13.5 leading-body" };

export default function CoffeeCheckout() {
  return <CheckoutPage plan={null} />;
}
