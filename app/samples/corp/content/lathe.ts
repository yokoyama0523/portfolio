import { image } from "../assets";

export const lathe = {
  label: "図面の形に丸棒を削り出し、寸法を測るまでの旋盤加工のシミュレーション",
  fallback: image("hero.jpg"),
  partsLabel: "削る部品を選ぶ",
  parts: [
    {
      id: "tip",
      short: "先端部品",
      name: "内視鏡の先端部品",
      material: "SUS316L",
      drawing: "M-2041",
    },
    {
      id: "barrel",
      short: "レンズ鏡筒",
      name: "光学機器のレンズ鏡筒",
      material: "C3604",
      drawing: "M-2210",
    },
    {
      id: "nozzle",
      short: "ノズル",
      name: "半導体装置のノズル",
      material: "PEEK",
      drawing: "M-2318",
    },
  ],
  drawingPrefix: "DWG.",
  replay: "もう一度削る",
  stepsLabel: "加工の工程",
  steps: [
    { id: "drawing", label: "図面", caption: "青い線が図面です。丸棒をこの形と寸法に削ります。" },
    { id: "rough", label: "荒削り", caption: "余分な材料を、何回かに分けて大きく削り落とします。" },
    { id: "groove", label: "溝入れ", caption: "幅2mmの刃物に替えて、溝を入れます。" },
    { id: "drill", label: "穴あけ", caption: "ドリルに替えて、中心に穴をあけます。" },
    {
      id: "finish",
      label: "仕上げ",
      caption: "仕上げ用の刃物で図面の線までなぞり、表面を鏡のように整えます。",
    },
    { id: "measure", label: "測定", caption: "レーザーで寸法を測り、図面の値と比べます。" },
  ],
  done: "全寸法が、図面の値から ±0.002mm 以内に入りました。",
} as const;

export type LatheText = typeof lathe;
export type LathePartId = (typeof lathe.parts)[number]["id"];
export type LatheStepId = (typeof lathe.steps)[number]["id"];
