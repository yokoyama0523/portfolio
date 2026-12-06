import { Link } from "react-router";
import { Breadcrumb } from "../components/Breadcrumb";
import { CartLine } from "../components/cart/CartLine";
import { CartSummary } from "../components/cart/CartSummary";
import { EmptyState } from "../components/EmptyState";
import { Header } from "../components/Header";
import { PageTitle } from "../components/PageTitle";
import { ProductCard } from "../components/ProductCard";
import { ProductGrid } from "../components/ProductGrid";
import { Section } from "../components/Section";
import { ShopButton } from "../components/ShopButton";
import { Wrap } from "../components/Wrap";
import { cartPage as text } from "../content/cart";
import { newArrivals, paths } from "../content/paths";
import { pageMeta } from "../lib/meta";
import { productById } from "../store/pricing";
import { useShop } from "../store/ShopContext";

export const meta = () => pageMeta(text.meta);

export default function EcCart() {
  const { cart, stock, recent, auth } = useShop();
  const addresses = auth.user?.addresses ?? [];
  const home = addresses.find((address) => address.main) ?? addresses[0] ?? null;

  return (
    <>
      <Header />
      <main className="pb-foot">
        <Wrap>
          <Breadcrumb items={[{ label: text.title }]} />
          <PageTitle>{text.title}</PageTitle>
          <div className="mt-3 grid grid-cols-cart items-start gap-lay max-md:grid-cols-one">
            <div>
              {cart.lines.map((line, i) => (
                <CartLine
                  key={`${line.id}|${line.color}|${line.size}`}
                  line={line}
                  left={stock(line.id, line.color, line.size)}
                  onQuantity={(quantity) => cart.update(i, quantity)}
                  onRemove={() => cart.remove(i)}
                />
              ))}
              {cart.lines.length === 0 && (
                <EmptyState
                  action={
                    <ShopButton tone="g" size="sm" asChild>
                      <Link to={paths.list(newArrivals)}>{text.emptyLink}</Link>
                    </ShopButton>
                  }
                >
                  {text.empty[0]}
                </EmptyState>
              )}
            </div>
            {cart.lines.length > 0 && <CartSummary home={home} />}
          </div>
          {recent.length > 0 && (
            <Section title={text.recentTitle}>
              <ProductGrid>
                {recent.slice(0, text.recentCount).map((id) => (
                  <ProductCard key={id} product={productById[id]} />
                ))}
              </ProductGrid>
            </Section>
          )}
        </Wrap>
      </main>
    </>
  );
}
