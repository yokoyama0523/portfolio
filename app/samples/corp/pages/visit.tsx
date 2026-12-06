import { quote } from "../content/quote";
import type { ChromeHandle } from "../lib/chrome";
import { pageMeta } from "../lib/meta";
import { QuotePage } from "../quote/QuotePage";

export const meta = () => pageMeta(quote.modes.visit.meta);

export const handle: ChromeHandle = { text: "form" };

export default function CorpVisit() {
  return <QuotePage mode="visit" />;
}
