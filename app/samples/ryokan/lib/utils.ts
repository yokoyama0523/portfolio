import { createCn } from "cn/config";

export const cn = createCn({
  extend: {
    theme: {
      text: [
        "xs",
        "sm",
        "9",
        "10",
        "10.5",
        "11",
        "11.5",
        "12",
        "12.5",
        "13",
        "13.5",
        "15",
        "16",
        "18",
        "19",
        "20",
        "24",
        "30",
        "32",
        "smaller",
        "clock",
        "title",
        "hour",
        "h2",
        "h1",
      ],
      leading: ["none", "normal", "relaxed", "loose", "airy"],
      tracking: ["2", "4", "6", "10", "14", "16", "20", "22", "24", "30"],
      radius: ["circle"],
      font: ["min", "got"],
    },
  },
});
