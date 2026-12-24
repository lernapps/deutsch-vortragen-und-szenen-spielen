<script setup lang="ts">
// Gedichtlücken, neu für E09 (lernapps/apps#1484). Die Strophe mit nummerierten Lücken, darunter je Lücke vier Angebote;
// nichts ist vorgewählt. Die Komponente ist nur die Eingabe.
import { computed, ref, watch } from "vue";
import { aufgabenText, generate, type Answer } from "./Gedichtluecken.ts";

const props = defineProps<{
  /** 1: Reimwörter, 2: Wörter im Vers, 3: ganze Verse. */
  durchgang: number;
  /** Die Verse des Gedichts (Daten). */
  verse: {
    /** @verbatim */
    id: string;
    strophe: number;
    vers: number;
    text: string;
    reim: string;
    reimFalsch: string[];
    innen: string;
    innenFalsch: string[];
    dreh: string;
  }[];
  texte: {
    aufgabe1: string;
    aufgabe2: string;
    aufgabe3: string;
    luecke: string;
    falsch: string;
    falschErster: string;
    loesung: string;
    unbeantwortet: string;
  };
  seed: number;
  checked: boolean;
}>();
const emit = defineEmits<{ answer: [Answer | undefined] }>();

const task = computed(() => generate(props.seed, props));
const gewaehlt = ref<string[]>([]);

watch(
  () => props.seed,
  () => (gewaehlt.value = []),
);

function waehlen(i: number, wert: string): void {
  const neu = [...gewaehlt.value];
  neu[i] = wert;
  gewaehlt.value = neu;
  const voll = task.value.luecken.every((_, j) => neu[j] !== undefined);
  emit("answer", voll ? neu.slice(0, task.value.luecken.length) : undefined);
}
</script>

<template>
  <div class="gedicht">
    <p>{{ aufgabenText(task, texte) }}</p>
    <p class="gedicht-strophe">
      <template v-for="(z, i) in task.zeilen" :key="`${seed}-${i}`">
        <span class="gedicht-vers">{{ z }}</span>
      </template>
    </p>
    <fieldset v-for="(l, i) in task.luecken" :key="`${seed}-${i}`" class="gedicht-luecke">
      <legend>{{ texte.luecke }} {{ i + 1 }}</legend>
      <label v-for="a in l.angebote" :key="a" class="gedicht-angebot">
        <input type="radio" :name="`luecke-${seed}-${i}`" :checked="gewaehlt[i] === a" @change="waehlen(i, a)" />
        {{ a }}
      </label>
    </fieldset>
  </div>
</template>

<style scoped>
.gedicht-strophe {
  padding: 0.5rem 0.75rem;
  border-left: 4px solid var(--page-border);
  background: var(--page-surface);
}

.gedicht-vers {
  display: block;
}

.gedicht-luecke {
  display: flex;
  flex-wrap: wrap;
  gap: 0.5rem;
  margin: 0 0 0.75rem;
  border: 1px solid var(--page-border);
  border-radius: 0.4rem;
}

.gedicht-angebot {
  display: flex;
  gap: 0.35rem;
  align-items: center;
  min-height: 2.75rem;
  padding-right: 0.5rem;
}
</style>
