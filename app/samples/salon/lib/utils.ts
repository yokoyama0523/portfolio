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
        "16",
        "17",
        "18",
        "22",
        "30",
        "40",
        "suffix",
        "mark",
        "lead",
        "h2",
        "hours",
      ],
      leading: ["mark", "none", "tight", "relaxed", "body", "loose"],
      tracking: ["n5", "n3", "none", "2", "4", "6", "8", "10", "12", "14", "16", "20", "22", "24"],
      radius: ["pill"],
      font: ["en", "jp"],
    },
  },
});
