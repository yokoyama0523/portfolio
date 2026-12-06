import { CheckoutPage } from "../checkout/CheckoutPage";
import { PlanNotFound } from "../checkout/PlanNotFound";
import { checkout } from "../content/checkout";
import { findPlan } from "../content/plans";
import type { ChromeHandle } from "../lib/chrome";
import { pageMeta } from "../lib/meta";
import type { Route } from "./+types/subscribe";

export const meta = ({ params }: Route.MetaArgs) =>
  findPlan(params.plan)
    ? pageMeta(checkout.subscription.meta(params.plan))
    : pageMeta({ title: checkout.subscription.notFound.title, noindex: true });

export const handle: ChromeHandle = { text: "form" };

export default function CoffeeSubscribe({ params }: Route.ComponentProps) {
  const plan = findPlan(params.plan);
  return plan ? <CheckoutPage plan={plan} /> : <PlanNotFound />;
}
