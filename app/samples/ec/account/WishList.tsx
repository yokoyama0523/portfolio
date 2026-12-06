import { EmptyState } from "../components/EmptyState";
import { ProductCard } from "../components/ProductCard";
import { ProductGrid } from "../components/ProductGrid";
import { accountPage } from "../content/account";
import { productById } from "../store/pricing";
import { useShop } from "../store/ShopContext";

export function WishList() {
  const { wish } = useShop();
  const items = wish.ids.map((id) => productById[id]).filter(Boolean);
  if (items.length === 0) return <EmptyState>{accountPage.wish.empty}</EmptyState>;
  return (
    <ProductGrid>
      {items.map((product) => (
        <ProductCard key={product.id} product={product} />
      ))}
    </ProductGrid>
  );
}
