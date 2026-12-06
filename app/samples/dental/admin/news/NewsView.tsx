import { PlusIcon } from "lucide-react";
import { useMemo, useState } from "react";
import { Button } from "../../components/ui/button";
import { Card } from "../../components/ui/card";
import { adminPage } from "../../content/admin";
import { type NewsCategory, type NewsPost, newsCategories } from "../../content/posts";
import { startOfToday, ymd } from "../../lib/dates";
import { type NewsState, newsState } from "../../store/news";
import { FilterSelect } from "../common/FilterSelect";
import { PageHeader } from "../common/PageHeader";
import { SegmentFilter } from "../common/SegmentFilter";
import { DataTable } from "../table/DataTable";
import { newsColumns } from "./newsColumns";

const text = adminPage.news;
const stateOptions = [
  { id: "all", label: text.all },
  ...(Object.keys(text.states) as NewsState[]).map((id) => ({ id, label: text.states[id] })),
] as const;
const categoryOptions = [
  { value: "all", label: text.all },
  ...newsCategories.map((c) => ({ value: c, label: c })),
];

type Props = {
  title: string;
  description: string;
  news: NewsPost[];
  onOpen: (id: string) => void;
  onNew: () => void;
};

export function NewsView({ title, description, news, onOpen, onNew }: Props) {
  const [state, setState] = useState<NewsState | "all">("all");
  const [category, setCategory] = useState<NewsCategory | "all">("all");
  const columns = useMemo(() => newsColumns(onOpen), [onOpen]);
  const today = ymd(startOfToday());
  const rows = useMemo(
    () =>
      news
        .map((post) => ({ ...post, state: newsState(post, today) }))
        .filter((post) => state === "all" || post.state === state)
        .filter((post) => category === "all" || post.category === category),
    [news, state, category, today],
  );

  return (
    <>
      <PageHeader
        title={title}
        description={description}
        actions={
          <Button onClick={onNew}>
            <PlusIcon />
            {text.add}
          </Button>
        }
      />
      <div className="flex flex-wrap items-center gap-2">
        <SegmentFilter
          label={text.state}
          value={state}
          options={stateOptions}
          onChange={setState}
        />
        <FilterSelect
          label={text.category}
          value={category}
          options={categoryOptions}
          onChange={(value) => setCategory(value as NewsCategory | "all")}
        />
      </div>
      <Card className="gap-0 overflow-hidden py-0 shadow-none">
        <DataTable
          columns={columns}
          data={rows}
          rowId={(post) => post.id}
          empty={text.empty}
          sorting={[{ id: "date", desc: true }]}
        />
      </Card>
    </>
  );
}
