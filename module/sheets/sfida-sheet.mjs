import { percorso, t } from "../config.mjs";
import * as F from "../logic/sfida.mjs";
import { sfideRaccolte } from "../data/carica.mjs";
import { mandaRichiesta } from "../apps/richiesta.mjs";
import { LibreriaSfide } from "../apps/libreria-sfide.mjs";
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

/** Manda in chat una richiesta di prova dalla scheda di una sfida. */
export async function inviaRichiesta(actor, indice) {
  return mandaRichiesta(F.richiesta(actor.name, actor.system, indice, t));
}

/**
 * Scheda della sfida, per il narratore.
 * Gioco: la sfida come riferimento, con «Usa» su ogni prova.
 * Modifica: la creazione guidata, un passo alla volta (le cinque domande del manuale), con esempi
 * presi dalle sfide raccolte dello stesso tipo e il bottone per sceglierne una intera dalla libreria.
 */
export class SfidaSheet extends ConDimensione(HandlebarsApplicationMixin(ActorSheetV2)) {
  _modo = null;
  _passo = 0;

  static DEFAULT_OPTIONS = {
    classes: ["nte", "nte-sfida"],
    position: { width: 720, height: 800 },
    window: { resizable: true },
    form: { submitOnChange: true, closeOnSubmit: false },
    actions: {
      modo: SfidaSheet.#onModo,
      ritratto: SfidaSheet.#onRitratto,
      aggiungi: SfidaSheet.#onAggiungi,
      togli: SfidaSheet.#onTogli,
      usa: SfidaSheet.#onUsa,
      passo: SfidaSheet.#onPasso,
      avanti: SfidaSheet.#onAvanti,
      indietro: SfidaSheet.#onIndietro,
      tipo: SfidaSheet.#onTipo,
      difficolta: SfidaSheet.#onDifficolta,
      pericolo: SfidaSheet.#onPericolo,
      metti: SfidaSheet.#onMetti,
      domanda: SfidaSheet.#onDomanda,
      libreria: SfidaSheet.#onLibreria
    }
  };

  static PARTS = {
    scheda: { template: percorso("templates/sfida/scheda.hbs"), scrollable: [".nte-sfida-corpo"] }
  };

  /** Dopo una copia dalla libreria la scheda torna in Gioco. */
  _daLibreria() {
    this._modo = "gioco";
  }

