import { settingsPage } from "../../content/office/settings";
import { useOffice } from "../../store/office/OfficeContext";
import { useShop } from "../../store/ShopContext";
import { useToast } from "../../ui/ToastContext";
import { Lead, Panel } from "../kit";
import { secondary } from "../ui";

const text = settingsPage.data;

export function DataSettings() {
  const shop = useShop();
  const office = useOffice();
  const toast = useToast();
  const data = office.data;
  const counts = {
    orders: shop.orders.all.length,
    users: Object.keys(shop.users).length,
    returns: data?.returns.length ?? 0,
    inquiries: data?.inquiries.length ?? 0,
    newsletters: data?.newsletters.length ?? 0,
    coupons: data?.coupons.length ?? 0,
  };
  return (
    <div className="max-w-auth">
      <Lead>{text.lead}</Lead>
      <Panel title={text.counts}>
        <dl className="grid grid-cols-three gap-x-6 gap-y-4 max-md:grid-cols-two">
          {(Object.keys(counts) as (keyof typeof counts)[]).map((key) => (
            <div key={key} className="grid gap-1">
              <dt className="text-12 text-mute">{text.labels[key]}</dt>
              <dd className="font-en text-18 font-light tabular-nums">{text.unit(counts[key])}</dd>
            </div>
          ))}
        </dl>
      </Panel>
      <Panel className="mt-4">
        <p className="text-12.5 leading-cozy text-body-soft">{text.resetText}</p>
        <div className="mt-4 flex justify-end">
          <button
            type="button"
            className={`${secondary} text-sale`}
            onClick={() => {
              if (!window.confirm(text.confirm)) return;
              shop.admin.reset();
              office.reload();
              toast(text.done);
            }}
          >
            {text.reset}
          </button>
        </div>
      </Panel>
    </div>
  );
}
