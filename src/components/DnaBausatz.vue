<script setup lang="ts">
// A short strand of DNA with six bases is given. The learner sets the opposite base at each place from four buttons
// (A, T, G, C) and may join the pieces: pieces that belong together fit into each other, others leave a gap. It is
// the input of the task: it emits the six letters once every place has a base (undefined before), and the explainer
// draws "Prüfen", checks and gives the feedback. Its logic is in DnaBausatz.ts.
import { computed, ref } from "vue";
import { BASES, fill, generate, PARTNER } from "./DnaBausatz.ts";

const props = defineProps<{
  /** The task, with {strand} for the strand given. */
  task: string;
  /** The label of each place for screen readers, with {n} for the place and {base} for the base given. */
  place: string;
  /** The label of each base button for screen readers, with {base} and {n}. */
  choose: string;
  /** The label of the button that joins the pieces. */
  joinLabel: string;
  /** The label of the button that takes the pieces apart again. */
  separateLabel: string;
  /** The label of the reset button for screen readers. */
  resetLabel: string;
  /** The message below the pieces when they are joined and all fit. */
  allFit: string;
  /** The message below the pieces when they are joined and some do not fit, with {n} for the number of places. */
  someGap: string;
  /** The message below the pieces when they are joined but a place is empty. */
  someEmpty: string;
  /** The names of the shapes for screen readers: one text per base in the order A, T, G, C. */
  shapes: string[];
  /** The app's message for each typical mistake, in the order of about.mistakes. */
  mistakes: string[];
  /** The task number, which the explainer gives. */
  seed: number;
  /** Whether the explainer checked the answer the pieces give now. */
  checked: boolean;
}>();
const emit = defineEmits<{ answer: [string | undefined] }>();

const current = computed(() => generate(props.seed, props));
const chosen = ref<(string | undefined)[]>(Array.from({ length: current.value.strand.length }, () => undefined));
const joined = ref(false);

// the colours are the model's: A orange, T blue, G green, C violet; each base also has its own shape
const COLOUR: Record<string, string> = { A: "#d95f02", T: "#1f5fbf", G: "#1b7f4a", C: "#8e3fa8" };

function pick(index: number, base: string): void {
  chosen.value[index] = base;
  const all = chosen.value.every((value) => value !== undefined);
  emit("answer", all ? chosen.value.join("") : undefined);
}

function reset(): void {
  chosen.value = chosen.value.map(() => undefined);
  joined.value = false;
  emit("answer", undefined);
}

const fits = (index: number) => chosen.value[index] === PARTNER[current.value.strand[index] ?? ""];
const gaps = computed(() => chosen.value.filter((_, index) => !fits(index)).length);
const empty = computed(() => chosen.value.some((value) => value === undefined));
const status = computed(() => {
  if (!joined.value) return "";
  if (empty.value) return props.someEmpty;
  return gaps.value === 0 ? props.allFit : props.someGap.replace(/\{n\}/g, String(gaps.value));
});
const shapeName = (base: string) => props.shapes[BASES.indexOf(base as (typeof BASES)[number])] ?? base;
const label = (text: string, base: string, n: number) => text.replace(/\{base\}/g, base).replace(/\{n\}/g, String(n));

// each base is a plate: A and G are long and carry tabs on their right edge (A one, G two), T and C are short and have
// the notches (T one, C two) that the tabs fit into. A plate on the right is drawn mirrored, so that its edge faces left.
const LONG = 54;
const SHORT = 34;
const width = (base: string) => (base === "A" || base === "G" ? LONG : SHORT);
const TABS: Record<string, number> = { A: 1, T: 1, G: 2, C: 2 };
function plate(base: string): string {
  const w = width(base);
  const tab = base === "A" || base === "G";
  const centres = TABS[base] === 1 ? [15] : [9, 21];
  const half = TABS[base] === 1 ? 4 : 2.5;
  const out = tab ? 8 : -8;
  let d = `M0 0H${w}`;
  for (const c of centres) {
    d += `V${c - half}H${w + out}V${c + half}H${w}`;
  }
  return `${d}V30H0Z`;
}
// where the plate of the partner starts: next to the given plate when the pieces are joined and fit, else apart
function partnerX(index: number): number {
  const given = current.value.strand[index] ?? "A";
  const own = width(given);
  return 2 + own + (joined.value && fits(index) ? 0 : 20);
}
</script>

