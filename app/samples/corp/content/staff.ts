export const staff = [
  { id: "kato", name: "加藤 亮", role: "営業技術" },
  { id: "mori", name: "森 早紀", role: "営業技術" },
  { id: "nishida", name: "西田 健", role: "製造課長" },
  { id: "ueno", name: "上野 真", role: "品質保証" },
] as const;

export type StaffId = (typeof staff)[number]["id"];

export const signedInStaff = staff[0];
