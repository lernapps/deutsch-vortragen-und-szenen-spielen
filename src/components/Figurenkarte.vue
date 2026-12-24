<script setup lang="ts">
// Herkunft: lernapps/deutsch-maerchen-fabeln-sagen (Commit 5ca4f5c), src/components/Figurenkarte.vue. Zuerst gebaut nach K-05
// Figurenkarte und Handlungstreppe (lernapps/app-templates, Branch konzepte/deutsch, docs/konzepte/K-05-figurenkarte.md).
//
// Die Figurenkarte als Übung. felder: Textstellen liegen als Kärtchen über der Karte mit Namen, Schild (Haupt- oder
// Nebenfigur) und vier Feldern mit Zeichen und Frage; das Kind tippt ein Kärtchen an, dann ein Feld. eigenschaft: eine
// Handlung der Figur und vier Eigenschaftswörter zur Wahl. Die Komponente ist nur die Eingabe; „Prüfen“ zeichnet der
// Explainer.
import { computed, nextTick, ref, watch } from "vue";
import { figurVon, generate, type Answer } from "./Figurenkarte.ts";
import { fuellen } from "./Zufall.ts";

const props = defineProps<{
  modus: "felder" | "eigenschaft" | "absicht";
  /** Die Figuren (Daten). */
  figuren: {
    /** @verbatim */
    id: string;
    name: string;
    rolle: "haupt" | "neben";
    stellen?: {
      /** @verbatim */
      id: string;
      text: string;
      feld: "aussehen" | "eigenschaften" | "wuensche" | "beziehungen";
      grund: string;
    }[];
    handlungen?: {
      /** @verbatim */
      id: string;
      text: string;
      passend: string[];
      falsch: string[];
      grund: string;
    }[];
    absichten?: {
      /** @verbatim */
      id: string;
      text: string;
      passend: string[];
      falsch: string[];
      grund: string;
    }[];
  }[];
  /** Nur diese Figuren, durch Komma getrennt; leer: alle. @verbatim */
  auswahl?: string;
  anzahl?: number;
  texte: {
    aufgabe: string;
    haupt: string;
    neben: string;
    felder: {
      id: "aussehen" | "eigenschaften" | "wuensche" | "beziehungen";
      name: string;
      frage: string;
      zeichen: string;
    }[];
    ablegen: string;
    vorrat: string;
    feld: string;
    gelegt: string;
    zurueck: string;
    falschFeld: string;
    falschEigenschaft: string;
    unbeantwortet: string;
  };
  seed: number;
  checked: boolean;
}>();
const emit = defineEmits<{ answer: [Answer | undefined] }>();

const task = computed(() => generate(props.seed, props));
const figur = computed(() => figurVon(props, task.value.figur));
const gelegt = ref<Record<string, string>>({});
const gewaehlt = ref<string | undefined>(undefined);
const wort = ref<string | undefined>(undefined);
const meldung = ref("");
const wurzel = ref<HTMLElement | null>(null);

const stellen = computed(() => (task.value.modus === "felder" ? task.value.stellen : []));
const text = (id: string) => figur.value?.stellen?.find((s) => s.id === id)?.text ?? id;
const frei = computed(() => stellen.value.filter((id) => gelegt.value[id] === undefined));
const imFeld = (feld: string) => stellen.value.filter((id) => gelegt.value[id] === feld);
const feldName = (feld: string) => props.texte.felder.find((f) => f.id === feld)?.name ?? feld;
const handlung = computed(() => {
  const t = task.value;
  if (t.modus === "felder") return undefined;
  const liste = t.modus === "absicht" ? figur.value?.absichten : figur.value?.handlungen;
  return liste?.find((h) => h.id === t.handlung);
});
const angebote = computed(() => (task.value.modus === "felder" ? [] : task.value.angebote));

// Eine neue Aufgabe (anderer seed) beginnt leer. Die Eingabe hängt nur am seed, nie an einem neu berechneten task:
// So bleibt die Antwort nach „Prüfen“ stehen.
watch(
  () => props.seed,
  () => {
    gelegt.value = {};
    gewaehlt.value = undefined;
    wort.value = undefined;
    meldung.value = "";
  },
);

watch(
  () => props.checked,
  (geprueft) => {
    if (geprueft) meldung.value = "";
  },
);

function melden(): void {
  const alle = stellen.value.every((id) => gelegt.value[id] !== undefined);
  emit("answer", alle ? { ...gelegt.value } : undefined);
}

function fokus(selektor: string): void {
  void nextTick(() => wurzel.value?.querySelector<HTMLElement>(selektor)?.focus());
}

function ablegen(feld: string): void {
  const id = gewaehlt.value;
  if (id === undefined) return;
  gelegt.value = { ...gelegt.value, [id]: feld };
  gewaehlt.value = undefined;
  meldung.value = fuellen(props.texte.gelegt, { karte: text(id), ziel: feldName(feld) });
  melden();
  fokus(".figur-vorrat button, .figur-gelegt");
}

function zuruecklegen(id: string): void {
  const rest = { ...gelegt.value };
  delete rest[id];
  gelegt.value = rest;
  meldung.value = fuellen(props.texte.zurueck, { karte: text(id) });
  melden();
  fokus(`[data-karte="${CSS.escape(id)}"]`);
}

