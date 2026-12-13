// The logic of ChromosomPacken.vue: the DNA is wound up in five steps, from the double helix to the chromosome. The
// component shows the step the learner chooses; this module holds what does not depend on the screen.

/** The number of steps: 1 double helix, 2 DNA around protein spools, 3 fibre, 4 loops, 5 chromosome. */
export const STEPS = 5;

/** The step shown for a slider value, kept between 1 and STEPS. */
export function clampStep(value: number): number {
  if (!Number.isFinite(value)) return 1;
  return Math.min(STEPS, Math.max(1, Math.round(value)));
}

/** The text of a step from the list of the app: the step's own entry, or an empty one. */
export function stepText(texts: readonly string[], step: number): string {
  return texts[clampStep(step) - 1] ?? "";
}

/** How wound up the DNA is, from 0 (stretched) to 1 (chromosome), for the shade of the step. */
export function windingOf(step: number): number {
  return (clampStep(step) - 1) / (STEPS - 1);
}
