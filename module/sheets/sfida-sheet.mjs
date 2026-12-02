import { SISTEMA, percorso, t, renderizza } from "../config.mjs";
import * as F from "../logic/sfida.mjs";
import { SFIDE_ESEMPIO } from "../data/sfide-esempi.mjs";
import { ConDimensione } from "../apps/dimensione.mjs";

const { HandlebarsApplicationMixin } = foundry.applications.api;
const { ActorSheetV2 } = foundry.applications.sheets;

const LISTE = ["eccezioni", "sventure", "complicazioni", "approfondimenti"];
const NUOVE = {
  eccezioni: () => ({ prova: "", difficolta: "3", pericolo: -1 }),
  sventure: () => ({ testo: "" }),
  complicazioni: () => ({ testo: "" }),
  approfondimenti: () => ({ domanda: "segreti", risposta: "" })
};

/** Manda in chat una richiesta di prova: chi gioca la apre con «Affronta». */
export async function inviaRichiesta(actor, indice) {
  const r = F.richiesta(actor.name, actor.system, indice, t);
  if (!r) return;
  r.etichettaDifficolta = t(`NTE.Difficolta.${r.difficolta}`);
  r.etichettaPericolo = r.pericolo ? t("NTE.Sfida.Esci", { n: r.pericolo }) : t("NTE.Sfida.PerNiente");
  await ChatMessage.create({
    speaker: ChatMessage.getSpeaker(),
    content: await renderizza(percorso("templates/chat/richiesta.hbs"), r),
    flags: { [SISTEMA]: { richiesta: { obiettivo: r.obiettivo, difficolta: r.difficolta, pericolo: r.pericolo, sfida: r.sfida } } }
  });
}

/**
 * Scheda della sfida, per il narratore.
 * Gioco: la sfida come riferimento, con «Usa» su ogni prova. Modifica: i cinque passi del manuale.
 */
export class SfidaSheet extends ConDimensione(HandlebarsApplicationMixin(ActorSheetV2)) {
  _modo = null;

  static DEFAULT_OPTIONS = {
    classes: ["nte", "nte-sfida"],
    position: { width: 680, height: 780 },
    window: { resizable: true },
    form: { submitOnChange: true, closeOnSubmit: false },
    actions: {
      modo: SfidaSheet.#onModo,
      ritratto: SfidaSheet.#onRitratto,
      aggiungi: SfidaSheet.#onAggiungi,
      togli: SfidaSheet.#onTogli,
      usa: SfidaSheet.#onUsa,
      esempio: SfidaSheet.#onEsempio
    }
  };

  static PARTS = {
    scheda: { template: percorso("templates/sfida/scheda.hbs"), scrollable: [".nte-sfida-corpo"] }
  };

  async _prepareContext(options) {
    const ctx = await super._prepareContext(options);
    const actor = this.actor;
    const sys = actor.system;
    if (this._modo === null) this._modo = this.isEditable && F.vuota(sys) ? "modifica" : "gioco";
    const modifica = this.isEditable && this._modo === "modifica";
    const id = this.id;
    const opzioniDifficolta = scelta => F.DIFFICOLTA.map(v => ({ valore: v, etichetta: v === "impossibile" ? t("NTE.Sfida.Impossibile") : t(`NTE.Difficolta.${v}`), scelta: String(scelta) === v }));
    const opzioniPericolo = (scelta, elenco) => elenco.map(v => ({ valore: v, etichetta: v === -1 ? t("NTE.Sfida.PericoloCome") : t(`NTE.Pericolo.${v}`), scelta: Number(scelta) === v }));
    const domanda = k => (F.DOMANDE.includes(k) ? t(`NTE.Sfida.Domanda.${k}`) : "");

    return Object.assign(ctx, {
      actor,
      system: sys,
      idBase: id,
      modifica,
      gioco: !modifica,
      editable: this.isEditable,
      tipi: F.TIPI.map(k => ({ valore: k, etichetta: t(`NTE.Sfida.Tipo.${k}`), scelta: sys.tipo === k })),
      etichettaTipo: t(`NTE.Sfida.Tipo.${sys.tipo}`),
      righe: F.righe(sys, t),
      difficolta: opzioniDifficolta(sys.difficolta),
      pericoli: opzioniPericolo(sys.pericolo, F.PERICOLI),
      eccezioni: (sys.eccezioni || []).map((e, i) => ({
        i,
        prova: e.prova,
        id: `${id}-eccezione-${i}`,
        difficolta: opzioniDifficolta(e.difficolta),
        pericoli: opzioniPericolo(e.pericolo, F.PERICOLI_ECCEZIONE)
      })),
      sventure: (sys.sventure || []).map((v, i) => ({ i, testo: v.testo, id: `${id}-sventura-${i}` })),
      complicazioni: (sys.complicazioni || []).map((v, i) => ({ i, testo: v.testo, id: `${id}-complicazione-${i}` })),
      approfondimenti: (sys.approfondimenti || []).map((a, i) => ({
        i,
        domanda: domanda(a.domanda),
        risposta: a.risposta,
        id: `${id}-approfondimento-${i}`,
        domande: [{ valore: "", etichetta: t("NTE.Sfida.Domanda.nota"), scelta: !a.domanda }]
          .concat(F.DOMANDE.map(k => ({ valore: k, etichetta: t(`NTE.Sfida.Domanda.${k}`), scelta: a.domanda === k })))
      })),
      vuota: F.vuota(sys),
      esempi: SFIDE_ESEMPIO.map(e => ({ id: e.id, nome: e.nome }))
    });
  }

