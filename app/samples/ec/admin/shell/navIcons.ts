import {
  ChartColumnIcon,
  FileTextIcon,
  HouseIcon,
  type LucideIcon,
  MegaphoneIcon,
  SettingsIcon,
  ShoppingCartIcon,
  TagIcon,
  UsersIcon,
} from "lucide-react";

export const navIcons: Record<string, LucideIcon> = {
  home: HouseIcon,
  orders: ShoppingCartIcon,
  products: TagIcon,
  customers: UsersIcon,
  marketing: MegaphoneIcon,
  content: FileTextIcon,
  reports: ChartColumnIcon,
  settings: SettingsIcon,
};
