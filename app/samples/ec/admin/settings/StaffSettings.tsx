import { useState } from "react";
import { scopeLabels, settingsPage } from "../../content/office/settings";
import { useOffice } from "../../store/office/OfficeContext";
import type { Staff } from "../../store/office/types";
import { alert } from "../../ui";
import { useToast } from "../../ui/ToastContext";
import { PlusIcon } from "../Icons";
import { Badge, Dialog, Field, Lead, Panel, Toggle, useNow } from "../kit";
import { initialOf } from "../stats";
import {
  avatar,
  check,
  control,
  mute,
  primary,
  row,
  rowLink,
  secondary,
  selectControl,
  tableBase,
  tableWrap,
  td,
  th,
} from "../ui";

const text = settingsPage.staff;
const c = text.columns;
const HOUR = 3600000;
const SELF = "admin@asagi.example";
const scopes = Object.keys(scopeLabels);

function StaffForm({ member, onClose }: { member: Staff | null; onClose: () => void }) {
  const office = useOffice();
  const toast = useToast();
  const roles = office.data?.roles ?? [];
  const [draft, setDraft] = useState<Staff>(
    () =>
      member ?? {
        id: `S-${Date.now().toString(36)}`,
        name: "",
        email: "",
        role: roles.at(-1)?.id ?? "",
        lastSeen: "",
        twoFactor: false,
        active: true,
      },
  );
  const [missing, setMissing] = useState(false);
  const form = text.form;
  const title = member ? form.editTitle : form.title;
  const submit = () => {
    if (!draft.name.trim() || !draft.email.trim()) return setMissing(true);
    const next = { ...draft, name: draft.name.trim(), email: draft.email.trim() };
    office.update("staff", (list) =>
      member ? list.map((item) => (item.id === member.id ? next : item)) : [...list, next],
    );
    toast(member ? form.saved : form.invited(next.email));
    onClose();
  };
  return (
    <Dialog open title={title} onClose={onClose}>
      <form
        className="grid gap-4 px-6 py-6"
        onSubmit={(event) => {
          event.preventDefault();
          submit();
        }}
      >
        <h2 className="text-15 font-medium">{title}</h2>
        <Field label={form.name}>
          <input
            className={control}
            value={draft.name}
            onChange={(event) => setDraft({ ...draft, name: event.target.value })}
          />
        </Field>
        <Field label={form.email}>
          <input
            className={`${control} font-en`}
            type="email"
            value={draft.email}
            disabled={member !== null}
            onChange={(event) => setDraft({ ...draft, email: event.target.value })}
          />
        </Field>
        <Field label={form.role}>
          <select
            className={selectControl}
            value={draft.role}
            disabled={draft.email === SELF}
            onChange={(event) => setDraft({ ...draft, role: event.target.value })}
          >
            {roles.map((role) => (
              <option key={role.id} value={role.id}>
                {role.name}
              </option>
            ))}
          </select>
        </Field>
        {member && (
          <Toggle
            checked={draft.active}
            disabled={draft.email === SELF}
            label={form.active}
            onChange={(active) => setDraft({ ...draft, active })}
          />
        )}
        {missing && <p className={alert}>{form.needAll}</p>}
        <div className="flex justify-end gap-2">
          <button type="button" className={secondary} onClick={onClose}>
            {settingsPage.cancel}
          </button>
          <button type="submit" className={primary}>
            {member ? form.save : form.submit}
          </button>
        </div>
      </form>
    </Dialog>
  );
}

export function StaffSettings() {
  const office = useOffice();
  const now = useNow();
  const [editing, setEditing] = useState<{ member: Staff | null } | null>(null);
  const staff = office.data?.staff ?? [];
  const roles = office.data?.roles ?? [];
  const roleName = (id: string) => roles.find((role) => role.id === id)?.name ?? id;
  const toggleScope = (roleId: string, scope: string) =>
    office.update("roles", (list) =>
      list.map((role) =>
        role.id === roleId
          ? {
              ...role,
              scopes: role.scopes.includes(scope)
                ? role.scopes.filter((item) => item !== scope)
                : scopes.filter((item) => item === scope || role.scopes.includes(item)),
            }
          : role,
      ),
    );
  return (
    <>
      <div className="mb-4 flex flex-wrap items-start justify-between gap-3">
        <Lead>{text.lead}</Lead>
        <button type="button" className={primary} onClick={() => setEditing({ member: null })}>
          <PlusIcon className="size-3.5" />
          {text.invite}
        </button>
      </div>
      <Panel flush>
        <div className={tableWrap}>
          <table className={tableBase}>
            <thead>
              <tr>
                <th className={th}>{c.name}</th>
                <th className={th}>{c.role}</th>
                <th className={th}>{c.lastSeen}</th>
                <th className={th}>{c.twoFactor}</th>
                <th className={th}>{c.status}</th>
              </tr>
            </thead>
            <tbody>
              {staff.map((member) => {
                const hours =
                  now && member.lastSeen
                    ? Math.floor((now.getTime() - new Date(member.lastSeen).getTime()) / HOUR)
                    : null;
                return (
                  <tr key={member.id} className={row}>
                    <td className={td}>
                      <span className="flex items-center gap-3">
                        <i className={avatar}>{initialOf(member.name)}</i>
                        <span className="grid">
                          <button
                            type="button"
                            className={`${rowLink} font-f font-normal`}
                            onClick={() => setEditing({ member })}
                          >
                            {member.name}
                          </button>
                          <span className={`${mute} font-en`}>{member.email}</span>
                        </span>
                        {member.email === SELF && <Badge tone="info">{text.you}</Badge>}
                      </span>
                    </td>
                    <td className={`${td} whitespace-nowrap`}>{roleName(member.role)}</td>
                    <td className={`${td} whitespace-nowrap text-mute`}>
                      {member.email === SELF
                        ? text.online
                        : hours === null
                          ? "—"
                          : text.hoursAgo(hours)}
                    </td>
                    <td className={td}>
                      <Badge tone={member.twoFactor ? "ok" : "warn"}>
                        {member.twoFactor ? text.twoFactorOn : text.twoFactorOff}
                      </Badge>
                    </td>
                    <td className={td}>
                      <Badge tone={member.active ? "ok" : "neutral"}>
                        {member.active ? text.active : text.inactive}
                      </Badge>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </Panel>
      <Panel className="mt-4" title={text.roles} flush>
        <div className={tableWrap}>
          <table className={tableBase}>
            <thead>
              <tr>
                <th className={th}>{c.role}</th>
                {scopes.map((scope) => (
                  <th key={scope} className={`${th} text-center`}>
                    {scopeLabels[scope]}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {roles.map((role) => (
                <tr key={role.id}>
                  <td className={`${td} whitespace-nowrap`}>{role.name}</td>
                  {scopes.map((scope) => (
                    <td key={scope} className={`${td} text-center`}>
                      <input
                        type="checkbox"
                        className={check}
                        aria-label={`${role.name} ${scopeLabels[scope]}`}
                        checked={role.scopes.includes(scope)}
                        disabled={role.id === "owner"}
                        onChange={() => toggleScope(role.id, scope)}
                      />
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </Panel>
      {editing && (
        <StaffForm
          key={editing.member?.id ?? "new"}
          member={editing.member}
          onClose={() => setEditing(null)}
        />
      )}
    </>
  );
}
