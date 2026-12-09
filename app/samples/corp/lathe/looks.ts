import type { LatheMaterialId } from "../content/lathe";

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
  feed: number;
  pace: number;
};

export const looks: Record<LatheMaterialId, Look> = {
  sus304: {
    color: "#c9ccd1",
    metalness: 1,
    roughness: 0.2,
    stock: 0.5,
    env: 1,
    anisotropy: 0.55,
    chip: "#c49a63",
    chipShape: "curl",
    spindle: 1800,
    feed: 0.15,
    pace: 1,
  },
  a5052: {
    color: "#e4e7ea",
    metalness: 1,
    roughness: 0.14,
    stock: 0.5,
    env: 1.1,
    anisotropy: 0.45,
    chip: "#e8ebee",
    chipShape: "ribbon",
    spindle: 3200,
    feed: 0.2,
    pace: 1.3,
  },
  c3604: {
    color: "#d8b25f",
    metalness: 1,
    roughness: 0.18,
    stock: 0.55,
    env: 1,
    anisotropy: 0.5,
    chip: "#dcb663",
    chipShape: "needle",
    spindle: 2500,
    feed: 0.18,
    pace: 1.15,
  },
  ti64: {
    color: "#aaa79f",
    metalness: 1,
    roughness: 0.26,
    stock: 0.68,
    env: 0.9,
    anisotropy: 0.6,
    chip: "#8f96b3",
    chipShape: "curl",
    spindle: 900,
    feed: 0.1,
    pace: 0.72,
  },
  peek: {
    color: "#b09a72",
    metalness: 0,
    roughness: 0.48,
    stock: 0.78,
    env: 0.55,
    anisotropy: 0,
    chip: "#d9c69e",
    chipShape: "ribbon",
    spindle: 2000,
    feed: 0.12,
    pace: 0.95,
  },
};
