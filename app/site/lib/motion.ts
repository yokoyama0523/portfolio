const DELAY_STEP_MS = 10;
const DELAY_MAX_MS = 1500;

const HARD_SPACE = String.fromCharCode(0xa0);

export const delayStep = (ms: number) =>
  Math.min(Math.round(ms / DELAY_STEP_MS) * DELAY_STEP_MS, DELAY_MAX_MS);

export const letters = (text: string, hardSpace = false) =>
  [...text].map((ch, i) => ({ ch: hardSpace && ch === " " ? HARD_SPACE : ch, id: `${i}-${ch}` }));
