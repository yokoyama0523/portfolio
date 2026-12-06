import { useState } from "react";
import { Link, useNavigate, useSearchParams } from "react-router";
import { image } from "../../assets";
import { Img } from "../../components/Img";
import { categories } from "../../content/catalog";
import { colorCodes, productsPage } from "../../content/office/products";
import { paths } from "../../content/paths";
import { ymd } from "../../lib/dates";
import { useOffice } from "../../store/office/OfficeContext";
import type { ProductMeta, ProductStatus } from "../../store/office/types";
import { productById, yen } from "../../store/pricing";
import { useShop } from "../../store/ShopContext";
import { useToast } from "../../ui/ToastContext";
import { CommitInput } from "../CommitInput";
import { ExternalIcon } from "../Icons";
import { BackLink, Badge, Field, Panel, SaveBar, useDraft } from "../kit";
import {
  control,
  mute,
  secondary,
  selectControl,
  smallControl,
  tableBase,
  tableWrap,
  td,
  th,
  thRight,
  thumb,
} from "../ui";
import { marginOf, statusTone } from "./ProductList";

const text = productsPage.edit;
const SEO_TITLE = 32;
const SEO_DESCRIPTION = 120;
const TAX = 1.1;
const statuses = Object.keys(productsPage.status) as ProductStatus[];

const blank = (category: string): ProductMeta => ({
  name: "",
  price: 0,
  category,
  description: "",
  material: "",
  madeIn: "",
  care: "",
  status: "draft",
  code: "",
  cost: 0,
  tags: [],
  seoTitle: "",
  seoDescription: "",
  updated: "",
});

function Variants({ id }: { id: string }) {
  const { stock, admin } = useShop();
  const office = useOffice();
  const toast = useToast();
  const product = productById[id];
  const code = office.data?.products[id]?.code ?? "";
  if (!product) return <p className={mute}>{text.variantsNew}</p>;
  return (
    <div className={`${tableWrap} -mx-5 -mb-4`}>
      <table className={tableBase}>
        <thead>
          <tr>
            <th className={th}>{text.variantColumns.color}</th>
            <th className={th}>{text.variantColumns.size}</th>
            <th className={th}>{text.variantColumns.sku}</th>
            <th className={thRight}>{text.variantColumns.stock}</th>
          </tr>
        </thead>
        <tbody>
          {product.variants.flatMap((variant) =>
            product.sizes.map((size) => (
              <tr key={`${variant.color}|${size}`}>
                <td className={`${td} whitespace-nowrap`}>{variant.color}</td>
                <td className={`${td} font-en`}>{size}</td>
                <td className={`${td} font-en whitespace-nowrap text-mute`}>
                  {`${code}-${colorCodes[variant.color] ?? "XX"}-${size}`}
                </td>
                <td className={`${td} text-right`}>
                  <CommitInput
                    key={stock(id, variant.color, size)}
                    className={smallControl}
                    type="number"
                    min={0}
                    aria-label={`${variant.color} ${size}`}
                    defaultValue={stock(id, variant.color, size)}
                    onCommit={(value) => {
                      admin.setStock(id, variant.color, size, Number(value) || 0);
                      toast(productsPage.stockSaved);
                    }}
                  />
                </td>
              </tr>
            )),
          )}
        </tbody>
      </table>
    </div>
  );
}

