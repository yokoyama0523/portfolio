import { seedOrders, seedUsers } from "./seed";
import { read, write } from "./storage";

export const ensureShopSeeded = () => {
  if (read("seeded", 0)) return;
  const now = new Date();
  write("users", seedUsers(now));
  write("orders", seedOrders(now));
  write("seeded", 1);
};
