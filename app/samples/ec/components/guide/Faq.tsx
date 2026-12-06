import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "../ui/accordion";

type Props = { items: readonly { q: string; a: string }[]; mark: string };

export function Faq({ items, mark }: Props) {
  return (
    <Accordion type="multiple">
      {items.map((item) => (
        <AccordionItem key={item.q} value={item.q} className="border-b border-line last:border-b">
          <AccordionTrigger className="rounded-none py-3 text-13 font-medium hover:no-underline">
            <span>
              <span className="text-mute">{mark}</span>
              {item.q}
            </span>
          </AccordionTrigger>
          <AccordionContent className="pb-3.5 text-13 text-body-soft">{item.a}</AccordionContent>
        </AccordionItem>
      ))}
    </Accordion>
  );
}
