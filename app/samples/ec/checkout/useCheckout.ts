import { type FormEvent, useEffect, useRef, useState } from "react";
import { useNavigate } from "react-router";
import { useFields } from "../components/form/useFields";
import { useStepper } from "../components/form/useStepper";
import { checkoutPage as text } from "../content/checkout";
import { paths } from "../content/paths";
import { addDays, ymd } from "../lib/dates";
import { isCvc, isEmail, isFilled, isPhone, isZip } from "../lib/validation";
import { type CouponProblem, checkCoupon } from "../store/coupons";
import { useOffice } from "../store/office/OfficeContext";
import { priceOf, productById } from "../store/pricing";
import { useShop } from "../store/ShopContext";
import { earliestArrival } from "../store/shipping";
import type { Address, Coupon, Order, Payment } from "../store/types";

export const STEP = { address: 1, delivery: 2, payment: 3, confirm: 4, done: 5 } as const;

const isCardDigits = (value: string) => /^\d{14,16}$/.test(value.replace(/[\s-]/g, ""));
const isHolder = (value: string) => value.trim().length > 1;
const isMonthYear = (value: string) => /^(0[1-9]|1[0-2])\/\d{2}$/.test(value.trim());

export function useCheckout() {
  const shop = useShop();
  const office = useOffice();
  const navigate = useNavigate();
  const { step, go } = useStepper();
  const user = shop.auth.user;
  const [savedChoice, setSavedChoice] = useState<string>("new");
  const [saveAddress, setSaveAddress] = useState(true);
  const [dateMode, setDateMode] = useState<"none" | "pick">("none");
  const [pickedDate, setPickedDate] = useState("");
  const [time, setTime] = useState(text.delivery.none);
  const [gift, setGift] = useState(false);
  const [pay, setPay] = useState<Payment>("card");
  const [agree, setAgree] = useState(false);
  const [now, setNow] = useState<Date | null>(null);
  const [placed, setPlaced] = useState<Order | null>(null);
  const [couponCode, setCouponCode] = useState("");
  const [couponProblem, setCouponProblem] = useState<{
    problem: CouponProblem;
    coupon: Coupon | null;
  } | null>(null);
  const address = useFields(
    { name: "", kana: "", zip: "", pref: "", addr1: "", addr2: "", tel: "", email: "" },
    {
      name: isFilled,
      kana: isFilled,
      zip: isZip,
      pref: isFilled,
      addr1: isFilled,
      tel: isPhone,
      email: isEmail,
    },
  );
  const card = useFields(
    { cno: "", cname: "", cexp: "", ccvc: "" },
    { cno: isCardDigits, cname: isHolder, cexp: isMonthYear, ccvc: isCvc },
  );

  useEffect(() => setNow(new Date()), []);

  useEffect(() => {
    if (shop.loaded && !placed && shop.cart.lines.length === 0)
      navigate(paths.cart, { replace: true });
  }, [shop.loaded, placed, shop.cart.lines.length, navigate]);

  const prefilledFor = useRef<string | null>(null);
  useEffect(() => {
    if (!user || prefilledFor.current === user.email) return;
    prefilledFor.current = user.email;
    for (const [field, value] of [
      ["email", user.email],
      ["name", user.name],
      ["kana", user.kana],
      ["tel", user.tel],
    ] as const) {
      if (value) address.update(field, value);
    }
    const main = user.addresses.findIndex((item) => item.main);
    if (user.addresses.length) setSavedChoice(String(main >= 0 ? main : 0));
  }, [user, address.update]);

  const savedAddress =
    savedChoice === "new" || !user ? null : (user.addresses[Number(savedChoice)] ?? null);
  const dest = savedAddress ?? { pref: address.values.pref, zip: address.values.zip };
  const email = user ? user.email : address.values.email.trim();
  const couponCheck = (code: string) =>
    checkCoupon(code, {
      coupons: office.data?.coupons ?? [],
      orders: shop.orders.all,
      email,
      member: user !== null,
      lines: shop.cart.lines,
      now: now ?? new Date(),
    });
  const couponState = couponCode ? couponCheck(couponCode) : null;
  const coupon = couponState && couponState.problem === null ? couponState.coupon : null;
  const applyCoupon = (code: string) => {
    const result = couponCheck(code);
    if (result.problem === null) {
      setCouponCode(result.coupon.code);
      setCouponProblem(null);
    } else {
      setCouponCode("");
      setCouponProblem({ problem: result.problem, coupon: result.coupon });
    }
  };
  const removeCoupon = () => {
    setCouponCode("");
    setCouponProblem(null);
  };
  const totals = shop.cart.totals({ pay, gift, dest, coupon });
  const quote = totals.quote;
  const settings = shop.settings;
  const fastest = now && quote ? earliestArrival(settings, now, quote) : null;
  const dates = fastest
    ? Array.from({ length: settings.pickDays }, (_, i) => ymd(addDays(fastest, i)))
    : [];
  const canPick = quote !== null && quote.island === null;
  const date = dates.includes(pickedDate) ? pickedDate : (dates[0] ?? "");
  const times = [text.delivery.none, ...settings.slots];
  const methods = text.payment.methods.filter((method) =>
    settings.methods.includes(method.value as Payment),
  );
  const payable = settings.methods.includes(pay) && (pay === "card" || !totals.overLimit);

  useEffect(() => {
    if (!payable) setPay("card");
  }, [payable]);

  const currentAddress = (): Address => {
    if (savedAddress) return { ...savedAddress };
    const v = address.values;
    return {
      name: v.name.trim(),
      kana: v.kana.trim(),
      zip: v.zip.trim(),
      pref: v.pref,
      addr1: v.addr1.trim(),
      addr2: v.addr2.trim(),
      tel: v.tel.trim(),
    };
  };

  const next = () => {
    if (step === STEP.address && !savedAddress && !address.validate()) return;
    if (step === STEP.payment && !payable) return;
    if (step === STEP.payment && pay === "card" && !card.validate()) return;
    go(step + 1);
  };

  const submit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (!agree || !payable) return;
    const chosen = currentAddress();
    const { kana: _kana, main: _main, ...addr } = chosen;
    const order = shop.orders.place({
      email,
      name: chosen.name,
      items: shop.cart.lines.map((line) => ({ ...line, price: priceOf(productById[line.id]) })),
      sub: totals.sub,
      discount: totals.discount,
      coupon: coupon?.code ?? "",
      ship: totals.ship,
      cod: totals.cod,
      gift: totals.gift,
      giftWrap: gift,
      total: totals.total,
      pay,
      addr,
      delivery: {
        date: canPick && dateMode === "pick" ? date : text.delivery.none,
        time: canPick ? time : text.delivery.none,
      },
      tracking: "",
    });
    if (user && !savedAddress && saveAddress) {
      const addresses = [...user.addresses, { ...chosen, main: user.addresses.length === 0 }];
      shop.auth.save(user.email, { addresses, kana: chosen.kana, tel: chosen.tel });
    }
    setPlaced(order);
    shop.cart.clear();
    go(STEP.done);
  };

  return {
    step,
    go,
    next,
    user,
    savedChoice,
    setSavedChoice,
    savedAddress,
    saveAddress,
    setSaveAddress,
    address,
    dateMode,
    setDateMode,
    pickedDate: date,
    setPickedDate,
    dates,
    canPick,
    times,
    time,
    setTime,
    gift,
    setGift,
    pay,
    setPay,
    card,
    agree,
    setAgree,
    fastest,
    quote,
    payable,
    settings,
    methods,
    totals,
    coupon,
    couponProblem: couponState?.problem ? couponState : couponProblem,
    applyCoupon,
    removeCoupon,
    email,
    currentAddress,
    placed,
    submit,
  };
}

export type Checkout = ReturnType<typeof useCheckout>;
