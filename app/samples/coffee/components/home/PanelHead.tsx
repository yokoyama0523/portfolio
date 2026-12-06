export function PanelHead({ title, lead }: { title: string; lead: string }) {
  return (
    <>
      <h3 className="mb-2 font-en text-h3 leading-tight font-medium tracking-n2">{title}</h3>
      <div className="mb-5.5 text-15 font-bold">{lead}</div>
    </>
  );
}
