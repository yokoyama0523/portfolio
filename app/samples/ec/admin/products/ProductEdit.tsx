import { ExternalLinkIcon } from "lucide-react";
import { Link, useNavigate } from "react-router";
import { toast } from "sonner";
import { Button } from "../../components/ui/button";
import { DropdownMenuItem } from "../../components/ui/dropdown-menu";
import { productsPage } from "../../content/office/products";
import { paths } from "../../content/paths";
import { productById } from "../../store/pricing";
import { EmptyState } from "../common/EmptyState";
import { StatusBadge } from "../common/StatusBadge";
import { DiscardItem } from "../page/DiscardItem";
import { Page } from "../page/Page";
import { PageActionBar } from "../page/PageActionBar";
import { PageBlock } from "../page/PageBlock";
import { PageLayout } from "../page/PageLayout";
import { PageTitle } from "../page/PageTitle";
import { SaveButton } from "../page/SaveButton";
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

export function ProductEdit({ id = "" }: ScreenProps) {
  const navigate = useNavigate();
  const editor = useProductEditor(id);
  const { draft } = editor;
  const listed = Boolean(productById[id]);

  if (!editor.found)
    return (
      <Page>
        <PageTitle>{text.back}</PageTitle>
        <EmptyState
          title={text.notFound}
          action={
            <Button variant="outline" asChild>
              <Link to={paths.admin("products")}>{text.back}</Link>
            </Button>
          }
        />
      </Page>
    );

  const save = () => {
    const key = editor.save();
    if (!key) return;
    toast.success(editor.isNew ? text.created : text.saved);
    if (editor.isNew) navigate(paths.admin("products", "edit", key), { replace: true });
  };

  return (
    <Page>
      <PageTitle>
        {draft.name || text.newTitle}
        <StatusBadge tone={productStatusTone[draft.status]}>
          {productsPage.status[draft.status]}
        </StatusBadge>
      </PageTitle>
      <PageActionBar
        menu={
          <>
            <DiscardItem dirty={editor.dirty} onDiscard={editor.discard} />
            {listed && (
              <>
                <DropdownMenuItem asChild>
                  <Link to={paths.admin("products", "stock")}>{productsPage.stockLink}</Link>
                </DropdownMenuItem>
                <DropdownMenuItem asChild>
                  <a href={paths.item(id)} target="_blank" rel="noopener">
                    <ExternalLinkIcon />
                    {text.view}
                  </a>
                </DropdownMenuItem>
              </>
            )}
          </>
        }
      >
        <SaveButton
          dirty={editor.dirty || editor.isNew}
          label={editor.isNew ? text.create : text.save}
          onSave={save}
        />
      </PageActionBar>
      <PageLayout>
        <PageBlock column="main" layout="bare">
          <div className="space-y-4">
            <BasicsPanel editor={editor} />
            <MediaPanel id={id} />
            <PricingPanel editor={editor} />
            <VariantsPanel id={id} />
            <SeoPanel editor={editor} />
          </div>
        </PageBlock>
        <PageBlock column="side" layout="bare">
          <div className="space-y-4">
            <PublishPanel editor={editor} />
            <OrganizePanel editor={editor} />
          </div>
        </PageBlock>
      </PageLayout>
    </Page>
  );
}
