<script setup lang="ts">
// Plakat, neu für E09 (lernapps/apps#1484). Das Plakat ist HTML (Schriftgröße, Textmenge, Bild, Ordnung nach den Mängeln
// der Aufgabe); darunter Kästchen. Nichts ist vorgewählt.
import { computed, ref, watch } from "vue";
import { generate, inWorten, MAENGEL, themaVon, type Answer, type Mangel } from "./Plakat.ts";

const props = defineProps<{
  themen: {
    /** @verbatim */
    id: string;
    titel: string;
    stichwoerter: string[];
    saetze: string;
    bild: string;
    bildBeschreibung: string;
    fremdbild: string;
    fremdBeschreibung: string;
  }[];
  texte: {
    aufgabe: string;
    plakat: string;
    optionen: {
      ueberschrift: string;
      schrift: string;
      textmenge: string;
      bild: string;
      ordnung: string;
      nichts: string;
    };
    uebersehen: { ueberschrift: string; schrift: string; textmenge: string; bild: string; ordnung: string };
    zuviel: { ueberschrift: string; schrift: string; textmenge: string; bild: string; ordnung: string };
    widerspruch: string;
    loesung: string;
    unbeantwortet: string;
  };
  seed: number;
  checked: boolean;
}>();
const emit = defineEmits<{ answer: [Answer | undefined] }>();

const task = computed(() => generate(props.seed, props));
const thema = computed(() => themaVon(props, task.value.thema));
const hat = (m: Mangel) => task.value.maengel.includes(m);
const optionen = [...MAENGEL, "nichts" as const];
const gewaehlt = ref<Answer>([]);

watch(
  () => props.seed,
  () => (gewaehlt.value = []),
);

function umschalten(m: Mangel | "nichts"): void {
  gewaehlt.value = gewaehlt.value.includes(m) ? gewaehlt.value.filter((x) => x !== m) : [...gewaehlt.value, m];
  emit("answer", gewaehlt.value.length > 0 ? [...gewaehlt.value] : undefined);
}
</script>

<template>
  <div class="plakat">
    <p>{{ texte.aufgabe }}</p>
    <div
      class="plakat-blatt"
      :class="{ 'plakat-klein': hat('schrift'), 'plakat-wirr': hat('ordnung') }"
      role="img"
      :aria-label="`${texte.plakat}: ${inWorten(task, props)}`"
    >
      <p v-if="!hat('ueberschrift')" class="plakat-titel">{{ thema?.titel }}</p>
      <p v-if="hat('textmenge')" class="plakat-text">{{ thema?.saetze }}</p>
      <ul v-else class="plakat-punkte">
        <li v-for="w in thema?.stichwoerter" :key="w">{{ w }}</li>
      </ul>
      <p class="plakat-bild">
        <span class="plakat-zeichen">{{ hat("bild") ? thema?.fremdbild : thema?.bild }}</span>
        <span class="plakat-unter">{{ hat("bild") ? thema?.fremdBeschreibung : thema?.bildBeschreibung }}</span>
      </p>
    </div>
    <fieldset class="plakat-optionen">
      <legend>{{ texte.plakat }}</legend>
      <label v-for="m in optionen" :key="`${seed}-${m}`">
        <input type="checkbox" :checked="gewaehlt.includes(m)" @change="umschalten(m)" />
        {{ texte.optionen[m] }}
      </label>
    </fieldset>
  </div>
</template>

<style scoped>
.plakat-blatt {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 0.5rem;
  margin: 0 auto 1rem;
  max-width: 20rem;
  padding: 1rem;
  border: 3px solid var(--page-border);
  background: var(--page-surface);
  color: var(--page-text);
  font-size: 1.15rem;
}

.plakat-blatt p,
.plakat-blatt ul {
  margin: 0;
}

.plakat-titel {
  font-size: 1.7em;
  font-weight: 800;
  text-align: center;
}

.plakat-bild {
  display: flex;
  flex-direction: column;
  align-items: center;
}

.plakat-zeichen {
  font-size: 3em;
  line-height: 1.2;
}

.plakat-unter {
  font-size: 0.8em;
}

.plakat-klein {
  font-size: 0.55rem;
}

.plakat-wirr > :nth-child(1) {
  align-self: flex-end;
  transform: rotate(7deg);
  order: 3;
}

.plakat-wirr > :nth-child(2) {
  align-self: flex-start;
  transform: rotate(-9deg);
}

.plakat-wirr > :nth-child(3) {
  align-self: flex-end;
  transform: rotate(12deg);
  order: -1;
}

.plakat-optionen {
  display: grid;
  border: 1px solid var(--page-border);
  border-radius: 0.4rem;
}

.plakat-optionen label {
  display: flex;
  gap: 0.5rem;
  align-items: center;
  min-height: 2.75rem;
}
</style>
