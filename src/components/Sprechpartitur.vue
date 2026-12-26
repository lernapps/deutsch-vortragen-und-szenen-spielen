<script setup lang="ts">
// Sprechpartitur, neu für E09 (lernapps/apps#1484). Drei Modi: betonung (die Wörter des Antwortsatzes sind Knöpfe; das
// gewählte steht fett, unterstrichen und mit dem Wort „betont“), pausen (Knöpfe in den Lücken wechseln zwischen nichts,
// | und ||) und stellen (je Abschnitt eine Lesart, nichts ist vorgewählt). Die Komponente ist nur die Eingabe.
import { computed, ref, watch } from "vue";
import { generate, type Answer } from "./Sprechpartitur.ts";
import { ARTEN } from "./SprechpartiturStellen.ts";
import { aufgabenText } from "./SprechpartiturBetonung.ts";

const props = defineProps<{
  /** @verbatim */
  modus?: "betonung" | "pausen" | "stellen";
  stufe?: "frage" | "widerspruch";
  /** Sätze für die Betonung (Daten). */
  saetze?: {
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
    oMit: string;
    altPartizip: string;
    altSArtikel: string;
    altSNomen: string;
    altZeit: string;
    altOArtikel: string;
    altONomen: string;
    absurd: boolean;
  }[];
  pausentexte?: {
    /** @verbatim */
    id: string;
    text: string;
  }[];
  stellentexte?: {
    /** @verbatim */
    id: string;
    titel: string;
    abschnitte: {
      text: string;
      /** @verbatim */
      richtig: string[];
      grund: string;
    }[];
  }[];
  texte?: {
    aufgabeFrage: string;
    aufgabeWiderspruch: string;
    woerter: string;
    betont: string;
    falschFrage: string;
    falschBegleiter: string;
    falschWiderspruch: string;
    falschNein: string;
    loesung: string;
    unbeantwortet: string;
  };
  pausenTexte?: {
    aufgabePausen: string;
    luecke: string;
    keine: string;
    kurz: string;
    lang: string;
    fehltLang: string;
    fehltKurz: string;
    zuviel: string;
    loesungPausen: string;
    unbeantwortetPausen: string;
  };
  stellenTexte?: {
    aufgabeStellen: string;
    abschnitt: string;
    normal: string;
    lauter: string;
    leiser: string;
    schneller: string;
    langsamer: string;
    falschStelle: string;
    loesungStellen: string;
    unbeantwortetStellen: string;
  };
  seed: number;
  checked: boolean;
}>();
const emit = defineEmits<{ answer: [Answer | undefined] }>();

const task = computed(() => generate(props.seed, props));
const betont = ref<number | undefined>(undefined);
const pausen = ref<string[]>([]);
const arten = ref<string[]>([]);

watch(
  () => props.seed,
  () => {
    betont.value = undefined;
    pausen.value = [];
    arten.value = [];
  },
);

function waehlen(i: number): void {
  betont.value = betont.value === i ? undefined : i;
  emit("answer", betont.value);
}

const NAECHSTE: Record<string, string> = { "": "|", "|": "||", "||": "" };
function pause(i: number): void {
  if (task.value.modus !== "pausen") return;
  const n = task.value.regeln.length;
  const neu = Array.from({ length: n }, (_, j) => pausen.value[j] ?? "");
  neu[i] = NAECHSTE[neu[i] ?? ""] ?? "";
  pausen.value = neu;
  emit("answer", neu.some((z) => z !== "") ? neu : undefined);
}

function lesart(i: number, art: string): void {
  if (task.value.modus !== "stellen") return;
  const neu = [...arten.value];
  neu[i] = art;
  arten.value = neu;
  const n = task.value.abschnitte.length;
  emit(
    "answer",
    Array.from({ length: n }, (_, j) => neu[j]).every((a) => a !== undefined) ? neu.slice(0, n) : undefined,
  );
}

const zeichenName = (z: string) =>
  z === "||" ? props.pausenTexte?.lang : z === "|" ? props.pausenTexte?.kurz : props.pausenTexte?.keine;
const ohneStrich = (t: string) => t.replaceAll(" / ", " ");
</script>

<template>
  <div class="partitur">
    <template v-if="task.modus === 'betonung' && texte">
      <p>{{ aufgabenText(task, texte) }}</p>
      <div class="partitur-satz" role="group" :aria-label="texte.woerter">
        <button
          v-for="(wort, i) in task.woerter"
          :key="`${seed}-${i}`"
          type="button"
          class="partitur-wort"
          :aria-pressed="betont === i"
          @click="waehlen(i)"
        >
          <span class="partitur-text">{{ wort }}</span>
          <span class="partitur-marke">{{ betont === i ? texte.betont : "" }}</span>
        </button>
      </div>
    </template>
    <template v-else-if="task.modus === 'pausen' && pausenTexte">
      <p>{{ pausenTexte.aufgabePausen }}</p>
      <p class="partitur-fliess">
        <template v-for="(wort, i) in task.woerter" :key="`${seed}-${i}`">
          <span class="partitur-einwort">{{ wort }}</span>
          <button
            v-if="i < task.regeln.length"
            type="button"
            class="partitur-luecke"
            :class="{ 'partitur-gesetzt': pausen[i] }"
            :aria-label="`${pausenTexte.luecke} „${wort}“: ${zeichenName(pausen[i] ?? '')}`"
            @click="pause(i)"
          >
            {{ pausen[i] || "·" }}
          </button>
        </template>
      </p>
    </template>
    <template v-else-if="task.modus === 'stellen' && stellenTexte">
      <p>{{ stellenTexte.aufgabeStellen }}</p>
      <p class="partitur-titel">{{ task.titel }}</p>
      <ol class="partitur-abschnitte">
        <li v-for="(a, i) in task.abschnitte" :key="`${seed}-${i}`">
          <p>{{ ohneStrich(a.text) }}</p>
          <div class="partitur-arten" role="radiogroup" :aria-label="`${stellenTexte.abschnitt} ${i + 1}`">
            <label v-for="art in ARTEN" :key="art" class="partitur-art">
              <input type="radio" :name="`art-${seed}-${i}`" :checked="arten[i] === art" @change="lesart(i, art)" />
              {{ stellenTexte[art] }}
            </label>
          </div>
        </li>
      </ol>
    </template>
  </div>
</template>

<style scoped>
.partitur-satz,
.partitur-arten {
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

.partitur-fliess {
  line-height: 3.2;
}

.partitur-luecke {
  min-width: 2.75rem;
  min-height: 2.75rem;
  margin: 0 0.15rem;
  border: 1px dashed var(--page-border);
  border-radius: 0.4rem;
  background: transparent;
  color: var(--page-muted);
  font: inherit;
  cursor: pointer;
}

.partitur-gesetzt {
  border: 3px solid var(--page-accent);
  color: var(--page-text);
  font-weight: 700;
}

.partitur-titel {
  font-weight: 700;
}

.partitur-abschnitte li {
  margin-bottom: 1rem;
}

.partitur-art {
  display: flex;
  gap: 0.35rem;
  align-items: center;
  min-height: 2.75rem;
  padding: 0 0.5rem;
  border: 1px solid var(--page-border);
  border-radius: 0.4rem;
}
</style>
