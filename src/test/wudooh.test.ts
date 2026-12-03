import { describe, it, expect } from "vitest";
import { ROLES, computeResult, buildGapPlan } from "../lib/wudooh-data";

describe("computeResult", () => {
  const role = ROLES[0]!;
  it("all correct + rich CV gives 100%", () => {
    const cv = role.skills.flatMap((s) => s.keywords).join(" ");
    expect(computeResult(role, role.questions.map((q) => q.correct), cv).overall).toBe(100);
  });
  it("all wrong + empty CV gives 0%", () => {
    const r = computeResult(role, role.questions.map((q) => (q.correct + 1) % 4), "");
    expect(r.overall).toBe(0);
  });
});

describe("buildGapPlan", () => {
  it("takes the 3 lowest skills, lowest first, first is top priority", () => {
    const r = { overall: 50, level: "", title: "", summary: "", skills: [
      { name: "a", score: 80, right: 2, total: 2, cvHits: 1 },
      { name: "b", score: 10, right: 0, total: 3, cvHits: 0 },
      { name: "c", score: 40, right: 1, total: 2, cvHits: 0 },
      { name: "d", score: 30, right: 1, total: 3, cvHits: 0 },
    ] };
    const p = buildGapPlan(r);
    expect(p.map((x) => x.skill.name)).toEqual(["b", "d", "c"]);
    expect(p.map((x) => x.priority)).toEqual(["top", "next", "next"]);
  });
});
