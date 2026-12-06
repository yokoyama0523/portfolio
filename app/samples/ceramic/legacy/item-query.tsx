import { useEffect } from "react";
import { Link, useNavigate, useSearchParams } from "react-router";
import { Notice } from "../components/Notice";
import { itemPage } from "../content/item";
import { isItemId, itemIds, items, store } from "../content/store";
import { pageMeta } from "../lib/meta";

export const meta = () => pageMeta({ ...itemPage.legacy, noindex: true });

export default function CeramicItemIndex() {
  const [params] = useSearchParams();
  const navigate = useNavigate();
  const asked = params.get("id") ?? "";

  useEffect(() => {
    if (isItemId(asked)) navigate(store.paths.item(asked), { replace: true });
  }, [asked, navigate]);

  return (
    <Notice title={itemPage.legacy.lead}>
      <ul className="my-p list-disc pl-10">
        {itemIds.map((id) => (
          <li key={id} className="py-1.5">
            <Link to={store.paths.item(id)}>{items[id].name}</Link>
          </li>
        ))}
      </ul>
    </Notice>
  );
}
