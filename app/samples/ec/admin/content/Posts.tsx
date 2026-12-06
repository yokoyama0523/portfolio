import { PlusIcon } from "lucide-react";
import { useState } from "react";
import { Button } from "../../components/ui/button";
import { cmsPage } from "../../content/office/cms";
import type { Post } from "../../store/office/types";
import { PageHeader } from "../common/PageHeader";
import { Panel } from "../common/Panel";
import { StatusBadge } from "../common/StatusBadge";
import type { ScreenProps } from "../screens";
import { DataTable } from "../table/DataTable";
import { columnsOf } from "../table/features";
import { PostDialog } from "./PostDialog";
import { publishTone } from "./publish";
import { blankPost, usePosts } from "./usePosts";

const text = cmsPage.posts;
const head = text.columns;

type Editing = { post: Post; isNew: boolean } | null;

const helper = columnsOf<Post>();
const postColumns = (edit: (post: Post) => void) =>
  helper.columns([
    helper.accessor("title", {
      header: head.title,
      cell: ({ row, getValue }) => (
        <span className="grid max-w-lead gap-0.5">
          <Button
            variant="link"
            className="h-auto justify-start p-0 text-left whitespace-normal text-foreground after:absolute after:inset-0"
            onClick={() => edit(row.original)}
          >
            {getValue()}
          </Button>
          {row.original.body && (
            <span className="line-clamp-1 text-xs text-muted-foreground">{row.original.body}</span>
          )}
        </span>
      ),
    }),
    helper.accessor("category", {
      header: head.category,
      cell: ({ getValue }) => <span className="whitespace-nowrap">{getValue()}</span>,
    }),
    helper.accessor("at", {
      header: head.at,
      enableSorting: true,
      sortDescFirst: true,
      cell: ({ getValue }) => (
        <span className="font-en whitespace-nowrap text-muted-foreground tabular-nums">
          {getValue().replace(/-/g, "/")}
        </span>
      ),
    }),
    helper.accessor("status", {
      header: head.status,
      cell: ({ getValue }) => (
        <StatusBadge tone={publishTone[getValue()]}>{cmsPage.status[getValue()]}</StatusBadge>
      ),
    }),
  ]);

export function Posts({ title }: ScreenProps) {
  const posts = usePosts();
  const [editing, setEditing] = useState<Editing>(null);
  return (
    <>
      <PageHeader
        title={title}
        description={text.lead}
        actions={
          <Button onClick={() => setEditing({ post: blankPost(new Date()), isNew: true })}>
            <PlusIcon />
            {text.create}
          </Button>
        }
      />
      <Panel flush>
        <DataTable
          columns={postColumns((post) => setEditing({ post, isNew: false }))}
          data={posts.list}
          rowId={(post) => post.id}
          empty={text.empty}
        />
      </Panel>
      {editing && (
        <PostDialog
          key={editing.post.id}
          post={editing.post}
          isNew={editing.isNew}
          onSave={posts.save}
          onRemove={posts.remove}
          onClose={() => setEditing(null)}
        />
      )}
    </>
  );
}
