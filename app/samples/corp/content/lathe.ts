import { image } from "../assets";

export const lathe = {
  label: "旋盤加工のシミュレーション",
  fallback: image("hero.jpg"),
  materialsLabel: "材質を選んで削る",
  materials: [
    { id: "sus304", label: "SUS304" },
    { id: "a5052", label: "A5052" },
    { id: "c3604", label: "C3604" },
    { id: "ti64", label: "Ti-6Al-4V" },
    { id: "peek", label: "PEEK" },
  ],
  replay: "もう一度削る",
  phases: {
    ready: "段取り",
    rough: "荒削り",
    finish: "仕上げ",
    measure: "測定",
    done: "検査完了",
  },
  hud: {
    phase: "工程",
    material: "材質",
    spindle: "主軸",
    feed: "送り",
    x: "X",
    z: "Z",
  },
  units: { spindle: "min⁻¹", feed: "mm/rev" },
  verdict: "全寸法 公差内",
  tolerance: "±0.002",
} as const;

export type LatheText = typeof lathe;
export type LatheMaterialId = (typeof lathe.materials)[number]["id"];
