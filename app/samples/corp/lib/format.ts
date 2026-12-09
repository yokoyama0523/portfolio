const yenFormat = new Intl.NumberFormat("ja-JP");

export const yen = (amount: number) => `¥${yenFormat.format(amount)}`;

export const number = (value: number) => yenFormat.format(value);

export const fileSize = (bytes: number) =>
  bytes >= 1024 * 1024 ? `${(bytes / 1024 / 1024).toFixed(1)} MB` : `${Math.ceil(bytes / 1024)} KB`;

export const percent = (value: number) => `${Math.round(value * 100)}%`;

export const dotDate = (iso: string) => iso.replaceAll("-", ".");

export const stepNo = (index: number) => String(index + 1).padStart(2, "0");
