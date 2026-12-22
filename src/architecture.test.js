import { expect, test } from "vitest";
import { systems, contributions, buildSimulation, initialOptions } from "./architectureData";
import { roles, readRole, roleLink, roleSkills, roleJobs, featured } from "./roles";
import { games, projects, categories } from "./portfolio";

const base = "https://example.org/site/?lang=tr#games";
test.each(Object.keys(roles))("role %s preserves content and opens the right project", (key) => {
  const url = roleLink(base, key);
  expect(readRole(url)).toBe(key);
  expect(new URL(url).hash).toBe("");
  expect(new URL(url).searchParams.get("lang")).toBe("tr");
  expect(
    roles[key].order
      .map((i) => projects[i])
      .sort((a, b) => projects.indexOf(a) - projects.indexOf(b)),
  ).toEqual(projects);
  expect(featured(key)).toBe(key === "game" ? games[0] : projects[roles[key].order[0]]);
  const skills = roleSkills(categories, key);
  expect(skills[0]).toBe(categories[roles[key].category ?? 0]);
  expect(skills.length).toBe(categories.length);
  expect(roleJobs(["Vodafone", "Bloom Games"], key)[0]).toBe(
    key === "game" ? "Bloom Games" : "Vodafone",
  );
});
test("invalid roles and general links fall back to the general portfolio", () => {
  for (const invalid of ["constructor", "__proto__", "missing"])
    expect(readRole(roleLink(base, invalid))).toBe("general");
  expect(roleLink(roleLink(base, "game"), "general")).toBe("https://example.org/site/?lang=tr");
});
test.each([...systems.map((s) => s.id), "voice"])(
  "simulation %s has valid nodes and messages in both languages",
  (id) => {
    for (const tr of [true, false]) {
      expect(contributions[id][tr ? "tr" : "en"]).toBeTruthy();
      for (const alternate of [true, false]) {
        const sim = buildSimulation(id, tr, { ...initialOptions(tr), alternate });
        expect(sim.nodes).toHaveLength(5);
        for (const node of sim.nodes) {
          expect(node.title).toBeTruthy();
          expect(node.description).toBeTruthy();
        }
        for (const frame of sim.frames) {
          expect(frame.log).toBeTruthy();
          for (const i of frame.nodes) expect(sim.nodes[i]).toBeDefined();
        }
      }
    }
  },
);
const simulate = (id, options) =>
  buildSimulation(id, false, { ...initialOptions(false), ...options });
test("HA excludes unavailable sites, including total outage", () => {
  for (const online of [
    [true, true, true],
    [true, false, true],
    [false, false, true],
    [false, false, false],
  ]) {
    const sim = simulate("ha", { online });
    expect(sim.load).toEqual(online.map((up) => (up ? 120 / online.filter(Boolean).length : 0)));
    expect(sim.frames.at(-1).nodes).toEqual([2, 3, 4].filter((i) => online[i - 2]));
  }
});
test("Fusion Dungeon attacks only in range", () => {
  expect(simulate("fusion", { distance: 3 }).frames.at(-1).nodes).toEqual([3]);
  expect(simulate("fusion", { distance: 4 }).frames.at(-1).nodes).toEqual([4]);
});
test("chat distinguishes a ticket, a reopen request and an unknown message", () => {
  expect(simulate("tobi", {}).frames[1].log).toBe("ticket.status");
  expect(simulate("tobi", { message: "yeniden aç" }).frames[1].log).toBe("ticket.reopen");
  expect(simulate("tobi", { message: "hello" }).frames[1].log).toBe("fallback");
});
test("alternate scenarios change the flow", () => {
  for (const id of ["tests", "agents", "cloviz", "web", "voice", "ci"]) {
    expect(simulate(id, { alternate: true }).frames).not.toEqual(simulate(id, {}).frames);
  }
  expect(simulate("tests", { alternate: true }).failed).toEqual([2, 4]);
});
