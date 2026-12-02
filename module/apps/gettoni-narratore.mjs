import { SISTEMA, percorso, t } from "../config.mjs";
import { ConDimensione } from "./dimensione.mjs";

const { HandlebarsApplicationMixin, ApplicationV2 } = foundry.applications.api;

const USI = ["sventura", "adrenalina", "confusione", "complica"];

export function leggiVoci() {
  return foundry.utils.deepClone(game.settings.get(SISTEMA, "gettoni")?.voci ?? []);
}

async function scriviVoci(voci) {
  await game.settings.set(SISTEMA, "gettoni", { voci });
}

/** Solo il narratore attivo registra i ● che arrivano dalle prove e dal sacchetto libero. */
export async function registraGettoni(dati) {
  if (!dati?.n || game.users.activeGM?.id !== game.user.id) return;
  const voci = leggiVoci();
  voci.push({
    id: foundry.utils.randomID(),
    n: Math.max(1, Math.floor(dati.n)),
    eroe: String(dati.eroe ?? ""),
    uuid: String(dati.uuid ?? ""),
    motivo: dati.motivo === "rischio" ? "rischio" : "complicazione",
    obiettivo: String(dati.obiettivo ?? ""),
    quando: Date.now()
  });
  await scriviVoci(voci);
}

/** Gettoni del narratore: i ● ricevuti, da spendere sugli eroi o sulla scena. */
export class GettoniNarratore extends ConDimensione(HandlebarsApplicationMixin(ApplicationV2)) {
  static #istanza = null;

  static apri() {
    if (!game.user.isGM) return;
    GettoniNarratore.#istanza ??= new GettoniNarratore();
    return GettoniNarratore.#istanza.render({ force: true });
  }

  static aggiorna() {
    if (GettoniNarratore.#istanza?.rendered) GettoniNarratore.#istanza.render();
  }

  static DEFAULT_OPTIONS = {
    id: "nte-gettoni",
    classes: ["nte", "nte-gettoni"],
    window: { title: "NTE.Gettoni.Titolo", icon: "fa-solid fa-circle" },
    position: { width: 440, height: "auto" },
    actions: {
      usa: GettoniNarratore.#onUsa,
      aggiungi: GettoniNarratore.#onAggiungi,
      togli: GettoniNarratore.#onTogli
    }
  };

  static PARTS = {
    corpo: { template: percorso("templates/apps/gettoni.hbs") }
  };

  async _prepareContext(options) {
    const ctx = await super._prepareContext(options);
    const voci = leggiVoci();
    return Object.assign(ctx, {
      totale: voci.reduce((n, v) => n + v.n, 0),
      voci: voci.slice().reverse().map(v => ({
        id: v.id,
        n: v.n,
        palline: Array.from({ length: v.n }),
        titolo: v.obiettivo ? `${v.eroe} · ${v.obiettivo}` : v.eroe,
        motivo: t(`NTE.Gettoni.Motivo.${v.motivo}`),
        conEroe: !!v.uuid,
        usi: USI.filter(u => u === "complica" || v.uuid).map(u => ({ uso: u, etichetta: t(`NTE.Gettoni.Uso.${u}`) }))
      }))
    });
  }

  static async #onUsa(event, target) {
    const { id, uso } = target.dataset;
    if (!USI.includes(uso)) return;
    const voci = leggiVoci();
    const v = voci.find(x => x.id === id);
    if (!v) return;
    if (uso !== "complica" && v.uuid) {
      const actor = await fromUuid(v.uuid);
      if (actor) {
        if (uso === "sventura") await actor.update({ "system.sventure": [...foundry.utils.deepClone(actor.system.sventure ?? []), { nome: "", gettoni: 1 }] });
        else await actor.update({ [`system.${uso}`]: true });
      }
    }
    v.n -= 1;
    await scriviVoci(voci.filter(x => x.n > 0));
  }

  static async #onAggiungi() {
    const voci = leggiVoci();
    voci.push({ id: foundry.utils.randomID(), n: 1, eroe: t("NTE.Gettoni.AMano"), uuid: "", motivo: "complicazione", obiettivo: "", quando: Date.now() });
    await scriviVoci(voci);
  }

  static async #onTogli(event, target) {
    await scriviVoci(leggiVoci().filter(x => x.id !== target.dataset.id));
  }
}
