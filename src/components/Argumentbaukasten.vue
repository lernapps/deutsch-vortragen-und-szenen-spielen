<script setup lang="ts">
// K-10 Argumentationsbaukasten, zuerst gebaut in lernapps/deutsch-miteinander-sprechen-und-ueberzeugen (Commit d0c5522, siehe
// Argumentbaukasten.ts). Stecken: Baustein antippen, dann den Slot. Waage, Prüfen und Sortieren: Knöpfe je Zeile.
import { computed, nextTick, ref, watch } from "vue";
import {
  aufgabenText,
  generate,
  slotFrage,
  slotName,
  SLOTS,
  typName,
  type Answer,
  type Slot,
} from "./Argumentbaukasten.ts";
import { fuellen } from "./Zufall.ts";

const props = defineProps<{
  /** @verbatim */
  modus: "stecken" | "waage" | "pruefen" | "sortieren";
  /** Streitfragen mit Bausteinen (Daten). */
  streitfragen: {
    /** @verbatim */
    id: string;
    frage: string;
    pro: string;
    contra: string;
    bausteine: {
      /** @verbatim */
      id: string;
      text: string;
      /** @verbatim */
      typ: string;
      /** @verbatim */
      seite: string;
      /** @verbatim */
      argumentId: string;
      /** @verbatim */
      art?: string;
      gewicht?: number;
      quelle?: string;
    }[];
  }[];
  /** @verbatim */
  frage?: string;
  seiteVorgeben?: boolean;
  mitStoerer?: boolean;
  /** @verbatim */
  typen?: string;
  texte: {
    aufgabeStecken: string;
    aufgabeSteckenPro: string;
    aufgabeSteckenContra: string;
    aufgabeWaage: string;
    aufgabePruefen: string;
    aufgabeSortieren: string;
    vorrat: string;
    argument: string;
    leer: string;
    gewaehlt: string;
    slotThese: string;
    frageThese: string;
    slotBegruendung: string;
    frageBegruendung: string;
    slotBeispiel: string;
    frageBeispiel: string;
    seiteFuer: string;
    seiteGegen: string;
    waagePro: string;
    waageContra: string;
    waageGleich: string;
    waageNeigt: string;
    typThese: string;
    typBegruendung: string;
    typBeispiel: string;
    typStoerer: string;
    waehlen: string;
    unbeantwortet: string;
    falschTyp: string;
    falschStoerer: string;
    falschSeite: string;
    falschPaar: string;
    falschWaage: string;
    falschPruefen: string;
    falschSortieren: string;
    falschSortierenDruck: string;
    drohung: string;
    schmeichelei: string;
    versprechen: string;
    alleMachenDas: string;
    behauptungOhneGrund: string;
  }[];
  seed: number;
  checked: boolean;
}>();
const emit = defineEmits<{ answer: [Answer | undefined] }>();

const t = computed(() => props.texte[0]!);
const task = computed(() => generate(props.seed, props));
const titel = computed(() => aufgabenText(task.value, props));

const wahl = ref<Answer>({});
const gewaehlt = ref<string | undefined>(undefined);
watch(
  () => props.seed,
  () => {
    wahl.value = {};
    gewaehlt.value = undefined;
  },
);

function setzen(neu: Answer): void {
  wahl.value = neu;
  const x = task.value;
  const n = x.modus === "stecken" ? SLOTS.length : x.modus === "pruefen" ? 1 : x.karten.length;
  emit("answer", Object.keys(neu).length === n ? { ...neu } : undefined);
}

const textVon = (id: string | undefined) => task.value.karten.find((b) => b.id === id)?.text;
const frei = computed(() => task.value.karten.filter((b) => !Object.values(wahl.value).includes(b.id)));

function slotTippen(slot: Slot): void {
  const neu = { ...wahl.value };
  if (gewaehlt.value !== undefined) {
    neu[slot] = gewaehlt.value;
    gewaehlt.value = undefined;
  } else delete neu[slot];
  setzen(neu);
}

const wurzel = ref<HTMLElement | null>(null);

/** Ablegen über die Knöpfe unter der Karte: Der Fokus geht zum nächsten Baustein, sonst fiele er auf die Seite. */
function ablegenDirekt(slot: Slot): void {
  slotTippen(slot);
  void nextTick(() => wurzel.value?.querySelector<HTMLElement>("button.karte")?.focus());
}

const schale = (seite: string) => task.value.karten.filter((b) => wahl.value[b.argumentId] === seite);
const summe = (seite: string) => schale(seite).reduce((s, b) => s + (b.gewicht ?? 1), 0);
const neigung = computed(() => {
  const pro = summe("pro");
  const contra = summe("contra");
  const vorlage = pro === contra ? t.value.waageGleich : t.value.waageNeigt;
  return fuellen(vorlage, {
    pro: `${t.value.waagePro} ${pro}`,
    contra: `${t.value.waageContra} ${contra}`,
    seite: pro > contra ? t.value.waagePro : t.value.waageContra,
  });
});
const winkel = computed(() => Math.max(-9, Math.min(9, (summe("contra") - summe("pro")) * 4)));
</script>

