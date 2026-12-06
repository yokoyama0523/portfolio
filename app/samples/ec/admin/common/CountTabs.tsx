import { Link } from "react-router";
import { Badge } from "../../components/ui/badge";
import { Tabs, TabsList, TabsTrigger } from "../../components/ui/tabs";

export type TabItem = { id: string; label: string; count?: number };

type Props = {
  items: TabItem[];
  value: string;
  label: string;
  onChange?: (id: string) => void;
  hrefOf?: (id: string) => string;
};

function Count({ value }: { value: number }) {
  return (
    <Badge variant="secondary" className="h-4.5 min-w-4.5 rounded-full px-1 font-en tabular-nums">
      {value}
    </Badge>
  );
}

export function CountTabs({ items, value, label, onChange, hrefOf }: Props) {
  return (
    <Tabs value={value} onValueChange={onChange} activationMode={hrefOf ? "manual" : "automatic"}>
      <TabsList aria-label={label} className="max-w-full justify-start overflow-x-auto">
        {items.map((item) => (
          <TabsTrigger
            key={item.id}
            value={item.id}
            className="flex-none gap-1.5 px-3"
            asChild={Boolean(hrefOf)}
          >
            {hrefOf ? (
              <Link to={hrefOf(item.id)} replace>
                {item.label}
                {item.count !== undefined && <Count value={item.count} />}
              </Link>
            ) : (
              <>
                {item.label}
                {item.count !== undefined && <Count value={item.count} />}
              </>
            )}
          </TabsTrigger>
        ))}
      </TabsList>
    </Tabs>
  );
}
