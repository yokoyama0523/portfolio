import { useEffect } from "react";
import { Link, useNavigate, useSearchParams } from "react-router";
import { Header } from "../components/Header";
import { PageTitle } from "../components/PageTitle";
import { Wrap } from "../components/Wrap";
import { products } from "../content/catalog";
import { itemPage } from "../content/item";
import { paths } from "../content/paths";
import { pageMeta } from "../lib/meta";
import { productById } from "../store/pricing";

export const meta = () => pageMeta({ ...itemPage.legacy, noindex: true });

export default function EcItemIndex() {
  const [params] = useSearchParams();
  const navigate = useNavigate();
  const id = params.get("id") ?? "";
  const color = params.get("c") ?? undefined;

  useEffect(() => {
    if (productById[id]) navigate(paths.item(id, color), { replace: true });
  }, [id, color, navigate]);

  return (
    <>
      <Header />
      <main className="pb-foot">
        <Wrap>
          <PageTitle>{itemPage.legacy.lead}</PageTitle>
          <ul className="mt-3 grid gap-1.5">
            {products.map((product) => (
              <li key={product.id}>
                <Link to={paths.item(product.id)}>{product.name}</Link>
              </li>
            ))}
          </ul>
        </Wrap>
      </main>
    </>
  );
}
