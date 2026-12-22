import { expect, test } from "vitest";
import { directory, findEntries } from "./directory";
import { newRound, advance } from "./defender";
import { matchTopic } from "./answers";

test.each(["tr", "en"])("search selects projects, skills and the CV (%s)", (lang) => {
  const index = directory(lang);
  const java = findEntries(index, "JAVA");
  expect(java.some((r) => r.item?.technologies?.includes("Java"))).toBe(true);
  expect(java.some((r) => r.item?.skills?.includes("Java & Spring Boot"))).toBe(true);
  expect(findEntries(index, "C#").some((r) => r.title === "Fusion Dungeon")).toBe(true);
  expect(findEntries(index, "özgecmis")[0].id).toBe("cv");
  expect(findEntries(index, "not-a-skill-567")).toEqual([]);
});
test("simulation links the correct case study and steps", () => {
  expect(matchTopic("TOBi’de ne yaptı?").item.name.en).toMatch(/TOBi Chatbot/);
  for (const q of ["Arıza kaydı demosu", "Ticket demo"])
    expect(matchTopic(q).action).toBe("lookup");
  for (const q of ["Kaydı yeniden aç", "Reopen ticket"])
    expect(matchTopic(q).action).toBe("reopen");
});
test("shield blocks once across a skipped frame and missed shots break the combo", () => {
  const s = newRound();
  s.next = 10;
  s.rocks = [{ r: 147, a: s.angle, speed: 150 }];
  advance(s, 0.1, 0);
  expect(s.score).toBe(100);
  expect(s.rocks).toHaveLength(0);
  s.rocks = [{ r: 73, a: s.angle + Math.PI, speed: 150 }];
  advance(s, 0.1, 0);
  expect(s.hp).toBe(4);
  expect(s.combo).toBe(0);
});
test("a full 30-second round is winnable with an increasing score", () => {
  const s = newRound();
  for (let i = 0; i < 1801; i++) {
    if (s.rocks.length) s.angle = s.rocks[0].a;
    advance(s, 1 / 60, 0, () => 0.52);
  }
  expect(s.time).toBe(30);
  expect(s.hp).toBe(5);
  expect(s.score).toBeGreaterThan(3000);
});
