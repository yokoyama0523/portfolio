import { quote } from "../content/quote";
import { pageMeta } from "../lib/meta";
import { QuotePage } from "../quote/QuotePage";

export const meta = () => pageMeta(quote.modes.quote.meta);

export const handle = { root: "tnum text-13.5 leading-body tracking-3" };

export default function CorpQuote() {
  return <QuotePage mode="quote" />;
}
