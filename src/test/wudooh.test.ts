import { describe, it, expect } from "vitest";
import { ROLES, computeResult } from "../lib/wudooh-data";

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
