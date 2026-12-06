import { createCn } from "cn/config";

export const cn = createCn({
  extend: {
    theme: {
      text: [
        "xs",
        "sm",
        "6",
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
        "24",
        "30",
        "smaller",
        "hero",
        "h1",
        "h2",
        "value",
      ],
      leading: ["snug", "hero", "normal", "body", "loose"],
      tracking: ["normal", "2", "3", "4", "5", "6", "8", "10", "12", "14", "16"],
      radius: ["circle"],
      font: ["min", "got"],
    },
  },
});
