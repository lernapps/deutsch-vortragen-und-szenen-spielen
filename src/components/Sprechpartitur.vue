<script setup lang="ts">
// Sprechpartitur, neu für E09 (lernapps/apps#1484). Die Übung zur Betonung: Die Wörter des Antwortsatzes sind Knöpfe;
// das gewählte Wort steht fett, unterstrichen und mit dem Wort „betont“ da. Die Komponente ist nur die Eingabe;
// „Prüfen“ zeichnet der Explainer.
import { computed, ref, watch } from "vue";
import { aufgabenText, generate, type Answer } from "./Sprechpartitur.ts";

const props = defineProps<{
  stufe: "frage" | "widerspruch";
  /** Die Sätze (Daten). */
  saetze: {
    /** @verbatim */
    id: string;
    sArtikel: string;
    sNomen: string;
    hilfsverb: string;
    zeit: string;
    oArtikel: string;
    oNomen: string;
    partizip: string;
    oFrage: string;
    altSArtikel: string;
    altSNomen: string;
    altZeit: string;
    altOArtikel: string;
    altONomen: string;
    absurd: boolean;
  }[];
  texte: {
    aufgabeFrage: string;
    aufgabeWiderspruch: string;
    woerter: string;
    betont: string;
    falschFrage: string;
    falschBegleiter: string;
    falschWiderspruch: string;
    loesung: string;
    unbeantwortet: string;
  };
  seed: number;
  checked: boolean;
}>();
const emit = defineEmits<{ answer: [Answer | undefined] }>();

const task = computed(() => generate(props.seed, props));
const gewaehlt = ref<number | undefined>(undefined);

watch(
  () => props.seed,
  () => (gewaehlt.value = undefined),
);

function waehlen(i: number): void {
  gewaehlt.value = gewaehlt.value === i ? undefined : i;
  emit("answer", gewaehlt.value);
}
</script>

<template>
  <div class="partitur">
    <p>{{ aufgabenText(task, texte) }}</p>
    <div class="partitur-satz" role="group" :aria-label="texte.woerter">
      <button
        v-for="(wort, i) in task.woerter"
        :key="`${seed}-${i}`"
        type="button"
        class="partitur-wort"
        :aria-pressed="gewaehlt === i"
        @click="waehlen(i)"
      >
        <span class="partitur-text">{{ wort }}</span>
        <span class="partitur-marke">{{ gewaehlt === i ? texte.betont : "" }}</span>
      </button>
    </div>
  </div>
</template>

<style scoped>
.partitur-satz {
  display: flex;
  flex-wrap: wrap;
  gap: 0.5rem;
}

.partitur-wort {
  display: flex;
  flex-direction: column;
  align-items: center;
  min-height: 3.25rem;
  min-width: 2.75rem;
  padding: 0.3rem 0.6rem;
  border: 1px solid var(--page-border);
  border-radius: 0.4rem;
  background: var(--page-surface);
  color: var(--page-text);
  font: inherit;
  cursor: pointer;
}

.partitur-wort[aria-pressed="true"] {
  border: 3px solid var(--page-accent);
}

.partitur-wort[aria-pressed="true"] .partitur-text {
  font-weight: 700;
  text-decoration: underline;
  text-underline-offset: 0.2em;
}

.partitur-marke {
  min-height: 1rem;
  font-size: 0.75rem;
  color: var(--page-muted);
}
</style>
