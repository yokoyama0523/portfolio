import { createCn } from "cn/config";

export const cn = createCn({
  extend: {
    theme: {
      text: [
        "xs",
        "sm",
        "10",
        "10.5",
        "11",
        "11.5",
        "12",
        "12.5",
        "13",
        "13.5",
        "14",
        "15",
        "18",
        "20",
        "22",
        "24",
        "30",
        "unit",
        "hero",
        "hero-md",
        "h1",
        "h2",
        "work",
        "perf",
        "date",
      ],
      leading: ["none", "hero", "hero-md", "snug", "normal", "loose", "prose"],
      tracking: ["normal", "2", "4", "6", "8", "10", "12", "14", "16", "20", "24"],
      radius: ["circle"],
      font: ["min", "got"],
    },
  },
});
