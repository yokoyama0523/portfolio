import { createCn } from "cn/config";

export const cn = createCn({
  extend: {
    theme: {
      text: [
        "9",
        "9.5",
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
        "16",
        "18",
        "19",
        "22",
        "24",
        "28",
        "ttl",
        "sec",
        "slide",
        "buy",
        "smaller",
      ],
      leading: ["cozy", "body", "prose", "airy"],
      tracking: ["n2", "n1", "2", "3", "4", "6", "8", "10", "12", "14", "16", "20", "22", "30"],
      radius: ["tab", "card", "badge", "pill", "circle"],
      shadow: ["picked", "panel", "drawer", "float"],
      font: ["f", "en", "display"],
    },
  },
});
