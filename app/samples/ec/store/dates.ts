import { checkoutPage } from "../content/checkout";
import { fromYmd, jpDate } from "../lib/dates";
import type { Order } from "./types";

const none = checkoutPage.delivery.none;

export const longDate = (date: Date) =>
  `${date.getFullYear()}年${date.getMonth() + 1}月${date.getDate()}日`;

export const deliveryWhen = ({ date, time }: Order["delivery"]) =>
  checkoutPage.delivery.when(
    date === none ? null : jpDate(fromYmd(date)),
    time === none ? null : time,
  );
