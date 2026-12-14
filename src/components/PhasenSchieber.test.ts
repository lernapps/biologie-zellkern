import { expect, test } from "vite-plus/test";
import { clampFrame, colourOf, countPerCell, framesOf } from "./PhasenSchieber.ts";

test("mitosis has six frames and meiosis nine, and the slider value is kept in range", () => {
  expect(framesOf("mitose")).toHaveLength(6);
  expect(framesOf("meiose")).toHaveLength(9);
  expect(clampFrame("mitose", 0)).toBe(1);
  expect(clampFrame("mitose", 99)).toBe(6);
  expect(clampFrame("meiose", Number.NaN)).toBe(1);
});

test("mitosis keeps four chromosomes in each of two cells, meiosis ends with two chromosomes in each of four", () => {
  const mitose = framesOf("mitose");
  expect(countPerCell(mitose[0]!)).toEqual({ chromosomes: 4, chromatids: 4, cells: 1 });
  expect(countPerCell(mitose[1]!)).toEqual({ chromosomes: 4, chromatids: 8, cells: 1 });
  expect(countPerCell(mitose[5]!)).toEqual({ chromosomes: 4, chromatids: 4, cells: 2 });
  const meiose = framesOf("meiose");
  expect(countPerCell(meiose[5]!)).toEqual({ chromosomes: 2, chromatids: 4, cells: 2 });
  expect(countPerCell(meiose[8]!)).toEqual({ chromosomes: 2, chromatids: 2, cells: 4 });
});

test("the two parents of a pair have different shades", () => {
  expect(colourOf({ pair: "A", parent: "m" })).not.toBe(colourOf({ pair: "A", parent: "p" }));
  expect(colourOf({ pair: "A", parent: "m" })).not.toBe(colourOf({ pair: "B", parent: "m" }));
});
