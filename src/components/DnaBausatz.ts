// The logic of DnaBausatz.vue: the learner builds the opposite strand of a short piece of DNA. A task is the strand
// given (six bases, A, T, G, C); an answer is the opposite strand, as many letters as the strand has, the base set at
// each place. The build tests these pure functions over fixed seeds (the exercise contract).

/** The props the logic needs: the task text with {strand}, and the app's message for each typical mistake. */
export interface Props {
  task: string;
  mistakes?: readonly string[];
}

export interface Task {
  /** The strand given, for example "ATGCCG". */
  strand: string;
}

/** The opposite strand the learner built, one letter per place, for example "TACGGC". */
export type Answer = string;

/** The four bases and the colour and shape they have in the model: the same in the 3D model and the drawing. */
export const BASES = ["A", "T", "G", "C"] as const;
export const PARTNER: Record<string, string> = { A: "T", T: "A", G: "C", C: "G" };
const LENGTH = 6;

/** A small seeded random generator (mulberry32). */
function random(seed: number): () => number {
  let state = seed >>> 0;
  return () => {
    state = (state + 0x6d2b79f5) >>> 0;
    let t = state;
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

const map = (strand: string, table: Record<string, string>) =>
  strand
    .split("")
    .map((base) => table[base] ?? base)
    .join("");
const reverse = (text: string) => text.split("").reverse().join("");

/** The partner strand: every base replaced by its partner. */
export const opposite = (strand: string) => map(strand, PARTNER);

/**
 * The task of `seed`: a strand with all four bases, for which the right answer and the four typical mistakes are five
 * different answers.
 */
export function generate(seed: number, _props?: Props): Task {
  const next = random(seed);
  for (;;) {
    let strand = "";
    for (let i = 0; i < LENGTH; i++) strand += BASES[Math.floor(next() * BASES.length)];
    const task = { strand };
    if (new Set(strand).size === 4 && new Set([solution(task), ...mistakes(task)]).size === 5) return task;
  }
}

/** Whether `answer` is the opposite strand. */
export function check(task: Task, answer: Answer): boolean {
  return answer === opposite(task.strand);
}

/** The right answer. */
export function solution(task: Task): Answer {
  return opposite(task.strand);
}

/** A wrong answer: the strand copied. */
export function wrong(task: Task): Answer {
  return task.strand;
}

/** The answer of each typical mistake of about.mistakes: copied, A with G and T with C, A with C and G with T, read backwards. */
export function mistakes(task: Task): (Answer | undefined)[] {
  return [
    task.strand,
    map(task.strand, { A: "G", G: "A", T: "C", C: "T" }),
    map(task.strand, { A: "C", C: "A", G: "T", T: "G" }),
    reverse(opposite(task.strand)),
  ];
}

/** A text of the props with {strand} filled in. */
export const fill = (text: string, task: Task) => text.replace(/\{strand\}/g, task.strand);

/** The app's message for a wrong answer: that of its typical mistake, or none. */
export function reason(task: Task, answer: Answer, props: Props, _lang?: string): string | undefined {
  const index = mistakes(task).findIndex((mistaken) => mistaken === answer);
  const message = index < 0 ? undefined : props.mistakes?.[index];
  return message === undefined ? undefined : fill(message, task);
}

/** The message when the learner checks before every place has a base. */
export function unanswered(_props?: Props, _lang?: string): string {
  return "Setze zuerst an jedem Platz eine Base ein.";
}

/** The task as a learner sees it, and its solution. */
export function describe(task: Task, props: Props, _lang: string): { task: string; solution: string } {
  return { task: fill(props.task, task), solution: `${task.strand} → ${opposite(task.strand)}` };
}

/** The task once, with {strand}. */
export function template(props: Props, _lang: string): string {
  return props.task;
}

/** What sets a task: the strand given. */
export function params(task: Task, _props: Props, _lang: string): Record<string, string> {
  return { strand: task.strand };
}

/** An answer as text. */
export function show(answer: Answer, _task?: Task, _props?: Props, _lang?: string): string {
  return answer;
}

/** What the exercise is, for a tutor. */
export const about = {
  task: "Ein Strang aus sechs Basen ist gegeben. Das Kind setzt an jedem der sechs Plätze die passende Base des Gegenstrangs ein (vier Knöpfe: A, T, G, C) und drückt „Prüfen“. Mit dem Knopf „Zusammenstecken“ kann es vorher sehen, ob die Teile ineinander passen.",
  answer: "Die sechs Buchstaben des Gegenstrangs, von links nach rechts, jeweils gegenüber der Base des Strangs.",
  correct: "Richtig, wenn an jedem Platz der Partner steht: A mit T, G mit C.",
  mistakes: [
    "Den Strang abgeschrieben: gegenüber steht dieselbe Base.",
    "A mit G und T mit C gepaart, also Basen ähnlicher Größe statt der passenden Form.",
    "A mit C und G mit T gepaart, nach der Reihenfolge im Alphabet geraten.",
    "Den Gegenstrang von hinten gelesen: Die Partner stimmen, aber die Reihenfolge ist umgedreht.",
  ],
};