<template>
  <div class="dna-bausatz">
    <p>{{ fill(task, current) }}</p>
    <ol class="dna-rows">
      <li v-for="(base, index) in current.strand" :key="index" class="dna-row">
        <span class="dna-place">{{ index + 1 }}</span>
        <svg
          class="dna-plates"
          viewBox="0 0 150 34"
          role="img"
          :aria-label="`${label(place, base, index + 1)}: ${shapeName(base)}`"
        >
          <g :transform="`translate(2 2)`">
            <path
              :d="plate(base)"
              :fill="COLOUR[base]"
              stroke="currentColor"
              stroke-width="2"
              stroke-linejoin="round"
            />
            <circle :cx="width(base) / 2" cy="15" r="9" fill="#fff" />
            <text :x="width(base) / 2" y="20" text-anchor="middle" font-size="13" font-weight="700" fill="#1a1a1a">
              {{ base }}
            </text>
          </g>
          <g v-if="chosen[index]" :transform="`translate(${partnerX(index)} 2)`">
            <path
              :d="plate(chosen[index]!)"
              :fill="COLOUR[chosen[index]!]"
              stroke="currentColor"
              stroke-width="2"
              stroke-linejoin="round"
              :transform="`translate(${width(chosen[index]!)} 0) scale(-1 1)`"
            />
            <circle :cx="width(chosen[index]!) / 2 + 0" cy="15" r="9" fill="#fff" />
            <text
              :x="width(chosen[index]!) / 2"
              y="20"
              text-anchor="middle"
              font-size="13"
              font-weight="700"
              fill="#1a1a1a"
            >
              {{ chosen[index] }}
            </text>
          </g>
          <rect
            v-else
            :x="partnerX(index)"
            y="2"
            :width="width(PARTNER[base] ?? 'A')"
            height="30"
            rx="4"
            fill="none"
            stroke="currentColor"
            stroke-width="2"
            stroke-dasharray="5 4"
          />
        </svg>
        <span class="dna-buttons" role="group" :aria-label="label(place, base, index + 1)">
          <button
            v-for="option in BASES"
            :key="option"
            type="button"
            class="dna-base"
            :aria-pressed="chosen[index] === option"
            :aria-label="label(choose, option, index + 1)"
            :style="{ borderColor: COLOUR[option] }"
            @click="pick(index, option)"
          >
            {{ option }}
          </button>
        </span>
      </li>
    </ol>
    <p class="dna-actions">
      <button type="button" @click="joined = !joined">{{ joined ? separateLabel : joinLabel }}</button>
      <button type="button" :aria-label="resetLabel" @click="reset">↺</button>
    </p>
    <p v-if="status" aria-live="polite">{{ status }}</p>
  </div>
</template>

<style scoped>
.dna-rows {
  list-style: none;
  padding: 0;
  margin: 0.5rem 0;
  display: grid;
  gap: 0.5rem;
}

.dna-row {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 0.5rem;
}

.dna-place {
  min-width: 1.5rem;
  color: var(--page-muted);
}

.dna-plates {
  width: 11rem;
  max-width: 100%;
  color: var(--page-text);
}

.dna-buttons {
  display: flex;
  gap: 0.5rem;
}

.dna-base {
  min-width: 2.75rem;
  min-height: 2.75rem;
  border: 3px solid;
  border-radius: 0.5rem;
  background: var(--page-surface);
  color: var(--page-text);
  font-weight: 700;
}

.dna-base[aria-pressed="true"] {
  background: var(--page-accent);
  color: var(--page-on-accent);
}

.dna-actions {
  display: flex;
  flex-wrap: wrap;
  gap: 0.5rem;
}

.dna-actions button {
  min-height: 2.75rem;
}
</style>
