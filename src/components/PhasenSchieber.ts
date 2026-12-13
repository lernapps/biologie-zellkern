// The logic and the data of PhasenSchieber.vue: a model cell with four chromosomes (two homologous pairs, one from each
// parent) goes through mitosis and meiosis. A frame is one phase, drawn on a field of 300 by 160 units. The model is
// simplified: it shows what happens to the chromosomes, not the spindle or the membrane in detail.

export type Mode = "mitose" | "meiose";

/** One chromosome: its place, its angle in degrees, whether it has one chromatid ("I") or two ("X"), its pair and parent. */
export interface Chromosome {
  x: number;
  y: number;
  angle: number;
  type: "I" | "X";
  pair: "A" | "B";
  parent: "m" | "p";
  /** 1 for the normal size, smaller inside the small cells. */
  scale?: number;
}

export interface Ellipse {
  x: number;
  y: number;
  rx: number;
  ry: number;
}

export interface Frame {
  cells: Ellipse[];
  /** The nuclei: a circle each, drawn dashed while the nuclear envelope dissolves. */
  nuclei: { x: number; y: number; r: number; dashed?: boolean }[];
  chromosomes: Chromosome[];
}

const cell = (x: number, y: number, rx: number, ry: number): Ellipse => ({ x, y, rx, ry });
const chrom = (
  pair: "A" | "B",
  parent: "m" | "p",
  x: number,
  y: number,
  type: "I" | "X",
  angle = 0,
  scale = 1,
): Chromosome => ({ x, y, angle, type, pair, parent, scale });

/** The start: four chromosomes with one chromatid each, in the nucleus. */
const start = (type: "I" | "X", dashed = false): Frame => ({
  cells: [cell(150, 80, 130, 68)],
  nuclei: [{ x: 150, y: 80, r: 52, dashed }],
  chromosomes: [
    chrom("A", "m", 128, 68, type, 20),
    chrom("A", "p", 140, 98, type, -35),
    chrom("B", "m", 170, 66, type, 70),
    chrom("B", "p", 176, 96, type, -10),
  ],
});

/** The cell with the two groups at its poles, then pinched in two (end of mitosis). */
const twoCells = (type: "I" | "X", scale = 0.8): Frame => ({
  cells: [cell(150, 40, 108, 34), cell(150, 122, 108, 34)],
  nuclei: [
    { x: 150, y: 40, r: 26 },
    { x: 150, y: 122, r: 26 },
  ],
  chromosomes: [
    chrom("A", "m", 122, 40, type, 0, scale),
    chrom("A", "p", 140, 40, type, 0, scale),
    chrom("B", "m", 164, 40, type, 0, scale),
    chrom("B", "p", 180, 40, type, 0, scale),
    chrom("A", "m", 122, 122, type, 0, scale),
    chrom("A", "p", 140, 122, type, 0, scale),
    chrom("B", "m", 164, 122, type, 0, scale),
    chrom("B", "p", 180, 122, type, 0, scale),
  ],
});

const MITOSE: Frame[] = [
  start("I"),
  start("X"),
  {
    ...start("X", true),
    chromosomes: start("X").chromosomes.map((c, i) => ({ ...c, angle: [10, -20, 25, -15][i] ?? 0 })),
  },
  {
    cells: [cell(150, 80, 130, 68)],
    nuclei: [],
    chromosomes: [
      chrom("A", "m", 90, 80, "X", 0),
      chrom("A", "p", 125, 80, "X", 0),
      chrom("B", "m", 175, 80, "X", 0, 0.8),
      chrom("B", "p", 210, 80, "X", 0, 0.8),
    ],
  },
  {
    cells: [cell(150, 80, 130, 72)],
    nuclei: [],
    chromosomes: [
      chrom("A", "m", 90, 44, "I", 0),
      chrom("A", "p", 125, 44, "I", 0),
      chrom("B", "m", 175, 44, "I", 0, 0.8),
      chrom("B", "p", 210, 44, "I", 0, 0.8),
      chrom("A", "m", 90, 116, "I", 0),
      chrom("A", "p", 125, 116, "I", 0),
      chrom("B", "m", 175, 116, "I", 0, 0.8),
      chrom("B", "p", 210, 116, "I", 0, 0.8),
    ],
  },
  twoCells("I", 0.7),
];

