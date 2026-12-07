import {
  DraftingCompassIcon,
  FactoryIcon,
  LayoutDashboardIcon,
  type LucideIcon,
  SettingsIcon,
} from "lucide-react";
import type { AdminIcon } from "../../content/admin";

export const navIcons: Record<AdminIcon, LucideIcon> = {
  home: LayoutDashboardIcon,
  quotes: DraftingCompassIcon,
  visits: FactoryIcon,
  settings: SettingsIcon,
};