  async _prepareContext(options) {
    const ctx = await super._prepareContext(options);
    const actor = this.actor;
    const sys = actor.system;
    if (this._modo === null) this._modo = this.isEditable && F.vuota(sys) ? "modifica" : "gioco";
    const modifica = this.isEditable && this._modo === "modifica";
    const id = this.id;
    const opzioniDifficolta = (scelta, elenco = F.DIFFICOLTA) => elenco.map(v => ({
      valore: v,
      etichetta: v === "impossibile" ? t("NTE.Sfida.Impossibile") : (v === "come" ? t("NTE.Sfida.DifficoltaCome") : t(`NTE.Difficolta.${v}`)),
      scelta: String(scelta) === v
    }));
    const opzioniPericolo = (scelta, elenco) => elenco.map(v => ({ valore: v, etichetta: v === -1 ? t("NTE.Sfida.PericoloCome") : t(`NTE.Pericolo.${v}`), scelta: Number(scelta) === v }));
    const domanda = k => (F.DOMANDE.includes(k) ? t(`NTE.Sfida.Domanda.${k}`) : "");
    const righe = F.righe(sys, t);

    Object.assign(ctx, {
      actor,
      system: sys,
      idBase: id,
      modifica,
      gioco: !modifica,
      editable: this.isEditable,
      isGM: game.user.isGM,
      iconaTipo: F.ICONE_TIPO[sys.tipo] ?? F.ICONE_TIPO.persona,
      etichettaTipo: t(`NTE.Sfida.Tipo.${sys.tipo}`),
      righe,
      generale: righe[0],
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
      approfondimentiPieni: (sys.approfondimenti || []).filter(a => String(a.risposta || "").trim()).map(a => ({ domanda: domanda(a.domanda), risposta: a.risposta })),
      vuota: F.vuota(sys)
    });
    if (modifica) Object.assign(ctx, await this.#contestoPassi(sys, opzioniDifficolta, opzioniPericolo));
    return ctx;
  }

  async #contestoPassi(sys, opzioniDifficolta, opzioniPericolo) {
    const SFIDE = await sfideRaccolte();
    this._passo = Math.max(0, Math.min(F.PASSI.length - 1, this._passo));
    const chiave = F.PASSI[this._passo];
    const fatto = {
      chi: !!String(sys.descrizione || "").trim(),
      difficolta: true,
      eccezioni: (sys.eccezioni || []).some(e => String(e.prova || "").trim()),
      sventure: (sys.sventure || []).some(e => String(e.testo || "").trim()),
      complicazioni: (sys.complicazioni || []).some(e => String(e.testo || "").trim()),
      approfondimenti: (sys.approfondimenti || []).some(e => String(e.risposta || "").trim()),
      regole: !!String(sys.regole || "").trim()
    };
    const giaUsate = new Set([].concat(
      (sys.eccezioni || []).map(e => String(e.prova).toLowerCase()),
      (sys.sventure || []).map(e => String(e.testo).toLowerCase()),
      (sys.complicazioni || []).map(e => String(e.testo).toLowerCase())
    ));
    const esempi = F.esempiPasso(SFIDE, sys.tipo, chiave, chiave === "chi" || chiave === "regole" ? 3 : 12).map((e, k) => Object.assign(e, {
      k,
      usato: giaUsate.has(String(e.testo).toLowerCase()),
      eredita: Number(e.pericolo) === -1,
      valori: e.difficolta ? F.riga({ indice: k, prova: e.testo, difficolta: e.difficolta, pericolo: e.pericolo, generale: e.pericolo === -1 ? 0 : e.pericolo, generaleDifficolta: "3" }, t) : null
    }));
    const generale = F.riga({ indice: "generale", prova: "", difficolta: sys.difficolta, pericolo: sys.pericolo, generale: sys.pericolo, generaleDifficolta: sys.difficolta }, t);
    return {
      passo: this._passo,
      passoN: this._passo + 1,
      passiTot: F.PASSI.length,
      chiave,
      ["passo_" + chiave]: true,
      passi: F.PASSI.map((k, i) => ({ i, n: i + 1, k, etichetta: t(`NTE.Sfida.Passo.${k}.Breve`), attivo: i === this._passo, fatto: fatto[k], facoltativo: i >= 2 })),
      testiPasso: {
        titolo: t(`NTE.Sfida.Passo.${chiave}.Titolo`),
        aiuto: t(`NTE.Sfida.Passo.${chiave}.Aiuto`),
        facoltativo: this._passo >= 2
      },
      primo: this._passo === 0,
      ultimo: this._passo === F.PASSI.length - 1,
      tipi: F.TIPI.map(k => ({ valore: k, etichetta: t(`NTE.Sfida.Tipo.${k}`), icona: F.ICONE_TIPO[k], scelta: sys.tipo === k })),
      sceltaDifficolta: F.DIFFICOLTA.map(v => ({ valore: v, n: v === "impossibile" ? "" : v, impossibile: v === "impossibile", etichetta: v === "impossibile" ? t("NTE.Sfida.Impossibile") : t(`NTE.DifficoltaBreve.${v}`), scelta: String(sys.difficolta) === v })),
      sceltaPericolo: F.PERICOLI.map(v => ({ valore: v, classe: F.classePericolo(v), etichetta: t(`NTE.PericoloBreve.${v}`), sotto: v ? t("NTE.Sfida.EsciBreve", { n: v }) : t("NTE.Sfida.Sicura"), scelta: Number(sys.pericolo) === v })),
      formula: generale.impossibile ? t("NTE.Sfida.FormulaImpossibile") : t(Number(sys.pericolo) ? "NTE.Sfida.Formula" : "NTE.Sfida.FormulaSicura", { d: t(`NTE.DifficoltaParola.${sys.difficolta}`), n: sys.difficolta, p: sys.pericolo }),
      eccezioni: (sys.eccezioni || []).map((e, i) => ({
        i,
        prova: e.prova,
        id: `${this.id}-eccezione-${i}`,
        difficolta: opzioniDifficolta(e.difficolta, F.DIFFICOLTA_ECCEZIONE),
        pericoli: opzioniPericolo(e.pericolo, F.PERICOLI_ECCEZIONE)
      })),
      domandeLibere: F.DOMANDE.filter(k => !(sys.approfondimenti || []).some(a => a.domanda === k)).map(k => ({ k, testo: t(`NTE.Sfida.Domanda.${k}`) })),
      esempi,
      esempiCitazioni: chiave === "chi" || chiave === "regole",
      esempiValori: chiave === "eccezioni" || chiave === "difficolta",
      esempiMettibili: ["eccezioni", "sventure", "complicazioni"].includes(chiave)
    };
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

  static #onPasso(event, target) {
    this._passo = Number(target.dataset.passo) || 0;
    this.render();
  }

