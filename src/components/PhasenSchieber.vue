<script setup lang="ts">
// A model cell with four chromosomes goes through mitosis or meiosis, phase by phase. The learner moves a slider or
// the buttons, sees the chromosomes (dark and light shades are the two parents, the same colour is one pair), and a count
// of chromosomes and chromatids in one cell. A display, no exercise: it emits no answer. The logic and the data of the
// frames are in PhasenSchieber.ts.
import { computed, ref, useId } from "vue";
import { clampFrame, colourOf, countPerCell, framesOf, type Chromosome } from "./PhasenSchieber.ts";

const props = defineProps<{
  /** Which division: mitose or meiose. */
  mode: "mitose" | "meiose";
  /** The names of the phases, one per frame. */
  names: string[];
  /** One sentence per phase: what happens and why. */
  texts: string[];
  /** The label of the slider. */
  sliderLabel: string;
  /** The label of the button to the previous phase. */
  previousLabel: string;
  /** The label of the button to the next phase. */
  nextLabel: string;
  /** The count under the picture, with {chromosomes}, {chromatids} and {cells}. */
  countText: string;
  /** What the picture shows for screen readers, with {name} for the phase. */
  pictureLabel: string;
  /** The explanation of the colours: a dark and a light shade are the two parents. */
  colourNote: string;
}>();

const id = useId();
const position = ref(1);
const frames = computed(() => framesOf(props.mode));
const index = computed(() => clampFrame(props.mode, position.value));
const frame = computed(() => frames.value[index.value - 1] ?? frames.value[0]!);
const count = computed(() => countPerCell(frame.value));
const name = computed(() => props.names[index.value - 1] ?? "");
const text = computed(() => props.texts[index.value - 1] ?? "");

function step(by: number): void {
  position.value = clampFrame(props.mode, index.value + by);
}

const countLabel = computed(() =>
  props.countText
    .replace(/\{chromosomes\}/g, String(count.value.chromosomes))
    .replace(/\{chromatids\}/g, String(count.value.chromatids))
    .replace(/\{cells\}/g, String(count.value.cells)),
);

// a chromosome is one bar (one chromatid) or two bars that cross (two chromatids); the grey dot is the centromere
function bars(c: Chromosome): { angle: number; shift: number }[] {
  return c.type === "X"
    ? [
        { angle: 11, shift: 0 },
        { angle: -11, shift: 0 },
      ]
    : [{ angle: 0, shift: 0 }];
}
const length = (c: Chromosome) => (c.pair === "A" ? 40 : 26) * (c.scale ?? 1);
</script>

<template>
  <div class="phasen-schieber">
    <svg viewBox="0 0 300 160" role="img" :aria-label="pictureLabel.replace(/\{name\}/g, name)">
      <ellipse
        v-for="(e, i) in frame.cells"
        :key="`c${i}`"
        :cx="e.x"
        :cy="e.y"
        :rx="e.rx"
        :ry="e.ry"
        fill="#fbf8f0"
        stroke="#4a4f57"
        stroke-width="2.5"
      />
      <circle
        v-for="(n, i) in frame.nuclei"
        :key="`n${i}`"
        :cx="n.x"
        :cy="n.y"
        :r="n.r"
        fill="#e9e3d2"
        stroke="#4a4f57"
        stroke-width="2"
        :stroke-dasharray="n.dashed ? '5 5' : undefined"
      />
      <g v-for="(c, i) in frame.chromosomes" :key="`k${i}`" :transform="`translate(${c.x} ${c.y}) rotate(${c.angle})`">
        <rect
          v-for="(b, j) in bars(c)"
          :key="j"
          :x="-3.5"
          :y="-length(c) / 2"
          width="7"
          :height="length(c)"
          rx="3.5"
          :fill="colourOf(c)"
          stroke="#1a1d21"
          stroke-width="1.5"
          :transform="`rotate(${b.angle})`"
        />
        <circle r="3" fill="#4a4f57" stroke="#fff" stroke-width="1" />
      </g>
    </svg>
    <p class="phasen-name">
      <strong>{{ index }} / {{ frames.length }}: {{ name }}</strong>
    </p>
    <p class="phasen-controls">
      <button type="button" :disabled="index <= 1" @click="step(-1)">{{ previousLabel }}</button>
      <button type="button" :disabled="index >= frames.length" @click="step(1)">{{ nextLabel }}</button>
    </p>
    <label :for="`${id}-slider`" class="phasen-label">{{ sliderLabel }}</label>
    <input
      :id="`${id}-slider`"
      v-model.number="position"
      type="range"
      min="1"
      :max="frames.length"
      step="1"
      class="phasen-slider"
    />
    <p aria-live="polite">{{ text }}</p>
    <p class="phasen-count">{{ countLabel }}</p>
    <p class="phasen-note">{{ colourNote }}</p>
  </div>
</template>

<style scoped>
.phasen-schieber svg {
  display: block;
  width: 100%;
  max-width: 26rem;
  margin: 0 auto;
  background: #f4f1ea;
  border: 1px solid var(--page-border);
  border-radius: 0.5rem;
}

.phasen-name {
  margin: 0.5rem 0 0.25rem;
}

.phasen-controls {
  display: flex;
  flex-wrap: wrap;
  gap: 0.5rem;
  margin: 0.25rem 0;
}

.phasen-controls button {
  min-height: 2.75rem;
  min-width: 2.75rem;
}

.phasen-label {
  display: block;
  margin-bottom: 0.25rem;
}

.phasen-slider {
  width: 100%;
  max-width: 26rem;
  min-height: 2.75rem;
}

.phasen-count {
  font-weight: 600;
}

.phasen-note {
  color: var(--page-muted);
}
</style>
