import { image } from "../assets";

export const lathe = {
  label: "丸棒から精密部品を削り出し、レーザーで測るまでを映した旋盤加工の映像",
  fallback: image("hero.jpg"),
  drawingPrefix: "DWG.",
  parts: [
    { id: "tip", name: "内視鏡の先端部品", material: "SUS316L", drawing: "M-2041" },
    { id: "barrel", name: "光学機器のレンズ鏡筒", material: "C3604", drawing: "M-2210" },
    { id: "nozzle", name: "半導体装置のノズル", material: "PEEK", drawing: "M-2318" },
  ],
} as const;

export type LathePartId = (typeof lathe.parts)[number]["id"];
