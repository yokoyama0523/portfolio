import { scopeLabels } from "../../content/office/settings";
import { useOffice } from "../../store/office/OfficeContext";
import type { Staff } from "../../store/office/types";

export const SELF = "admin@asagi.example";
export const scopes = Object.keys(scopeLabels);
const HOUR = 3600000;

export const hoursSinceSeen = (member: Staff, now: Date) =>
  member.lastSeen ? Math.floor((now.getTime() - new Date(member.lastSeen).getTime()) / HOUR) : null;

export const blankStaff = (role: string): Staff => ({
  id: `S-${Date.now().toString(36)}`,
  name: "",
  email: "",
  role,
  lastSeen: "",
  twoFactor: false,
  active: true,
});

export function useStaff() {
  const office = useOffice();
  const roles = office.data?.roles ?? [];
  return {
    staff: office.data?.staff ?? [],
    roles,
    roleName: (id: string) => roles.find((role) => role.id === id)?.name ?? id,
    save: (member: Staff) =>
      office.update("staff", (list) =>
        list.some((item) => item.id === member.id)
          ? list.map((item) => (item.id === member.id ? member : item))
          : [...list, member],
      ),
    toggleScope: (roleId: string, scope: string, on: boolean) =>
      office.update("roles", (list) =>
        list.map((role) =>
          role.id === roleId
            ? {
                ...role,
                scopes: scopes.filter((item) => (item === scope ? on : role.scopes.includes(item))),
              }
            : role,
        ),
      ),
  };
}
