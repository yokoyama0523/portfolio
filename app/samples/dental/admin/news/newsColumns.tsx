import { ExternalLinkIcon } from "lucide-react";
import { NewsTag } from "../../components/NewsTag";
import { Button } from "../../components/ui/button";
import { adminPage } from "../../content/admin";
import type { NewsPost } from "../../content/posts";
import { dotDate, type NewsState, newsPath } from "../../store/news";
import { StatusBadge } from "../common/StatusBadge";
import { newsTone } from "../common/statusTone";
import { columnsOf } from "../table/features";

const text = adminPage.news;
const head = text.columns;

export type NewsRow = NewsPost & { state: NewsState };

const helper = columnsOf<NewsRow>();

export const newsColumns = (onOpen: (id: string) => void) =>
  helper.columns([
    helper.accessor("date", {
      header: head.date,
      enableSorting: true,
      sortDescFirst: true,
      cell: ({ getValue }) => (
        <span className="whitespace-nowrap text-muted-foreground tabular-nums">
          {dotDate(getValue())}
        </span>
      ),
    }),
    helper.accessor("category", {
      header: head.category,
      cell: ({ getValue }) => <NewsTag category={getValue()} />,
    }),
    helper.accessor("title", {
      header: head.title,
      cell: ({ row }) => (
        <Button
          variant="link"
          className="h-auto p-0 text-left font-normal whitespace-normal"
          onClick={() => onOpen(row.original.id)}
        >
          {row.original.title}
        </Button>
      ),
    }),
    helper.accessor("state", {
      header: head.state,
      cell: ({ getValue }) => (
        <StatusBadge tone={newsTone[getValue()]}>{text.states[getValue()]}</StatusBadge>
      ),
    }),
    helper.display({
      id: "page",
      header: head.page,
      cell: ({ row }) =>
        row.original.state === "live" ? (
          <Button variant="ghost" size="sm" asChild>
            <a href={newsPath(row.original.id)} target="_blank" rel="noopener">
              {text.view}
              <ExternalLinkIcon />
            </a>
          </Button>
        ) : null,
    }),
  ]);
