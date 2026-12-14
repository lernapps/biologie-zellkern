import { expect, test } from "vite-plus/test";
import { check, describe, generate, mistakes, opposite, reason, solution, unanswered, wrong } from "./DnaBausatz.ts";

const props = {
  task: "Baue den Gegenstrang zu {strand}.",
  mistakes: ["Abgeschrieben.", "A passt nicht zu G.", "A passt nicht zu C.", "Umgedreht."],
};

test("the opposite strand is right, each typical mistake is wrong and has its own answer", () => {
  for (let seed = 1; seed <= 50; seed++) {
    const task = generate(seed, props);
    expect(task.strand).toHaveLength(6);
    expect(check(task, solution(task))).toBe(true);
    expect(check(task, wrong(task))).toBe(false);
    const answers = mistakes(task);
    for (const answer of answers) expect(check(task, answer as string)).toBe(false);
    expect(new Set([...answers, solution(task)]).size).toBe(5);
  }
});

test("A pairs with T and G with C, in both directions", () => {
  expect(opposite("ATGC")).toBe("TACG");
  expect(opposite(opposite("GGATC"))).toBe("GGATC");
});

test("describe fills in the task; each typical mistake gets its message", () => {
  const task = { strand: "ATGCCG" };
  expect(describe(task, props, "de")).toEqual({ task: "Baue den Gegenstrang zu ATGCCG.", solution: "ATGCCG → TACGGC" });
  expect(reason(task, "ATGCCG", props)).toBe("Abgeschrieben.");
  expect(reason(task, "CGGCAT", props)).toBe("Umgedreht.");
  expect(reason(task, "TTTTTT", props)).toBeUndefined();
  expect(unanswered(props, "de")).toContain("Base");
});