<template>
  <div ref="wurzel" class="baukasten" @keydown.escape="gewaehlt = undefined">
    <p>{{ titel }}</p>

    <div v-if="task.modus === 'stecken'" class="bau">
      <div role="group" :aria-label="t.argument">
        <p class="kopf">{{ t.argument }}</p>
        <ul>
          <li v-for="s in SLOTS" :key="s">
            <button type="button" class="slot" :class="{ belegt: wahl[s] !== undefined }" @click="slotTippen(s)">
              <strong>{{ slotName(t, s) }}</strong>
              <span class="leise">{{ slotFrage(t, s) }}</span>
              <span>{{ textVon(wahl[s]) ?? t.leer }}</span>
            </button>
          </li>
        </ul>
      </div>
      <div role="group" :aria-label="t.vorrat">
        <p class="kopf">{{ t.vorrat }}</p>
        <ul>
          <li v-for="b in frei" :key="b.id">
            <button
              type="button"
              class="karte"
              :aria-pressed="gewaehlt === b.id"
              @click="gewaehlt = gewaehlt === b.id ? undefined : b.id"
            >
              <span v-if="gewaehlt === b.id" aria-hidden="true">➜ </span>{{ b.text }}
            </button>
            <!-- die Plätze gleich unter der Karte: am Handy muss man nicht hochscrollen -->
            <span v-if="gewaehlt === b.id" class="knoepfe direkt">
              <button v-for="s in SLOTS" :key="s" type="button" class="wahl" @click="ablegenDirekt(s)">
                {{ slotName(t, s) }}
              </button>
            </span>
          </li>
        </ul>
      </div>
    </div>

    <ul v-else-if="task.modus === 'waage'">
      <li v-for="b in task.karten" :key="b.argumentId" class="zeile">
        <span>{{ b.text }}</span>
        <span class="knoepfe" role="group" :aria-label="b.text">
          <button
            v-for="seite in ['pro', 'contra']"
            :key="seite"
            type="button"
            class="wahl"
            :aria-pressed="wahl[b.argumentId] === seite"
            @click="setzen({ ...wahl, [b.argumentId]: seite })"
          >
            <span v-if="wahl[b.argumentId] === seite" aria-hidden="true">➜ </span
            >{{ seite === "pro" ? t.waagePro : t.waageContra }}
          </button>
        </span>
      </li>
    </ul>

    <ul v-else-if="task.modus === 'pruefen'">
      <li v-for="s in SLOTS" :key="s" class="zeile">
        <span
          ><strong>{{ slotName(t, s) }}</strong> ({{ slotFrage(t, s) }}) {{ task.belegt?.[s].text }}</span
        >
        <button type="button" class="wahl" :aria-pressed="wahl['slot'] === s" @click="setzen({ slot: s })">
          <span v-if="wahl['slot'] === s" aria-hidden="true">➜ </span>{{ fuellen(t.waehlen, { slot: slotName(t, s) }) }}
        </button>
      </li>
    </ul>

    <ul v-else>
      <li v-for="b in task.karten" :key="b.id" class="zeile">
        <span>{{ b.text }}</span>
        <span class="knoepfe" role="group" :aria-label="b.text">
          <button
            v-for="typ in task.typen"
            :key="typ"
            type="button"
            class="wahl"
            :aria-pressed="wahl[b.id] === typ"
            @click="setzen({ ...wahl, [b.id]: typ })"
          >
            <span v-if="wahl[b.id] === typ" aria-hidden="true">➜ </span>{{ typName(t, typ) }}
          </button>
        </span>
      </li>
    </ul>

    <div v-if="task.modus === 'waage'" class="waage">
      <div class="balken" aria-hidden="true">
        <div class="stange" :style="{ transform: `rotate(${winkel}deg)` }"></div>
        <div class="fuss"></div>
      </div>
      <div class="schalen">
        <div v-for="seite in ['pro', 'contra']" :key="seite" class="schale">
          <p class="kopf">{{ seite === "pro" ? t.waagePro : t.waageContra }}</p>
          <ul>
            <li v-for="b in schale(seite)" :key="b.argumentId">{{ b.text }}</li>
          </ul>
        </div>
      </div>
      <p class="leise" aria-live="polite">{{ neigung }}</p>
    </div>
  </div>
</template>

<style scoped>
.baukasten ul {
  list-style: none;
  margin: 0;
  padding: 0;
  display: grid;
  gap: 0.5rem;
}

.bau,
.schalen {
  display: grid;
  gap: 0.75rem;
}

@media (min-width: 30rem) {
  .bau,
  .schalen {
    grid-template-columns: 1fr 1fr;
  }
}

.kopf {
  font-weight: 700;
  margin: 0 0 0.4rem;
}

.karte,
.slot,
.wahl {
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

.karte,
.slot {
  width: 100%;
}

.slot {
  display: flex;
  flex-direction: column;
  border: 2px dashed var(--page-border);
}

.slot.belegt {
  border-style: solid;
}

.karte[aria-pressed="true"],
.wahl[aria-pressed="true"] {
  background: var(--page-accent);
  color: var(--page-on-accent);
  border-color: var(--page-accent);
}

.leise {
  color: var(--page-muted);
}

.zeile {
  display: flex;
  flex-wrap: wrap;
  gap: 0.5rem;
  align-items: center;
  justify-content: space-between;
  padding: 0.5rem 0;
  border-bottom: 1px solid var(--page-border);
}

.zeile > span:first-child {
  flex: 1 1 16rem;
}

.knoepfe {
  display: flex;
  flex-wrap: wrap;
  gap: 0.5rem;
}

.direkt {
  margin-top: 0.4rem;
}

.balken {
  position: relative;
  height: 3.5rem;
}

.stange {
  position: absolute;
  left: 10%;
  right: 10%;
  top: 1rem;
  height: 0.4rem;
  border-radius: 0.2rem;
  background: var(--page-text);
}

.fuss {
  position: absolute;
  left: calc(50% - 0.2rem);
  top: 1rem;
  width: 0.4rem;
  height: 2.5rem;
  background: var(--page-text);
}

.schale {
  border: 2px solid var(--page-border);
  border-radius: 0.4rem;
  padding: 0.4rem 0.6rem;
  background: var(--page-surface);
}

.schale ul {
  list-style: disc;
  padding-left: 1.1rem;
}
</style>
