import { PlusIcon } from "lucide-react";
import { useState } from "react";
import { Button } from "../../components/ui/button";
import { cmsPage } from "../../content/office/cms";
import type { FeaturePage } from "../../store/office/types";
import { PageHeader } from "../common/PageHeader";
import { Panel } from "../common/Panel";
import { StatusBadge } from "../common/StatusBadge";
import type { ScreenProps } from "../screens";
import { DataTable } from "../table/DataTable";
import { columnsOf } from "../table/features";
import { PageDialog } from "./PageDialog";
import { publishTone } from "./publish";
import { blankPage, useFeaturePages } from "./useFeaturePages";

const text = cmsPage.pages;
const head = text.columns;

type Editing = { page: FeaturePage; isNew: boolean } | null;

const helper = columnsOf<FeaturePage>();
const pageColumns = (edit: (page: FeaturePage) => void) =>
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
          {row.original.description && (
            <span className="text-xs text-muted-foreground">{row.original.description}</span>
          )}
        </span>
      ),
    }),
    helper.accessor("slug", {
      header: head.slug,
      meta: { hideBelow: "md" },
      cell: ({ getValue }) => (
        <span className="font-en whitespace-nowrap text-muted-foreground">
          {text.url(getValue())}
        </span>
      ),
    }),
    helper.accessor("updated", {
      header: head.updated,
      meta: { hideBelow: "md" },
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

export function FeaturePages({ title }: ScreenProps) {
  const pages = useFeaturePages();
  const [editing, setEditing] = useState<Editing>(null);
  return (
    <>
      <PageHeader
        title={title}
        description={text.lead}
        actions={
          <Button onClick={() => setEditing({ page: blankPage(new Date()), isNew: true })}>
            <PlusIcon />
            {text.create}
          </Button>
        }
      />
      <Panel flush>
        <DataTable
          columns={pageColumns((page) => setEditing({ page, isNew: false }))}
          data={pages.list}
          rowId={(page) => page.id}
          empty={text.empty}
        />
      </Panel>
      {editing && (
        <PageDialog
          key={editing.page.id}
          page={editing.page}
          isNew={editing.isNew}
          onSave={pages.save}
          onRemove={pages.remove}
          onClose={() => setEditing(null)}
        />
      )}
    </>
  );
}
