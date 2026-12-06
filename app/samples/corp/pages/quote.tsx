import { quote } from "../content/quote";
import type { ChromeHandle } from "../lib/chrome";
import { pageMeta } from "../lib/meta";
import { QuotePage } from "../quote/QuotePage";

export const meta = () => pageMeta(quote.modes.quote.meta);

export const handle: ChromeHandle = { text: "form" };

export default function CorpQuote() {
  return <QuotePage mode="quote" />;
}