  static #onAvanti() {
    if (this._passo >= F.PASSI.length - 1) {
      this._modo = "gioco";
      this._passo = 0;
    } else this._passo++;
    this.render();
  }

  static #onIndietro() {
    this._passo = Math.max(0, this._passo - 1);
    this.render();
  }

  static async #onTipo(event, target) {
    if (!this.isEditable || !F.TIPI.includes(target.dataset.tipo)) return;
    await this.actor.update({ "system.tipo": target.dataset.tipo });
  }

  static async #onDifficolta(event, target) {
    if (!this.isEditable || !F.DIFFICOLTA.includes(target.dataset.valore)) return;
    await this.actor.update({ "system.difficolta": target.dataset.valore });
  }

  static async #onPericolo(event, target) {
    const v = Number(target.dataset.valore);
    if (!this.isEditable || !F.PERICOLI.includes(v)) return;
    await this.actor.update({ "system.pericolo": v });
  }

  /** Un esempio della libreria diventa una voce della lista del passo (eccezioni, sventure, complicazioni). */
  static async #onMetti(event, target) {
    if (!this.isEditable) return;
    const chiave = F.PASSI[this._passo];
    if (!["eccezioni", "sventure", "complicazioni"].includes(chiave)) return;
    const SFIDE = await sfideRaccolte();
    const e = F.esempiPasso(SFIDE, this.actor.system.tipo, chiave, 12)[Number(target.dataset.k)];
    if (!e) return;
    const arr = foundry.utils.deepClone(this.actor.system[chiave] ?? []);
    // Una riga vuota lasciata da «Aggiungi» viene riempita invece di aggiungerne un'altra.
    const vuota = arr.findIndex(x => !String(chiave === "eccezioni" ? x.prova : x.testo).trim());
    const voce = chiave === "eccezioni" ? { prova: e.testo, difficolta: e.difficolta, pericolo: e.pericolo } : { testo: e.testo };
    if (vuota >= 0) arr[vuota] = voce;
    else arr.push(voce);
    await this.actor.update({ [`system.${chiave}`]: arr });
  }

  static async #onDomanda(event, target) {
    if (!this.isEditable) return;
    const k = target.dataset.domanda;
    if (k && !F.DOMANDE.includes(k)) return;
    const arr = foundry.utils.deepClone(this.actor.system.approfondimenti ?? []);
    arr.push({ domanda: k || "", risposta: "" });
    await this.actor.update({ "system.approfondimenti": arr });
  }

  static #onLibreria() {
    LibreriaSfide.apri({ destinazione: this.actor });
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
}
