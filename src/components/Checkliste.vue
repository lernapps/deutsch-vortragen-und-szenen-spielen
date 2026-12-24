<!-- K-02 Wachsende Checkliste, Modus pruefen. Zuerst gebaut in lernapps/deutsch-satzzeichen (src/components/Checkliste.vue),
nach docs/konzepte/K-02-checkliste.md im Branch konzepte/deutsch von lernapps/app-templates. Aussehen und Bedienung wie
dort; neu für E09 (lernapps/apps#1484): Notizen statt Sätze, ohne Anbindung an den Satzbaukasten. -->
<script setup lang="ts">
import { computed, ref, watch } from "vue";
import { generate, type Answer, type Urteil } from "./Checkliste.ts";

const props = defineProps<{
  fragen: {
    /** @verbatim */
    id: string;
    nr: number;
    text: string;
    textFremd?: string;
    kapitel: number;
    hinweis: string;
  }[];
  notizen: {
    /** @verbatim */
    frage: string;
    gut: boolean;
    text: string;
  }[];
  bisKapitel: number;
  texte: {
    auftrag: string;
    notiz: string;
    erfuellt: string;
    nichtErfuellt: string;
    zeigen: string;
    zuviel: string;
    uebersehen: string;
    stelle: string;
    loesungErfuellt: string;
    loesungNicht: string;
    unbeantwortet: string;
  };
  seed: number;
  checked: boolean;
}>();
const emit = defineEmits<{ answer: [Answer | undefined] }>();

const task = computed(() => generate(props.seed, props));
const urteile = ref<Record<string, Urteil>>({});

watch(
  () => props.seed,
  () => (urteile.value = {}),
);

function melde(): void {
  const alle = task.value.fragen.every((f) => {
    const u = urteile.value[f.id];
    return !!u && (u.urteil === "erfuellt" || typeof u.stelle === "number");
  });
  emit("answer", alle ? { ...urteile.value } : undefined);
}
function waehle(id: string, urteil: Urteil["urteil"]): void {
  urteile.value = {
    ...urteile.value,
    [id]: urteil === "erfuellt" ? { urteil } : { urteil, stelle: urteile.value[id]?.stelle },
  };
  melde();
}
function zeige(id: string, stelle: number): void {
  urteile.value = { ...urteile.value, [id]: { urteil: "nicht-erfuellt", stelle } };
  melde();
}
</script>

<template>
  <div class="checkliste">
    <p class="cl-auftrag">{{ texte.auftrag }}</p>
    <ul class="cl-notizen">
      <li v-for="(n, i) in task.notizen" :key="`${seed}-${i}`">
        <strong>{{ texte.notiz }} {{ i + 1 }}:</strong> {{ n.text }}
      </li>
    </ul>
    <fieldset v-for="f in task.fragen" :key="`${seed}-${f.id}`" class="cl-pruefen">
      <legend>
        <strong>{{ f.nr }}.</strong> {{ f.text }}
      </legend>
      <div class="cl-zeile">
        <label class="cl-urteil" :class="{ 'cl-gewaehlt': urteile[f.id]?.urteil === 'erfuellt' }">
          <input
            type="radio"
            :name="`urteil-${seed}-${f.id}`"
            :checked="urteile[f.id]?.urteil === 'erfuellt'"
            @change="waehle(f.id, 'erfuellt')"
          />
          {{ texte.erfuellt }}
        </label>
        <label class="cl-urteil" :class="{ 'cl-gewaehlt': urteile[f.id]?.urteil === 'nicht-erfuellt' }">
          <input
            type="radio"
            :name="`urteil-${seed}-${f.id}`"
            :checked="urteile[f.id]?.urteil === 'nicht-erfuellt'"
            @change="waehle(f.id, 'nicht-erfuellt')"
          />
          {{ texte.nichtErfuellt }}
        </label>
      </div>
      <div v-if="urteile[f.id]?.urteil === 'nicht-erfuellt'" class="cl-zeile">
        <span>{{ texte.zeigen }}</span>
        <button
          v-for="i in task.notizen.keys()"
          :key="i"
          type="button"
          class="cl-urteil"
          :class="{ 'cl-gewaehlt': urteile[f.id]?.stelle === i + 1 }"
          :aria-pressed="urteile[f.id]?.stelle === i + 1"
          @click="zeige(f.id, i + 1)"
        >
          {{ texte.notiz }} {{ i + 1 }}
        </button>
      </div>
    </fieldset>
  </div>
</template>

<style scoped>
.cl-auftrag {
  font-weight: 700;
}

.cl-notizen {
  padding-left: 1.25rem;
}

.cl-pruefen {
  margin: 0.75rem 0;
  padding: 0.5rem 0.75rem;
  border: 0;
  border-left: 4px solid var(--page-border);
}

.cl-pruefen legend {
  padding: 0;
}

.cl-zeile {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 0.5rem;
  margin-top: 0.4rem;
}

.cl-urteil {
  display: inline-flex;
  align-items: center;
  gap: 0.4rem;
  min-height: 2.75rem;
  padding: 0 0.8rem;
  border: 2px solid var(--page-border);
  border-radius: 0.4rem;
  background: var(--page-surface);
  color: var(--page-text);
  font: inherit;
  cursor: pointer;
}

.cl-gewaehlt {
  border: 3px solid var(--page-accent);
  font-weight: 700;
}
</style>
