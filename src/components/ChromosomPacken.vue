<script setup lang="ts">
// A picture and a slider: the learner winds the DNA up in five steps, from the double helix to the chromosome, and reads
// what is new at each step. A display, no exercise: it emits no answer. The drawing is made from simple shapes (no
// image files). Its logic is in ChromosomPacken.ts.
import { computed, ref, useId } from "vue";
import { STEPS, clampStep, stepText } from "./ChromosomPacken.ts";

const props = defineProps<{
  /** The label of the slider. */
  sliderLabel: string;
  /** The names of the five steps, from the double helix to the chromosome. */
  names: string[];
  /** One sentence per step: what is new and why. */
  texts: string[];
  /** What the picture shows for screen readers, with {step} for the name of the step. */
  pictureLabel: string;
}>();

const id = useId();
const step = ref(1);
const current = computed(() => clampStep(step.value));
const name = computed(() => props.names[current.value - 1] ?? "");
</script>

<template>
  <div class="chromosom-packen">
    <svg viewBox="0 0 240 150" role="img" :aria-label="pictureLabel.replace(/\{step\}/g, name)">
      <!-- 1: the double helix, two strands that cross -->
      <g v-if="current === 1" fill="none" stroke-width="5" stroke-linecap="round">
        <path d="M20 75 C45 30 70 120 95 75 S145 30 170 75 S215 120 225 75" stroke="#5b6570" />
        <path d="M20 75 C45 120 70 30 95 75 S145 120 170 75 S215 30 225 75" stroke="#7a8590" />
      </g>
      <!-- 2: beads on a string: the DNA wound around protein spools -->
      <g v-else-if="current === 2">
        <path d="M15 75 H225" stroke="#5b6570" stroke-width="3" />
        <circle
          v-for="n in 8"
          :key="n"
          :cx="22 + (n - 1) * 28"
          cy="75"
          r="11"
          fill="#c7a24a"
          stroke="#1a1d21"
          stroke-width="2"
        />
      </g>
      <!-- 3: a fibre, the beads coiled into a thick rope -->
      <g v-else-if="current === 3" fill="none" stroke="#1a1d21" stroke-width="2">
        <path
          d="M20 75 C40 40 60 110 80 75 S120 40 140 75 S180 110 200 75 S225 50 228 75"
          stroke-width="22"
          stroke="#c7a24a"
          stroke-linecap="round"
        />
        <path
          d="M20 75 C40 40 60 110 80 75 S120 40 140 75 S180 110 200 75 S225 50 228 75"
          stroke-width="3"
          stroke="#5b6570"
          stroke-dasharray="2 12"
          stroke-linecap="round"
        />
      </g>
      <!-- 4: loops that hang on a central axis -->
      <g v-else-if="current === 4" fill="none" stroke="#2e6fd6" stroke-width="6" stroke-linecap="round">
        <path d="M120 15 V135" stroke="#4a4f57" stroke-width="8" />
        <path
          v-for="n in 5"
          :key="`l${n}`"
          :d="`M120 ${22 + (n - 1) * 24} C40 ${10 + (n - 1) * 24} 40 ${40 + (n - 1) * 24} 120 ${34 + (n - 1) * 24}`"
        />
        <path
          v-for="n in 5"
          :key="`r${n}`"
          :d="`M120 ${22 + (n - 1) * 24} C200 ${10 + (n - 1) * 24} 200 ${40 + (n - 1) * 24} 120 ${34 + (n - 1) * 24}`"
        />
      </g>
      <!-- 5: the chromosome: two identical chromatids held together at the centromere -->
      <g v-else stroke="#1a1d21" stroke-width="2.5" stroke-linejoin="round">
        <path
          d="M105 12 C92 12 90 24 96 36 L112 66 L112 84 L92 116 C86 128 90 140 104 140 C116 140 118 128 124 118 L120 76 L124 36 C128 20 118 12 105 12Z"
          fill="#2e6fd6"
        />
        <path
          d="M135 12 C148 12 150 24 144 36 L128 66 L128 84 L148 116 C154 128 150 140 136 140 C124 140 122 128 116 118 L120 76 L116 36 C112 20 122 12 135 12Z"
          fill="#1fa89b"
        />
        <rect x="108" y="66" width="24" height="18" rx="5" fill="#4a4f57" />
      </g>
    </svg>
    <p class="chromosom-name">
      <strong>{{ current }} / {{ STEPS }}: {{ name }}</strong>
    </p>
    <label :for="`${id}-slider`" class="chromosom-label">{{ sliderLabel }}</label>
    <input
      :id="`${id}-slider`"
      v-model.number="step"
      type="range"
      min="1"
      :max="STEPS"
      step="1"
      class="chromosom-slider"
    />
    <p aria-live="polite">{{ stepText(texts, current) }}</p>
  </div>
</template>

<style scoped>
.chromosom-packen svg {
  display: block;
  width: 100%;
  max-width: 24rem;
  margin: 0 auto;
  background: #f4f1ea;
  border: 1px solid var(--page-border);
  border-radius: 0.5rem;
}

.chromosom-name {
  margin: 0.5rem 0 0.25rem;
}

.chromosom-label {
  display: block;
  margin-bottom: 0.25rem;
}

.chromosom-slider {
  width: 100%;
  max-width: 24rem;
  min-height: 2.75rem;
}
</style>
