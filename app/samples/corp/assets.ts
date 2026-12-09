import { type ImageAsset, imagePicker } from "./lib/images";

export const image = imagePicker(
  import.meta.glob<ImageAsset>("./assets/*.{jpg,jpeg,png,webp}", {
    eager: true,
    import: "default",
    query: "?w=1600&withoutEnlargement&quality=72&progressive&as=metadata",
  }),
);

export const wideImage = imagePicker(
  import.meta.glob<ImageAsset>("./assets/wide/*.{jpg,jpeg,png,webp}", {
    eager: true,
    import: "default",
    query: "?w=2752&withoutEnlargement&quality=78&progressive&as=metadata",
  }),
  "./assets/wide/",
);
