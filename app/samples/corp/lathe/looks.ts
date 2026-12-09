import type { LathePartId } from "../content/lathe";

export type Look = {
  color: string;
  metalness: number;
  roughness: number;
  stock: number;
  env: number;
  anisotropy: number;
  chip: string;
  chipShape: "curl" | "needle" | "ribbon";
  spindle: number;
  pace: number;
};

export const looks: Record<LathePartId, Look> = {
  tip: {
    color: "#cfd2d7",
    metalness: 1,
    roughness: 0.12,
    stock: 0.42,
    env: 1.05,
    anisotropy: 0.55,
    chip: "#c49a63",
    chipShape: "curl",
    spindle: 1800,
    pace: 1,
  },
  barrel: {
    color: "#e0b85f",
    metalness: 1,
    roughness: 0.1,
    stock: 0.5,
    env: 1.05,
    anisotropy: 0.5,
    chip: "#dcb663",
    chipShape: "needle",
    spindle: 2500,
    pace: 1.15,
  },
  nozzle: {
    color: "#c2aa7e",
    metalness: 0,
    roughness: 0.32,
    stock: 0.66,
    env: 0.6,
    anisotropy: 0,
    chip: "#dccaa3",
    chipShape: "ribbon",
    spindle: 2000,
    pace: 1,
  },
};
