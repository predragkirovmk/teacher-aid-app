import { describe, expect, it } from "vitest";
import { cellStatus } from "@/components/site-v2/article/cell-status";
import { pages } from "@/content/site-v2/pages";

describe("cellStatus", () => {
  it.each([
    ["Да, од PDF, Word или неколку реченици, на македонски", "yes"],
    ["Да: 10 поени за точен одговор и до 5 за брзина", "yes"],
    ["Yes, a PDF every month, with no student names", "yes"],
    ["Yes: a quiz competition with a winner at the end", "yes"],
    ["Не", "no"],
    ["Не е наведено во плановите", "no"],
    ["Не: резултатите се гледаат по предавањето", "no"],
    ["Не е алатка за присуство; врската до формулар работи од секаде", "no"],
    ["Нема: TeacherAid е за часот во училницата", "no"],
    ["No", "no"],
    ["No: you see the results after students submit", "no"],
    ["Not listed in its plans", "no"],
    ["Not an attendance tool; a link to a form works from anywhere", "no"],
    ["Целиот час: прашања, присуство, резултати", null],
    ["Првиот час во вашето училиште", null],
    ["The whole lesson: questions, attendance, results", null],
    ["Датум на објава", null],
    ["Nothing here", null],
  ])("%s", (text, want) => expect(cellStatus(text)).toBe(want));

  it("classifies the real cells: every not-listed cell is a no, every Yes/Да cell a yes", () => {
    const cells = Object.values(pages)
      .flatMap((l) => Object.values(l))
      .flatMap((p) => p.sections.flatMap((s) => s.table?.rows.flatMap((r) => r.cells) ?? []));
    expect(cells.length).toBeGreaterThan(30);
    for (const c of cells) {
      if (/^(Not listed|Не е наведено)/.test(c)) expect(cellStatus(c)).toBe("no");
      if (/^(Yes|Да)[,:]/.test(c)) expect(cellStatus(c)).toBe("yes");
    }
    expect(cells.some((c) => cellStatus(c) === "yes")).toBe(true);
    expect(cells.some((c) => cellStatus(c) === "no")).toBe(true);
  });
});