function waehlenWort(w: string): void {
  wort.value = w;
  emit("answer", w);
}
</script>

<template>
  <div ref="wurzel" class="figur" @keydown.escape="gewaehlt = undefined">
    <p>{{ fuellen(texte.aufgabe, { name: figur?.name ?? "" }) }}</p>
    <template v-if="task.modus === 'felder'">
      <div class="figur-blatt">
        <p class="figur-name">
          {{ figur?.name }} <span class="figur-schild">{{ figur?.rolle === "haupt" ? texte.haupt : texte.neben }}</span>
        </p>
        <div class="figur-felder">
          <div
            v-for="f in texte.felder"
            :key="f.id"
            class="figur-feld"
            role="group"
            :aria-label="fuellen(texte.feld, { feld: f.name, n: imFeld(f.id).length })"
          >
            <button type="button" class="figur-ziel" :disabled="gewaehlt === undefined" @click="ablegen(f.id)">
              <span class="figur-feldname"
                ><span aria-hidden="true">{{ f.zeichen }}</span> {{ f.name }}</span
              >
              <span class="figur-frage">{{ f.frage }}</span>
              <span v-if="imFeld(f.id).length === 0" class="figur-leer">{{ texte.ablegen }}</span>
            </button>
            <ul v-if="imFeld(f.id).length > 0">
              <li v-for="id in imFeld(f.id)" :key="id">
                <button type="button" class="figur-karte figur-gelegt" @click="zuruecklegen(id)">
                  „{{ text(id) }}“
                </button>
              </li>
            </ul>
          </div>
        </div>
      </div>
      <div class="figur-vorrat" role="group" :aria-label="texte.vorrat">
        <p class="figur-label">{{ texte.vorrat }}</p>
        <ul>
          <li v-for="id in frei" :key="id">
            <button
              type="button"
              class="figur-karte"
              :data-karte="id"
              :aria-pressed="gewaehlt === id"
              @click="gewaehlt = gewaehlt === id ? undefined : id"
            >
              „{{ text(id) }}“
            </button>
          </li>
        </ul>
      </div>
    </template>
    <template v-else>
      <p class="figur-handlung">{{ handlung?.text }}</p>
      <div class="figur-woerter" role="radiogroup" :aria-label="fuellen(texte.aufgabe, { name: figur?.name ?? '' })">
        <label v-for="w in angebote" :key="w" class="figur-wort">
          <input type="radio" :name="`wort-${seed}`" :value="w" :checked="wort === w" @change="waehlenWort(w)" />
          {{ w }}
        </label>
      </div>
    </template>
    <p class="figur-meldung" aria-live="polite">{{ meldung }}</p>
  </div>
</template>

<style scoped>
.figur ul {
  list-style: none;
  margin: 0;
  padding: 0;
  display: flex;
  flex-wrap: wrap;
  gap: 0.5rem;
}

.figur-label,
.figur-name {
  font-weight: 700;
  margin: 0 0 0.5rem;
}

.figur-vorrat {
  margin: 1rem 0;
  min-height: 2.75rem;
}

.figur-karte,
.figur-ziel {
  min-height: 2.75rem;
  padding: 0.4rem 0.75rem;
  border: 1px solid var(--page-border);
  border-radius: 0.4rem;
  background: var(--page-surface);
  color: var(--page-text);
  font: inherit;
  text-align: left;
  cursor: pointer;
}

.figur-karte[aria-pressed="true"] {
  background: var(--page-accent);
  color: var(--page-on-accent);
  border-color: var(--page-accent);
  outline: 3px solid var(--page-accent);
  outline-offset: 2px;
}

.figur-blatt {
  padding: 0.75rem;
  border: 3px solid var(--page-border);
  border-radius: 0.5rem;
  background: var(--page-background);
}

.figur-schild {
  display: inline-block;
  margin-left: 0.5rem;
  padding: 0 0.5rem;
  border: 1px solid var(--page-border);
  border-radius: 1rem;
  font-weight: 400;
}

.figur-felder {
  display: grid;
  gap: 0.5rem;
}

@media (min-width: 40rem) {
  .figur-felder {
    grid-template-columns: 1fr 1fr;
  }
}

.figur-feld {
  display: grid;
  gap: 0.4rem;
  align-content: start;
}

.figur-ziel {
  display: flex;
  flex-direction: column;
  width: 100%;
  border-style: dashed;
}

.figur-ziel:disabled {
  cursor: default;
}

.figur-feldname {
  font-weight: 700;
}

.figur-frage,
.figur-leer {
  color: var(--page-muted);
}

.figur-handlung {
  padding: 0.75rem;
  border-left: 4px solid var(--page-border);
  background: var(--page-surface);
}

.figur-woerter {
  display: grid;
  gap: 0.4rem;
}

.figur-wort {
  display: flex;
  gap: 0.5rem;
  align-items: center;
  min-height: 2.75rem;
}

.figur-meldung {
  min-height: 1.5rem;
  color: var(--page-muted);
}
</style>