  _attachPartListeners(partId, html, options) {
    super._attachPartListeners(partId, html, options);
    for (const el of html.querySelectorAll("[data-lista]")) {
      el.addEventListener("change", ev => {
        ev.stopPropagation();
        const valore = el.dataset.numero !== undefined ? Number(el.value) : el.value;
        this.#aggiornaVoce(el.dataset.lista, Number(el.dataset.indice), { [el.dataset.chiave]: valore });
      });
    }
  }

  async #aggiornaVoce(lista, i, patch) {
    if (!LISTE.includes(lista)) return;
    const arr = foundry.utils.deepClone(this.actor.system[lista] ?? []);
    if (!arr[i]) return;
    Object.assign(arr[i], patch);
    await this.actor.update({ [`system.${lista}`]: arr });
  }

  static #onModo(event, target) {
    if (!this.isEditable) return;
    this._modo = target.dataset.modo === "modifica" ? "modifica" : "gioco";
    this.render();
  }

  static #onRitratto() {
    if (!(this.isEditable && this._modo === "modifica")) return;
    const FP = foundry.applications?.apps?.FilePicker?.implementation ?? globalThis.FilePicker;
    new FP({ type: "image", current: this.actor.img, callback: path => this.actor.update({ img: path }) }).browse();
  }

  static async #onAggiungi(event, target) {
    const lista = target.dataset.lista;
    if (!this.isEditable || !LISTE.includes(lista)) return;
    const arr = foundry.utils.deepClone(this.actor.system[lista] ?? []);
    arr.push(NUOVE[lista]());
    await this.actor.update({ [`system.${lista}`]: arr });
  }

  static async #onTogli(event, target) {
    const lista = target.dataset.lista;
    if (!this.isEditable || !LISTE.includes(lista)) return;
    const arr = foundry.utils.deepClone(this.actor.system[lista] ?? []);
    arr.splice(Number(target.dataset.indice), 1);
    await this.actor.update({ [`system.${lista}`]: arr });
  }

  static async #onUsa(event, target) {
    const indice = target.dataset.indice === "generale" ? "generale" : Number(target.dataset.indice);
    await inviaRichiesta(this.actor, indice);
  }

  static async #onEsempio(event, target) {
    if (!this.isEditable) return;
    const e = SFIDE_ESEMPIO.find(x => x.id === target.dataset.id);
    if (!e) return;
    this._modo = "gioco";
    await this.actor.update({
      name: e.nome,
      "system.tipo": e.tipo,
      "system.descrizione": e.descrizione,
      "system.difficolta": e.difficolta,
      "system.pericolo": e.pericolo,
      "system.eccezioni": e.eccezioni.map(x => Object.assign({}, x)),
      "system.sventure": e.sventure.map(testo => ({ testo })),
      "system.complicazioni": e.complicazioni.map(testo => ({ testo })),
      "system.approfondimenti": [{ domanda: "", risposta: e.approfondimenti }],
      "system.regole": e.regole
    });
  }
}
