import { expect, test } from "vite-plus/test";
import { STEPS, clampStep, stepText, windingOf } from "./ChromosomPacken.ts";

test("the step stays between 1 and the last one", () => {
  expect(clampStep(0)).toBe(1);
  expect(clampStep(3.4)).toBe(3);
  expect(clampStep(9)).toBe(STEPS);
  expect(clampStep(Number.NaN)).toBe(1);
});

test("each step has its own text, and a missing one is empty", () => {
  const texts = ["a", "b", "c", "d", "e"];
  expect(stepText(texts, 1)).toBe("a");
  expect(stepText(texts, 5)).toBe("e");
  expect(stepText(["a"], 4)).toBe("");
});

test("the winding grows from 0 to 1", () => {
  expect(windingOf(1)).toBe(0);
  expect(windingOf(5)).toBe(1);
  expect(windingOf(3)).toBe(0.5);
});