const MEIOSE: Frame[] = [
  start("I"),
  start("X"),
  {
    cells: [cell(150, 80, 130, 68)],
    nuclei: [{ x: 150, y: 80, r: 56, dashed: true }],
    chromosomes: [
      chrom("A", "m", 108, 80, "X", 0),
      chrom("A", "p", 130, 80, "X", 0),
      chrom("B", "m", 172, 80, "X", 0, 0.8),
      chrom("B", "p", 194, 80, "X", 0, 0.8),
    ],
  },
  {
    cells: [cell(150, 80, 130, 68)],
    nuclei: [],
    chromosomes: [
      chrom("A", "m", 105, 62, "X", 0),
      chrom("A", "p", 105, 100, "X", 0),
      chrom("B", "m", 195, 100, "X", 0, 0.8),
      chrom("B", "p", 195, 62, "X", 0, 0.8),
    ],
  },
  {
    cells: [cell(150, 80, 130, 72)],
    nuclei: [],
    chromosomes: [
      chrom("A", "m", 105, 40, "X", 0),
      chrom("B", "p", 195, 40, "X", 0, 0.8),
      chrom("A", "p", 105, 120, "X", 0),
      chrom("B", "m", 195, 120, "X", 0, 0.8),
    ],
  },
  {
    cells: [cell(150, 40, 108, 34), cell(150, 122, 108, 34)],
    nuclei: [],
    chromosomes: [
      chrom("A", "m", 120, 40, "X", 90, 0.7),
      chrom("B", "p", 180, 40, "X", 90, 0.6),
      chrom("A", "p", 120, 122, "X", 90, 0.7),
      chrom("B", "m", 180, 122, "X", 90, 0.6),
    ],
  },
  {
    cells: [cell(150, 40, 108, 34), cell(150, 122, 108, 34)],
    nuclei: [],
    chromosomes: [
      chrom("A", "m", 130, 40, "X", 0, 0.6),
      chrom("B", "p", 170, 40, "X", 0, 0.5),
      chrom("A", "p", 130, 122, "X", 0, 0.6),
      chrom("B", "m", 170, 122, "X", 0, 0.5),
    ],
  },
  {
    cells: [cell(150, 40, 108, 34), cell(150, 122, 108, 34)],
    nuclei: [],
    chromosomes: [
      chrom("A", "m", 130, 28, "I", 0, 0.6),
      chrom("A", "m", 130, 54, "I", 0, 0.6),
      chrom("B", "p", 170, 28, "I", 0, 0.5),
      chrom("B", "p", 170, 54, "I", 0, 0.5),
      chrom("A", "p", 130, 110, "I", 0, 0.6),
      chrom("A", "p", 130, 136, "I", 0, 0.6),
      chrom("B", "m", 170, 110, "I", 0, 0.5),
      chrom("B", "m", 170, 136, "I", 0, 0.5),
    ],
  },
  {
    cells: [cell(80, 38, 66, 30), cell(220, 38, 66, 30), cell(80, 122, 66, 30), cell(220, 122, 66, 30)],
    nuclei: [
      { x: 80, y: 38, r: 20 },
      { x: 220, y: 38, r: 20 },
      { x: 80, y: 122, r: 20 },
      { x: 220, y: 122, r: 20 },
    ],
    chromosomes: [
      chrom("A", "m", 70, 38, "I", 0, 0.5),
      chrom("B", "p", 90, 38, "I", 0, 0.5),
      chrom("A", "m", 210, 38, "I", 0, 0.5),
      chrom("B", "p", 230, 38, "I", 0, 0.5),
      chrom("A", "p", 70, 122, "I", 0, 0.5),
      chrom("B", "m", 90, 122, "I", 0, 0.5),
      chrom("A", "p", 210, 122, "I", 0, 0.5),
      chrom("B", "m", 230, 122, "I", 0, 0.5),
    ],
  },
];

/** The frames of a mode, in order. */
export function framesOf(mode: Mode): readonly Frame[] {
  return mode === "mitose" ? MITOSE : MEIOSE;
}

/** The frame shown for a slider value, kept between the first and the last. */
export function clampFrame(mode: Mode, value: number): number {
  const last = framesOf(mode).length;
  if (!Number.isFinite(value)) return 1;
  return Math.min(last, Math.max(1, Math.round(value)));
}

/** Whether a chromosome lies in a cell (inside its ellipse). */
function inside(c: Chromosome, e: Ellipse): boolean {
  return ((c.x - e.x) / e.rx) ** 2 + ((c.y - e.y) / e.ry) ** 2 <= 1;
}

/** What one cell of the frame holds: the number of chromosomes and of chromatids (the first cell, the others are alike). */
export function countPerCell(frame: Frame): { chromosomes: number; chromatids: number; cells: number } {
  const first = frame.cells[0];
  const held = first ? frame.chromosomes.filter((c) => inside(c, first)) : [];
  return {
    chromosomes: held.length,
    chromatids: held.reduce((sum, c) => sum + (c.type === "X" ? 2 : 1), 0),
    cells: frame.cells.length,
  };
}

/** The colour of a chromosome: a dark and a light shade per pair, so that both parents stay visible. */
export function colourOf(c: Pick<Chromosome, "pair" | "parent">): string {
  const table = { A: { m: "#1c478f", p: "#6f9be0" }, B: { m: "#a3154f", p: "#e0709c" } };
  return table[c.pair][c.parent];
}
