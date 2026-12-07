import { type FormEvent, useRef, useState } from "react";
import { toast } from "sonner";
import { type Mode, quote } from "../content/quote";
import { startOfToday } from "../lib/dates";
import { isEmail, isFilled, isPhone } from "../lib/validation";
import { defaultSettings, officeActions, useOffice } from "../store/office";
import { visitSlots } from "../store/requests";

export const STEP = { content: 1, contact: 2, confirm: 3, done: 4 } as const;

const validators = { company: isFilled, name: isFilled, tel: isPhone, email: isEmail };
export type RequiredField = keyof typeof validators;
const requiredFields = Object.keys(validators) as RequiredField[];

export type Drawing = { id: number; name: string; size: number };
export type Part = { id: number; name: string; material: string; quantity: string; finish: string };

const initialContact = {
  company: "",
  dept: "",
  name: "",
  tel: "",
  email: "",
  industry: quote.contact.industry.options[0],
};
export type ContactField = keyof typeof initialContact;

const newPart = (id: number): Part => ({
  id,
  name: "",
  material: quote.parts.materials[0],
  quantity: "",
  finish: quote.parts.finishes[0],
});

const isRequired = (field: ContactField): field is RequiredField =>
  (requiredFields as string[]).includes(field);

export function useQuoteForm(mode: Mode) {
  const [step, setStep] = useState<number>(STEP.content);
  const [drawings, setDrawings] = useState<Drawing[]>([]);
  const nextId = useRef(1);
  const [parts, setParts] = useState<Part[]>([newPart(0)]);
  const [due, setDue] = useState(quote.due.initial);
  const [note, setNote] = useState("");
  const [picked, setSlot] = useState("");
  const [interests, setInterests] = useState<string[]>(quote.visit.initialInterests);
  const [people, setPeople] = useState(quote.visit.initialPeople);
  const [contact, setContact] = useState(initialContact);
  const [invalid, setInvalid] = useState<RequiredField[]>([]);
  const [receipt, setReceipt] = useState("");
  const [askingSkip, setAskingSkip] = useState(false);
  const fieldRefs = useRef<Partial<Record<RequiredField, HTMLInputElement | null>>>({});

  const office = useOffice();
  const settings = office?.settings ?? defaultSettings;
  const slots = office
    ? visitSlots(settings, office.visits, startOfToday(), quote.visit.slotCount)
    : [];
  const open = slots.filter((item) => !item.full);
  const slot = open.some((item) => item.date === picked) ? picked : (open[0]?.date ?? "");

  const go = (next: number) => {
    setStep(next);
    const still = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    window.scrollTo({ top: 0, behavior: still ? "auto" : "smooth" });
  };

  const takeId = () => {
    nextId.current += 1;
    return nextId.current;
  };

  const addDrawings = (list: FileList | null) => {
    if (!list) return;
    const accepted: Drawing[] = [];
    for (const file of Array.from(list)) {
      if (file.size > quote.drawings.maxBytes) {
        toast(quote.drawings.tooLarge(file.name));
        continue;
      }
      accepted.push({ id: takeId(), name: file.name, size: file.size });
    }
    setDrawings((current) => [...current, ...accepted]);
  };

  const removeDrawing = (id: number) =>
    setDrawings((current) => current.filter((drawing) => drawing.id !== id));

  const addPart = () => setParts((current) => [...current, newPart(takeId())]);
  const removePart = (id: number) =>
    setParts((current) =>
      current.length > 1 ? current.filter((part) => part.id !== id) : current,
    );
  const updatePart = (id: number, field: keyof Omit<Part, "id">, value: string) =>
    setParts((current) =>
      current.map((part) => (part.id === id ? { ...part, [field]: value } : part)),
    );

  const toggleInterest = (value: string) =>
    setInterests((current) =>
      current.includes(value) ? current.filter((item) => item !== value) : [...current, value],
    );

  const updateContact = (field: ContactField, value: string) => {
    setContact((current) => ({ ...current, [field]: value }));
    if (!isRequired(field)) return;
    const bad = value !== "" && !validators[field](value);
    setInvalid((current) =>
      bad ? [...new Set([...current, field])] : current.filter((f) => f !== field),
    );
  };

  const leaveContent = () => {
    if (mode === "quote" && drawings.length === 0) {
      setAskingSkip(true);
      return;
    }
    go(STEP.contact);
  };

  const confirmSkip = () => {
    setAskingSkip(false);
    go(STEP.contact);
  };

  const leaveContact = () => {
    const bad = requiredFields.filter((field) => !validators[field](contact[field]));
    setInvalid(bad);
    if (bad.length) {
      fieldRefs.current[bad[0]]?.focus();
      return;
    }
    go(STEP.confirm);
  };

  const submit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const id =
      mode === "quote"
        ? officeActions.addQuote({
            client: contact,
            drawings: drawings.map(({ name, size }) => ({ name, size })),
            parts: parts
              .filter((part) => part.name.trim())
              .map(({ name, material, quantity, finish }) => ({
                name,
                material,
                quantity,
                finish,
              })),
            due,
            note,
          })
        : officeActions.addVisit({
            client: contact,
            date: slot,
            time: settings.visitTime,
            interests,
            people,
            note,
          });
    setReceipt(id);
    go(STEP.done);
  };

  return {
    mode,
    step,
    go,
    drawings,
    addDrawings,
    removeDrawing,
    parts,
    addPart,
    removePart,
    updatePart,
    due,
    setDue,
    note,
    setNote,
    slots,
    slot,
    setSlot,
    visitTime: settings.visitTime,
    interests,
    toggleInterest,
    people,
    setPeople,
    contact,
    updateContact,
    invalid,
    fieldRefs,
    leaveContent,
    askingSkip,
    setAskingSkip,
    confirmSkip,
    leaveContact,
    receipt,
    booked: office?.visits.find((visit) => visit.id === receipt),
    submit,
  };
}

export type QuoteForm = ReturnType<typeof useQuoteForm>;
