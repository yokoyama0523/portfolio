import { PlusIcon } from "lucide-react";
import { useState } from "react";
import { Avatar, AvatarFallback } from "../../components/ui/avatar";
import { Button } from "../../components/ui/button";
import { Checkbox } from "../../components/ui/checkbox";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "../../components/ui/table";
import { officeCommon } from "../../content/office/nav";
import { scopeLabels, settingsPage } from "../../content/office/settings";
import type { Staff } from "../../store/office/types";
import { StatusBadge } from "../common/StatusBadge";
import { Page } from "../page/Page";
import { PageActionBar } from "../page/PageActionBar";
import { PageBlock } from "../page/PageBlock";
import { PageTitle } from "../page/PageTitle";
import type { ScreenProps } from "../screens";
import { initialOf } from "../stats";
import { DataTable } from "../table/DataTable";
import { columnsOf } from "../table/features";
import { useNow } from "../useNow";
import { StaffDialog } from "./staff/StaffDialog";
import { blankStaff, hoursSinceSeen, SELF, scopes, useStaff } from "./useStaff";

const text = settingsPage.staff;
const head = text.columns;
type Editing = { member: Staff; isNew: boolean } | null;

const helper = columnsOf<Staff>();
const staffColumns = (now: Date, roleName: (id: string) => string, open: (member: Staff) => void) =>
  helper.columns([
    helper.accessor("name", {
      header: head.name,
      enableSorting: true,
      cell: ({ row }) => {
        const member = row.original;
        return (
          <span className="flex items-center gap-2.5 whitespace-nowrap">
            <Avatar className="size-7">
              <AvatarFallback className="text-xs">{initialOf(member.name)}</AvatarFallback>
            </Avatar>
            <span className="grid justify-items-start">
              <Button
                variant="link"
                className="h-auto p-0 font-medium text-foreground"
                onClick={() => open(member)}
              >
                {member.name}
              </Button>
              <span className="font-en text-xs text-muted-foreground">{member.email}</span>
            </span>
            {member.email === SELF && <StatusBadge tone="info">{text.you}</StatusBadge>}
          </span>
        );
      },
    }),
    helper.accessor((member) => roleName(member.role), {
      id: "role",
      header: head.role,
      enableSorting: true,
      cell: ({ getValue }) => <span className="whitespace-nowrap">{getValue()}</span>,
    }),
    helper.accessor((member) => (member.email === SELF ? 0 : hoursSinceSeen(member, now)), {
      id: "lastSeen",
      header: head.lastSeen,
      enableSorting: true,
      cell: ({ getValue }) => {
        const hours = getValue();
        return (
          <span className="whitespace-nowrap text-muted-foreground">
            {hours === null ? officeCommon.none : text.hoursAgo(hours)}
          </span>
        );
      },
    }),
    helper.accessor("twoFactor", {
      header: head.twoFactor,
      meta: { hideBelow: "xl" },
      cell: ({ getValue }) => (
        <StatusBadge tone={getValue() ? "ok" : "warn"}>
          {getValue() ? text.twoFactorOn : text.twoFactorOff}
        </StatusBadge>
      ),
    }),
    helper.accessor("active", {
      header: head.status,
      cell: ({ getValue }) => (
        <StatusBadge tone={getValue() ? "ok" : "neutral"}>
          {getValue() ? text.active : text.inactive}
        </StatusBadge>
      ),
    }),
  ]);

function RoleMatrix() {
  const { roles, toggleScope } = useStaff();
  return (
    <PageBlock title={text.roles} flush>
      <Table>
        <TableHeader>
          <TableRow className="hover:bg-transparent">
            <TableHead className="pl-6">{head.role}</TableHead>
            {scopes.map((scope) => (
              <TableHead key={scope} className="text-center last:pr-6">
                {scopeLabels[scope]}
              </TableHead>
            ))}
          </TableRow>
        </TableHeader>
        <TableBody>
          {roles.map((role) => (
            <TableRow key={role.id}>
              <TableCell className="pl-6 font-medium">{role.name}</TableCell>
              {scopes.map((scope) => (
                <TableCell key={scope} className="text-center last:pr-6">
                  <Checkbox
                    aria-label={`${role.name} ${scopeLabels[scope]}`}
                    checked={role.scopes.includes(scope)}
                    disabled={role.id === "owner"}
                    onCheckedChange={(on) => toggleScope(role.id, scope, on === true)}
                  />
                </TableCell>
              ))}
            </TableRow>
          ))}
        </TableBody>
      </Table>
    </PageBlock>
  );
}

export function StaffSettings({ title }: ScreenProps) {
  const now = useNow();
  const { staff, roles, roleName, save } = useStaff();
  const [editing, setEditing] = useState<Editing>(null);
  const invite = () => setEditing({ member: blankStaff(roles.at(-1)?.id ?? ""), isNew: true });
  return (
    <Page>
      <PageTitle>{title}</PageTitle>
      <PageActionBar>
        <Button onClick={invite}>
          <PlusIcon />
          {text.invite}
        </Button>
      </PageActionBar>
      {now && (
        <DataTable
          columns={staffColumns(now, roleName, (member) => setEditing({ member, isNew: false }))}
          data={staff}
          rowId={(member) => member.id}
          empty={text.lead}
          paginate={false}
        />
      )}
      <RoleMatrix />
      {editing && (
        <StaffDialog
          key={editing.member.id}
          member={editing.member}
          isNew={editing.isNew}
          roles={roles}
          onSave={save}
          onClose={() => setEditing(null)}
        />
      )}
    </Page>
  );
}
