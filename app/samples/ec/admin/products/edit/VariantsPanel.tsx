import { toast } from "sonner";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "../../../components/ui/table";
import { colorCodes, productsPage } from "../../../content/office/products";
import { useOffice } from "../../../store/office/OfficeContext";
import { productById } from "../../../store/pricing";
import { useShop } from "../../../store/ShopContext";
import { CommitInput } from "../../common/CommitInput";
import { PageBlock } from "../../page/PageBlock";

const text = productsPage.edit;
const head = text.variantColumns;

export function VariantsPanel({ id }: { id: string }) {
  const { stock, admin } = useShop();
  const office = useOffice();
  const product = productById[id];
  const code = office.data?.products[id]?.code ?? "";

  if (!product)
    return (
      <PageBlock title={text.variants}>
        <p className="text-sm text-muted-foreground">{text.variantsNew}</p>
      </PageBlock>
    );

  return (
    <PageBlock title={text.variants} flush>
      <Table>
        <TableHeader className="bg-muted/50">
          <TableRow className="hover:bg-transparent">
            <TableHead className="px-6">{head.color}</TableHead>
            <TableHead className="px-6">{head.size}</TableHead>
            <TableHead className="px-6">{head.sku}</TableHead>
            <TableHead className="px-6 text-right">{head.stock}</TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {product.variants.flatMap((variant) =>
            product.sizes.map((size) => (
              <TableRow key={`${variant.color}|${size}`}>
                <TableCell className="px-6">{variant.color}</TableCell>
                <TableCell className="px-6 font-en">{size}</TableCell>
                <TableCell className="px-6 font-en text-muted-foreground">
                  {`${code}-${colorCodes[variant.color] ?? "XX"}-${size}`}
                </TableCell>
                <TableCell className="px-6 text-right">
                  <CommitInput
                    className="ml-auto h-8 w-20 text-right font-en tabular-nums"
                    type="number"
                    min={0}
                    aria-label={`${variant.color} ${size}`}
                    value={stock(id, variant.color, size)}
                    onCommit={(value) => {
                      admin.setStock(id, variant.color, size, Math.max(0, Number(value) || 0));
                      toast.success(productsPage.stockSaved);
                    }}
                  />
                </TableCell>
              </TableRow>
            )),
          )}
        </TableBody>
      </Table>
    </PageBlock>
  );
}
