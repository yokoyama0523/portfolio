import { ExternalLinkIcon } from "lucide-react";
import { Link, useNavigate } from "react-router";
import { toast } from "sonner";
import { Button } from "../../components/ui/button";
import { productsPage } from "../../content/office/products";
import { paths } from "../../content/paths";
import { productById } from "../../store/pricing";
import { EmptyState } from "../common/EmptyState";
import { PageHeader } from "../common/PageHeader";
import { SaveBar } from "../common/SaveBar";
import { StatusBadge } from "../common/StatusBadge";
import type { ScreenProps } from "../screens";
import { BasicsPanel } from "./edit/BasicsPanel";
import { MediaPanel } from "./edit/MediaPanel";
import { OrganizePanel } from "./edit/OrganizePanel";
import { PricingPanel } from "./edit/PricingPanel";
import { PublishPanel } from "./edit/PublishPanel";
import { SeoPanel } from "./edit/SeoPanel";
import { useProductEditor } from "./edit/useProductEditor";
import { VariantsPanel } from "./edit/VariantsPanel";
import { productStatusTone } from "./productMeta";

const text = productsPage.edit;
const back = { to: paths.admin("products"), label: text.back };

export function ProductEdit({ id = "" }: ScreenProps) {
  const navigate = useNavigate();
  const editor = useProductEditor(id);
  const { draft } = editor;
  const listed = Boolean(productById[id]);

  if (!editor.found)
    return (
      <EmptyState
        title={text.notFound}
        action={
          <Button variant="outline" asChild>
            <Link to={back.to}>{back.label}</Link>
          </Button>
        }
      />
    );

  const save = () => {
    const key = editor.save();
    if (!key) return;
    toast.success(editor.isNew ? text.created : text.saved);
    if (editor.isNew) navigate(paths.admin("products", "edit", key), { replace: true });
  };

  return (
    <>
      <PageHeader
        title={draft.name || text.newTitle}
        back={back}
        meta={
          <StatusBadge tone={productStatusTone[draft.status]}>
            {productsPage.status[draft.status]}
          </StatusBadge>
        }
        actions={
          listed && (
            <>
              <Button variant="outline" asChild>
                <Link to={paths.admin("products", "stock")}>{productsPage.stockLink}</Link>
              </Button>
              <Button variant="outline" asChild>
                <a href={paths.item(id)} target="_blank" rel="noopener">
                  <ExternalLinkIcon />
                  {text.view}
                </a>
              </Button>
            </>
          )
        }
      />
      <div className="grid grid-cols-page items-start gap-4 max-lg:grid-cols-one">
        <div className="grid gap-4">
          <BasicsPanel editor={editor} />
          <MediaPanel id={id} />
          <PricingPanel editor={editor} />
          <VariantsPanel id={id} />
          <SeoPanel editor={editor} />
        </div>
        <div className="grid gap-4">
          <PublishPanel editor={editor} />
          <OrganizePanel editor={editor} />
        </div>
      </div>
      <SaveBar
        dirty={editor.dirty || editor.isNew}
        label={editor.isNew ? text.create : text.save}
        note={editor.isNew ? text.notCreated : text.unsaved}
        onSave={save}
        onDiscard={editor.discard}
      />
    </>
  );
}
