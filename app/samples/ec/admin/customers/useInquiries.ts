import { customersPage, inquiryTopics } from "../../content/office/customers";
import { useOffice } from "../../store/office/OfficeContext";
import type { Inquiry } from "../../store/office/types";

const text = customersPage.inquiries;

export const lastActivity = (item: Inquiry) => item.messages.at(-1)?.at ?? item.at;

export const topicOf = (id: string) => inquiryTopics.find((item) => item.id === id)?.label ?? id;

export function useInquiries() {
  const office = useOffice();
  const all = [...(office.data?.inquiries ?? [])].sort((a, b) =>
    lastActivity(b).localeCompare(lastActivity(a)),
  );
  const staff = office.data?.staff.filter((member) => member.active) ?? [];

  const save = (id: string, changes: Partial<Inquiry>) =>
    office.update("inquiries", (list) =>
      list.map((item) => (item.id === id ? { ...item, ...changes } : item)),
    );

  const reply = (inquiry: Inquiry, body: string) => {
    const by = inquiry.assignee || text.staffName;
    save(inquiry.id, {
      status: "pending",
      assignee: by,
      messages: [
        ...inquiry.messages,
        { from: "staff", at: new Date().toISOString(), body: body.trim(), by },
      ],
    });
  };

  return { all, staff, save, reply };
}
