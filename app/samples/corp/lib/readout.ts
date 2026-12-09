const TURN = 10;

const rollOf = (digit: number) =>
  Array.from({ length: TURN }, (_, i) => (digit + TURN - 1 - i) % TURN).join("\n");

export type ReadoutPart = { key: number; char: string; column: number | null; seq: string };

export const readoutOf = (value: string): ReadoutPart[] => {
  let column = 0;
  return [...value].map((char, key) => {
    if (!/\d/.test(char)) return { key, char, column: null, seq: "" };
    const part = { key, char, column, seq: rollOf(Number(char)) };
    column += 1;
    return part;
  });
};
