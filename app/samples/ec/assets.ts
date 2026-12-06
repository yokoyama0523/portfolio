import { type ImageAsset, imagePicker } from "./lib/images";

export const pickImage = imagePicker(
  import.meta.glob<ImageAsset>("./assets/*.{jpg,jpeg,png,webp}", {
    eager: true,
    import: "default",
    query: "?w=1200&withoutEnlargement&quality=72&progressive&as=metadata",
  }),
);

const pickWide = imagePicker(
  import.meta.glob<ImageAsset>("./assets/{hero,band}.jpg", {
    eager: true,
    import: "default",
    query: "?w=2400&withoutEnlargement&quality=70&progressive&as=metadata",
  }),
);

export const image = (name: string) => pickImage(`${name}.jpg`);

export const wideImage = (name: string) => pickWide(`${name}.jpg`);
