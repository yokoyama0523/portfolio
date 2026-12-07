import { InboxIcon, SearchXIcon } from "lucide-react";
import { Button } from "../../components/ui/button";
import {
  Empty,
  EmptyContent,
  EmptyDescription,
  EmptyHeader,
  EmptyMedia,
  EmptyTitle,
} from "../../components/ui/empty";
import { adminPage } from "../../content/admin";

type Props = {
  title: string;
  description: string;
  filtered: boolean;
  onClear?: () => void;
};

export function ListEmpty({ title, description, filtered, onClear }: Props) {
  const Icon = filtered ? SearchXIcon : InboxIcon;
  return (
    <Empty className="py-14">
      <EmptyHeader>
        <EmptyMedia variant="icon">
          <Icon />
        </EmptyMedia>
        <EmptyTitle>{title}</EmptyTitle>
        <EmptyDescription>{description}</EmptyDescription>
      </EmptyHeader>
      {filtered && onClear && (
        <EmptyContent>
          <Button variant="outline" size="sm" onClick={onClear}>
            {adminPage.table.filterClearAll}
          </Button>
        </EmptyContent>
      )}
    </Empty>
  );
}
