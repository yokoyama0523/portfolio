import type { ReactNode } from "react";
import type { Product } from "../../content/catalog";
import { itemPage as text } from "../../content/item";
import { Measurements } from "../Measurements";
import { UnderlineLink } from "../UnderlineLink";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "../ui/accordion";

function Detail({ value, title, children }: { value: string; title: string; children: ReactNode }) {
  return (
    <AccordionItem value={value} className="border-b border-line last:border-b">
      <AccordionTrigger className="rounded-none py-4 text-12.5 font-normal tracking-8 hover:no-underline">
        {title}
      </AccordionTrigger>
      <AccordionContent className="pb-5 text-12.5 leading-cozy text-body-soft">
        {children}
      </AccordionContent>
    </AccordionItem>
  );
}

export function ItemDetails({ product }: { product: Product }) {
  return (
    <Accordion type="multiple" defaultValue={["description"]} className="mt-8 border-t border-line">
      <Detail value="description" title={text.sections.description}>
        {product.description}
      </Detail>
      <Detail value="material" title={text.sections.material}>
        {text.materialLines(product.material, product.madeIn, product.care).map((line, i) => (
          <span key={line}>
            {i > 0 && <br />}
            {line}
          </span>
        ))}
      </Detail>
      <Detail value="measurements" title={text.sections.measurements}>
        <Measurements product={product} />
      </Detail>
      <Detail value="delivery" title={text.sections.delivery}>
        {text.delivery[0]}
        <br />
        {text.delivery[1]}
        <UnderlineLink to={text.deliveryLink.to}>{text.deliveryLink.label}</UnderlineLink>
      </Detail>
    </Accordion>
  );
}
