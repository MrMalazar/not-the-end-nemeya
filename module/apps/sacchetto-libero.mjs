import { SISTEMA, percorso, t, renderizza } from "../config.mjs";
import * as S from "../logic/sacchetto.mjs";
import { ConDimensione } from "./dimensione.mjs";

const { HandlebarsApplicationMixin, ApplicationV2 } = foundry.applications.api;

const caso = () => (CONFIG.Dice?.randomUniform?.() ?? Math.random());
const VISIBILITA = ["tutti", "narratore", "io"];

/** Sacchetto libero: estrazione a mano, staccata dalla scheda, con il rischio del manuale. */
export class SacchettoLibero extends ConDimensione(HandlebarsApplicationMixin(ApplicationV2)) {
  static #istanza = null;

  static apri() {
    SacchettoLibero.#istanza ??= new SacchettoLibero();
    return SacchettoLibero.#istanza.render({ force: true });
  }

  s = { bianchi: 3, neri: 2, quanti: 1, vis: "tutti", etichetta: "", primi: [], extra: [], resto: [] };

  static DEFAULT_OPTIONS = {
    id: "nte-sacchetto",
    classes: ["nte", "nte-sacchetto"],
    window: { title: "NTE.Sacchetto.Titolo", icon: "fa-solid fa-circle-half-stroke" },
    position: { width: 460, height: "auto" },
    actions: {
      conta: SacchettoLibero.#onConta,
      quanti: SacchettoLibero.#onQuanti,
      vis: SacchettoLibero.#onVis,
      estrai: SacchettoLibero.#onEstrai,
      rischia: SacchettoLibero.#onRischia,
      rimetti: SacchettoLibero.#onRimetti
    }
  };

  static PARTS = {
    corpo: { template: percorso("templates/apps/sacchetto.hbs") }
  };

  async _prepareContext(options) {
    const ctx = await super._prepareContext(options);
    const s = this.s;
    const totale = s.bianchi + s.neri;
    const massimo = S.massimoPrima(totale);
    s.quanti = Math.min(s.quanti, massimo);
    const tutti = [...s.primi, ...s.extra];
    const c = S.conta(tutti);
    return Object.assign(ctx, {
      s,
      colori: [
        { chiave: "bianchi", etichetta: t("NTE.Sacchetto.Bianchi"), valore: s.bianchi, segno: "○" },
        { chiave: "neri", etichetta: t("NTE.Sacchetto.Neri"), valore: s.neri, segno: "●" }
      ],
      quanti: [1, 2, 3, 4].map(n => ({ n, scelto: n === s.quanti, disabilitato: n > massimo })),
      visibilita: VISIBILITA.map(v => ({ valore: v, etichetta: t(`NTE.Sacchetto.Vis.${v}`), scelta: v === s.vis })),
      puoEstrarre: totale > 0 && !s.primi.length,
      estratto: s.primi.length > 0,
      gettoni: tutti.map((g, k) => ({ bianco: g === S.BIANCO, rischio: k >= s.primi.length, primoRischio: k === s.primi.length && s.extra.length > 0 })),
      conta: c,
      rischiato: s.extra.length > 0,
      puoRischiare: S.puoRischiare(s.primi, s.resto, s.extra.length > 0),
      quantiRischio: S.quantiRischio(s.primi),
      rischioBloccato: s.primi.length > 0 && !s.extra.length && s.resto.length < S.quantiRischio(s.primi),
      lineaNarratore: s.extra.length && c.neri ? t("NTE.Sacchetto.AlNarratore", { n: c.neri }) : ""
    });
  }

  async _onRender(context, options) {
    await super._onRender(context, options);
    const input = this.element.querySelector("[name=etichetta]");
    input?.addEventListener("input", () => { this.s.etichetta = input.value; });
  }

  async #messaggio(tipo) {
    const s = this.s;
    const tutti = [...s.primi, ...s.extra];
    const c = S.conta(tutti);
    const rischio = tipo === "rischio";
    const dati = {
      etichetta: s.etichetta.trim(),
      intro: t("NTE.Sacchetto.Chat", { b: s.bianchi, n: s.neri }),
      primi: s.primi.map(g => (g === S.BIANCO ? "○" : "●")).join(" "),
      extra: s.extra.map(g => (g === S.BIANCO ? "○" : "●")).join(" "),
      rischio,
      conta: c,
      alNarratore: rischio ? c.neri : 0
    };
    const data = { speaker: ChatMessage.getSpeaker(), content: await renderizza(percorso("templates/chat/sacchetto.hbs"), dati) };
    if (s.vis === "narratore") data.whisper = [...new Set([...ChatMessage.getWhisperRecipients("GM").map(u => u.id), game.user.id])];
    else if (s.vis === "io") data.whisper = [game.user.id];
    if (rischio && c.neri) data.flags = { [SISTEMA]: { alNarratore: { n: c.neri, eroe: game.user.name, uuid: "", motivo: "rischio", obiettivo: dati.etichetta } } };
    return ChatMessage.create(data);
  }

  static #onConta(event, target) {
    const k = target.dataset.chiave;
    if (!["bianchi", "neri"].includes(k)) return;
    this.s[k] = Math.max(0, Math.min(20, this.s[k] + Number(target.dataset.delta || 0)));
    Object.assign(this.s, { primi: [], extra: [], resto: [] });
    this.render();
  }

  static #onQuanti(event, target) {
    this.s.quanti = Number(target.dataset.n) || 1;
    this.render();
  }

  static #onVis(event, target) {
    if (VISIBILITA.includes(target.dataset.vis)) this.s.vis = target.dataset.vis;
    this.render();
  }

  static async #onEstrai() {
    const s = this.s;
    const totale = s.bianchi + s.neri;
    if (!totale || s.primi.length) return;
    const quanti = Math.min(s.quanti, S.massimoPrima(totale));
    const { estratti, resto } = S.estrai(S.riempi(s.bianchi, s.neri), quanti, caso);
    Object.assign(s, { primi: estratti, extra: [], resto });
    this.render();
    await this.#messaggio("prima");
  }

  static async #onRischia() {
    const s = this.s;
    if (!S.puoRischiare(s.primi, s.resto, s.extra.length > 0)) return;
    const { estratti, resto } = S.estrai(s.resto, S.quantiRischio(s.primi), caso);
    Object.assign(s, { extra: estratti, resto });
    this.render();
    await this.#messaggio("rischio");
  }

  static #onRimetti() {
    Object.assign(this.s, { primi: [], extra: [], resto: [] });
    this.render();
  }
}
