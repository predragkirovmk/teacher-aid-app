export type CellStatus = "yes" | "no" | null;

// \b ignores Cyrillic, so the word edge is a lookahead on letters. Only a leading Да/Yes or Не/Нема/No/Not counts as a verdict.
const YES = /^(да|yes)(?!\p{L})/iu;
const NO = /^(не|нема|no|not)(?!\p{L})/iu;

/** Whether a table cell opens with a yes or a no ("Да, ...", "Not listed in its plans"); other cells get no icon. */
export function cellStatus(text: string): CellStatus {
  const t = text.trim();
  if (YES.test(t)) return "yes";
  if (NO.test(t)) return "no";
  return null;
}
