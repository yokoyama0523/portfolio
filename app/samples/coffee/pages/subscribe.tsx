import { CheckoutPage } from "../checkout/CheckoutPage";
import { PlanNotFound } from "../checkout/PlanNotFound";
import { checkout } from "../content/checkout";
import { findPlan } from "../content/plans";
import { pageMeta } from "../lib/meta";
import type { Route } from "./+types/subscribe";

export const meta = ({ params }: Route.MetaArgs) =>
  findPlan(params.plan)
    ? pageMeta(checkout.subscription.meta(params.plan))
    : pageMeta({ title: checkout.subscription.notFound.title, noindex: true });

export const handle = { root: "font-maru text-13.5 leading-body" };

export default function CoffeeSubscribe({ params }: Route.ComponentProps) {
  const plan = findPlan(params.plan);
  return plan ? <CheckoutPage plan={plan} /> : <PlanNotFound />;
}
