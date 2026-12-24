<script setup lang="ts">
// Szenenzeile, neu für E09 (lernapps/apps#1484). Oben der Erzählsatz, darunter je Teil vier Knöpfe. Nichts vorgewählt.
import { computed, ref, watch } from "vue";
import { generate, ZIELE, type Answer, type Ziel } from "./Szenenzeile.ts";

const props = defineProps<{
  zeilen: {
    /** @verbatim */
    id: string;
    satz: string;
    teile: {
      text: string;
      /** @verbatim */
      ziel: ("name" | "regie" | "rede" | "weg")[];
    }[];
    fertig: string;
  }[];
  texte: {
    aufgabe: string;
    teil: string;
    name: string;
    regie: string;
    rede: string;
    weg: string;
    falschName: string;
    falschRegie: string;
    falschRede: string;
    falschWeg: string;
    loesung: string;
    unbeantwortet: string;
  };
  seed: number;
  checked: boolean;
}>();
const emit = defineEmits<{ answer: [Answer | undefined] }>();

const task = computed(() => generate(props.seed, props));
const wahl = ref<(Ziel | undefined)[]>([]);

watch(
  () => props.seed,
  () => (wahl.value = []),
);

function waehlen(i: number, z: Ziel): void {
  const neu = [...wahl.value];
  neu[i] = z;
  wahl.value = neu;
  const voll = task.value.teile.every((_, j) => neu[j] !== undefined);
  emit("answer", voll ? (neu.slice(0, task.value.teile.length) as Answer) : undefined);
}
</script>

<template>
  <div class="szene">
    <p>{{ texte.aufgabe }}</p>
    <p class="szene-satz">{{ task.satz }}</p>
    <fieldset v-for="(t, i) in task.teile" :key="`${seed}-${i}`" class="szene-teil">
      <legend>
        {{ texte.teil }} {{ i + 1 }}: <strong>{{ t.text }}</strong>
      </legend>
      <label v-for="z in ZIELE" :key="z" class="szene-ziel" :class="{ 'szene-gewaehlt': wahl[i] === z }">
        <input type="radio" :name="`teil-${seed}-${i}`" :checked="wahl[i] === z" @change="waehlen(i, z)" />
        {{ texte[z] }}
      </label>
    </fieldset>
  </div>
</template>

<style scoped>
.szene-satz {
  padding: 0.5rem 0.75rem;
  border-left: 4px solid var(--page-border);
  background: var(--page-surface);
}

.szene-teil {
  display: flex;
  flex-wrap: wrap;
  gap: 0.5rem;
  margin: 0 0 0.75rem;
  border: 1px solid var(--page-border);
  border-radius: 0.4rem;
}

.szene-ziel {
  display: inline-flex;
  gap: 0.35rem;
  align-items: center;
  min-height: 2.75rem;
  padding: 0 0.6rem;
  border: 2px solid var(--page-border);
  border-radius: 0.4rem;
}

.szene-gewaehlt {
  border-color: var(--page-accent);
  font-weight: 700;
}
</style>
