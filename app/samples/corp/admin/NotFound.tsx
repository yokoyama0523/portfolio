import { FileQuestionIcon } from "lucide-react";
import { Link } from "react-router";
import { Button } from "../components/ui/button";
import {
  Empty,
  EmptyContent,
  EmptyDescription,
  EmptyHeader,
  EmptyMedia,
  EmptyTitle,
} from "../components/ui/empty";
import { adminPage } from "../content/admin";

const text = adminPage.notFound;

export function NotFound({ id, back }: { id: string; back: string }) {
  return (
    <Empty className="border py-20">
      <EmptyHeader>
        <EmptyMedia variant="icon">
          <FileQuestionIcon />
        </EmptyMedia>
        <EmptyTitle>{text.title}</EmptyTitle>
        <EmptyDescription>{text.description(id)}</EmptyDescription>
      </EmptyHeader>
      <EmptyContent>
        <Button variant="outline" asChild>
          <Link to={back}>{adminPage.common.back}</Link>
        </Button>
      </EmptyContent>
    </Empty>
  );
}
