import type { ScreenProps } from "../screens";
import { NewsletterEdit } from "./NewsletterEdit";

export function NewsletterCompose({ title, id }: ScreenProps) {
  return <NewsletterEdit title={title} preset={id} />;
}
