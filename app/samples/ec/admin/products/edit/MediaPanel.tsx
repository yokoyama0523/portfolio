import { image } from "../../../assets";
import { Img } from "../../../components/Img";
import { productsPage } from "../../../content/office/products";
import { productById } from "../../../store/pricing";
import { StatusBadge } from "../../common/StatusBadge";
import { PageBlock } from "../../page/PageBlock";

const text = productsPage.edit;

export function MediaPanel({ id }: { id: string }) {
  const product = productById[id];
  return (
    <PageBlock title={text.media} description={text.mediaHint}>
      {product && (
        <ul className="grid grid-cols-five gap-2 max-md:grid-cols-three">
          {product.variants
            .flatMap((variant) => variant.images)
            .map((name, index) => (
              <li key={name} className="relative">
                <Img
                  className="aspect-3/4 w-full rounded-md bg-muted object-cover"
                  image={image(name)}
                />
                {index === 0 && (
                  <StatusBadge tone="ink" className="absolute top-1.5 left-1.5">
                    1
                  </StatusBadge>
                )}
              </li>
            ))}
        </ul>
      )}
    </PageBlock>
  );
}
