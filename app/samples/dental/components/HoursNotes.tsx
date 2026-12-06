import { useHours } from "../store/hours";

export function HoursNotes() {
  const { notes } = useHours();
  return (
    <ul className="mt-3.5 text-13 leading-body text-ink-2">
      {notes.map((note) => (
        <li key={note}>{note}</li>
      ))}
    </ul>
  );
}