export function ProductEdit() {
  const [params] = useSearchParams();
  const office = useOffice();
  const toast = useToast();
  const navigate = useNavigate();
  const id = params.get("id") ?? "";
  const saved = id ? office.data?.products[id] : undefined;
  const [fresh] = useState(() => blank(categories[0].id));
  const source = saved ?? fresh;
  const { draft, set, dirty, reset } = useDraft(source);
  const [missing, setMissing] = useState(false);
  const [tagText, setTagText] = useState(source.tags.join(", "));
  const product = productById[id];

  if (id && !saved)
    return (
      <>
        <BackLink to={paths.admin("products")} label={text.back} />
        <p className={`${mute} py-10`}>{text.notFound}</p>
      </>
    );

  const save = () => {
    if (!draft.name.trim()) {
      setMissing(true);
      return;
    }
    const next = { ...draft, name: draft.name.trim(), updated: ymd(new Date()) };
    const key = id || `new-${Date.now().toString(36)}`;
    office.update("products", (list) => ({ ...list, [key]: next }));
    toast(id ? text.saved : text.created);
    if (!id) navigate(paths.admin("products", "edit", `id=${key}`), { replace: true });
  };

  const net = draft.price / TAX;
  const margin = Math.round(net - draft.cost);
  const text2 = (key: "material" | "madeIn" | "care", label: string) => (
    <Field label={label}>
      <input
        className={control}
        value={draft[key]}
        onChange={(event) => set(key, event.target.value)}
      />
    </Field>
  );

  return (
    <>
      <BackLink to={paths.admin("products")} label={text.back} />
      <div className="mb-5 flex flex-wrap items-center justify-between gap-3">
        <div className="flex flex-wrap items-center gap-3">
          <h2 className="font-en text-22 font-light tracking-2">{draft.name || text.newTitle}</h2>
          <Badge tone={statusTone[draft.status]}>{productsPage.status[draft.status]}</Badge>
        </div>
        {product && (
          <a className={secondary} href={paths.item(id)} target="_blank" rel="noopener">
            <ExternalIcon className="size-3.5" />
            {text.view}
          </a>
        )}
      </div>
      <div className="grid grid-cols-page items-start gap-4 max-md:grid-cols-one">
        <div className="grid grid-cols-one gap-4">
          <Panel title={text.basics}>
            <div className="grid grid-cols-one gap-4">
              <Field
                label={text.name}
                error={missing && !draft.name.trim() ? text.needName : undefined}
              >
                <input
                  className={`${control} font-en`}
                  value={draft.name}
                  aria-invalid={missing && !draft.name.trim() ? true : undefined}
                  onChange={(event) => {
                    setMissing(false);
                    set("name", event.target.value);
                  }}
                />
              </Field>
              <Field label={text.description}>
                <textarea
                  className={`${control} h-auto min-h-32 py-2 leading-relaxed`}
                  value={draft.description}
                  onChange={(event) => set("description", event.target.value)}
                />
              </Field>
              <div className="grid grid-cols-two gap-4 max-md:grid-cols-one">
                {text2("material", text.material)}
                {text2("madeIn", text.madeIn)}
              </div>
              {text2("care", text.care)}
            </div>
          </Panel>

          <Panel title={text.media}>
            {product ? (
              <ul className="grid grid-cols-five gap-2 max-md:grid-cols-three">
                {product.variants
                  .flatMap((variant) => variant.images)
                  .map((name, index) => (
                    <li key={name} className="relative">
                      <Img className={`w-full rounded-tab ${thumb}`} image={image(name)} />
                      {index === 0 && (
                        <span className="absolute top-1.5 left-1.5">
                          <Badge tone="ink">1</Badge>
                        </span>
                      )}
                    </li>
                  ))}
              </ul>
            ) : null}
            <p className={`${mute} mt-3`}>{text.mediaHint}</p>
          </Panel>

          <Panel title={text.pricing}>
            <div className="grid grid-cols-three gap-4 max-md:grid-cols-one">
              <Field label={text.price}>
                <input
                  className={`${control} font-en tabular-nums`}
                  type="number"
                  min={0}
                  value={draft.price}
                  onChange={(event) => set("price", Number(event.target.value) || 0)}
                />
              </Field>
              <Field label={text.cost}>
                <input
                  className={`${control} font-en tabular-nums`}
                  type="number"
                  min={0}
                  value={draft.cost}
                  onChange={(event) => set("cost", Number(event.target.value) || 0)}
                />
              </Field>
              <div className="grid content-start gap-1.5">
                <span className="text-12 text-body-soft">{text.margin}</span>
                <span className="flex h-9 items-center font-en text-13 tabular-nums">
                  {draft.price ? text.marginValue(yen(margin), marginOf(draft)) : "—"}
                </span>
              </div>
            </div>
          </Panel>

          <Panel title={text.variants}>
            <Variants id={id} />
          </Panel>

          <Panel title={text.seo}>
            <div className="grid grid-cols-one gap-4">
              <Field label={text.seoTitle} hint={text.chars(draft.seoTitle.length, SEO_TITLE)}>
                <input
                  className={control}
                  value={draft.seoTitle}
                  onChange={(event) => set("seoTitle", event.target.value)}
                />
              </Field>
              <Field
                label={text.seoDescription}
                hint={text.chars(draft.seoDescription.length, SEO_DESCRIPTION)}
              >
                <textarea
                  className={`${control} h-auto min-h-20 py-2 leading-relaxed`}
                  value={draft.seoDescription}
                  onChange={(event) => set("seoDescription", event.target.value)}
                />
              </Field>
              <div className="rounded-tab border border-line px-4 py-3">
                <p className={`${mute} mb-2`}>{text.seoPreview}</p>
                <p className="font-en text-11 text-mute">{`asagi.example › item › ${id || "new"}`}</p>
                <p className="mt-0.5 truncate text-15 text-preparing">
                  {draft.seoTitle || draft.name}
                </p>
                <p className="mt-0.5 line-clamp-2 text-12 leading-relaxed text-body-soft">
                  {draft.seoDescription || draft.description}
                </p>
              </div>
            </div>
          </Panel>
        </div>

        <div className="grid grid-cols-one gap-4">
          <Panel title={text.publish}>
            <div className="grid gap-3">
              {statuses.map((status) => (
                <label key={status} className="flex items-start gap-2.5 text-12.5">
                  <input
                    type="radio"
                    name="status"
                    className="mt-0.75 size-3.5 accent-ink"
                    checked={draft.status === status}
                    onChange={() => set("status", status)}
                  />
                  <span className="grid gap-0.5">
                    {productsPage.status[status]}
                    <span className={`${mute} leading-relaxed`}>
                      {productsPage.statusNote[status]}
                    </span>
                  </span>
                </label>
              ))}
            </div>
          </Panel>
          <Panel>
            <div className="grid grid-cols-one gap-4">
              <Field label={text.category}>
                <select
                  className={selectControl}
                  value={draft.category}
                  onChange={(event) => set("category", event.target.value)}
                >
                  {(office.data?.categories ?? categories).map((item) => (
                    <option key={item.id} value={item.id}>
                      {item.ja}
                    </option>
                  ))}
                </select>
              </Field>
              <Field label={text.code}>
                <input
                  className={`${control} font-en`}
                  value={draft.code}
                  onChange={(event) => set("code", event.target.value)}
                />
              </Field>
              <Field label={text.tags} hint={text.tagsHint}>
                <input
                  className={control}
                  value={tagText}
                  onChange={(event) => {
                    setTagText(event.target.value);
                    set(
                      "tags",
                      event.target.value
                        .split(/[,、]/)
                        .map((tag) => tag.trim())
                        .filter(Boolean),
                    );
                  }}
                />
              </Field>
              {draft.tags.length > 0 && (
                <p className="flex flex-wrap gap-1.5">
                  {draft.tags.map((tag) => (
                    <Badge key={tag}>{tag}</Badge>
                  ))}
                </p>
              )}
            </div>
          </Panel>
          {product && (
            <Link
              className={`${secondary} justify-self-start`}
              to={paths.admin("products", "stock")}
            >
              {productsPage.stockLink}
            </Link>
          )}
        </div>
      </div>
      <SaveBar
        dirty={dirty || !id}
        label={id ? text.save : text.create}
        note={id ? text.unsaved : text.notCreated}
        onSave={save}
        onDiscard={() => {
          reset();
          setTagText(source.tags.join(", "));
        }}
      />
    </>
  );
}
