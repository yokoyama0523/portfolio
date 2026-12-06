import {
  CalendarDaysIcon,
  ListIcon,
  type LucideIcon,
  NewspaperIcon,
  SettingsIcon,
} from "lucide-react";
import type { AdminIcon } from "../../content/adminViews";

export const navIcons: Record<AdminIcon, LucideIcon> = {
  calendar: CalendarDaysIcon,
  list: ListIcon,
  news: NewspaperIcon,
  settings: SettingsIcon,
};
