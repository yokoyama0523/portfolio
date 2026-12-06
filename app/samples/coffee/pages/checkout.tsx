import { CheckoutPage } from "../checkout/CheckoutPage";
import { checkout } from "../content/checkout";
import type { ChromeHandle } from "../lib/chrome";
import { pageMeta } from "../lib/meta";

export const meta = () => pageMeta(checkout.meta);

export const handle: ChromeHandle = { text: "form" };

export default function CoffeeCheckout() {
  return <CheckoutPage plan={null} />;
}
