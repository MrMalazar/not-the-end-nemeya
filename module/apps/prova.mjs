import { SISTEMA, NTE, percorso, t, renderizza } from "../config.mjs";
import * as A from "../logic/alveare.mjs";
import * as S from "../logic/sacchetto.mjs";
import { ConDimensione } from "./dimensione.mjs";

const { HandlebarsApplicationMixin, ApplicationV2 } = foundry.applications.api;

const caso = () => (CONFIG.Dice?.randomUniform?.() ?? Math.random());

/**
 * Finestra della prova (passi del capitolo «Le prove»):
 * descrivi l'obiettivo, componi il sacchetto, estrai da 1 a 4, decidi se rischiare, spendi i gettoni.
 */
export class ProvaApp extends ConDimensione(HandlebarsApplicationMixin(ApplicationV2)) {
  static #aperte = new Map();

  static perAttore(actor) {
    let app = ProvaApp.#aperte.get(actor.uuid);
    if (!app) {
      app = new ProvaApp(actor);
      ProvaApp.#aperte.set(actor.uuid, app);
    }
    return app;
  }

  static aperta(actor) {
    const app = ProvaApp.#aperte.get(actor.uuid);
    return app?.rendered ? app : null;
  }

  constructor(actor, options = {}) {
    super(Object.assign({}, options, { id: `nte-prova-${actor.uuid.replace(/[^\w-]/g, "-")}` }));
    this.actor = actor;
    this.nuova();
  }

  static DEFAULT_OPTIONS = {
    classes: ["nte", "nte-prova"],
    window: { icon: "fa-solid fa-circle-half-stroke", resizable: true },
    position: { width: 760, height: "auto" },
    actions: {
      tratto: ProvaApp.#onTratto,
      voce: ProvaApp.#onVoce,
      contatore: ProvaApp.#onContatore,
      estrai: ProvaApp.#onEstrai,
      confermaEstrai: ProvaApp.#onConfermaEstrai,
      rischia: ProvaApp.#onRischia,
      chiudi: ProvaApp.#onChiudi,
      nuova: ProvaApp.#onNuova
    }
  };

  static PARTS = {
    corpo: { template: percorso("templates/apps/prova.hbs") }
  };

  get title() {
    return `${t("NTE.Prova.Titolo")} · ${this.actor.name}`;
  }

  get chiusa() {
    return this.s.fase === "chiusa";
  }

  nuova() {
    this.s = {
      fase: "componi",
      obiettivo: "",
      difficolta: 3,
      pericolo: 0,
      cruciale: false,
      quanti: null,
      tratti: new Set(),
      sventure: new Set(),
      cicatrici: new Set(),
      aiuti: 0,
      ostacoli: 0,
      gruppo: false,
      partecipanti: 0,
      intralci: 0,
      aiutoConfuso: false,
      adrenalina: false,
      confusione: false,
      composizione: null,
      trattiUsati: [],
      cicatriciInGioco: 0,
      primi: [],
      extra: [],
      resto: [],
      rischiato: false,
      usiBianchi: [],
      usiNeri: [],
      riepilogo: null
    };
  }

  /** Dalla scheda in modo Gioco: un clic su un tratto lo mette o lo toglie dalla prova. */
  alternaTratto(i) {
    if (this.s.fase === "chiusa") this.nuova();
    if (this.s.fase === "componi") {
      if (this.s.tratti.has(i)) this.s.tratti.delete(i);
      else this.s.tratti.add(i);
    }
    this.render({ force: true });
    this.#aggiornaScheda();
  }

  /** Dalla richiesta del narratore in chat: obiettivo, difficoltà e pericolo già compilati. */
  impostaRichiesta(r) {
    if (this.s.fase !== "componi") this.nuova();
    const d = Number(r?.difficolta);
    const p = Number(r?.pericolo);
    Object.assign(this.s, {
      obiettivo: String(r?.obiettivo ?? ""),
      difficolta: NTE.difficolta.includes(d) ? d : 3,
      pericolo: NTE.pericoli.includes(p) ? p : 0
    });
    this.render({ force: true });
    this.#aggiornaScheda();
  }

  trattiInGioco() {
    return this.s.fase === "chiusa" ? new Set() : this.s.tratti;
  }

  #aggiornaScheda() {
    const sheet = this.actor.sheet;
    if (sheet?.rendered) sheet.render();
  }

  async _onClose(options) {
    await super._onClose(options);
    this.#aggiornaScheda();
  }

  /* -------------------------------------------- */

  #parametri() {
    const sys = this.actor.system;
    const alv = A.normalizza(sys.alveare);
    const s = this.s;
    const tratti = [...s.tratti].filter(i => alv[i]?.testo);
    return {
      alv,
      tratti: tratti.length,
      rafforzati: tratti.filter(i => alv[i].rafforzato).length,
      difficolta: s.difficolta,
      sventure: [...s.sventure].reduce((n, i) => n + (sys.sventure?.[i]?.gettoni || 0), 0),
      cicatrici: [...s.cicatrici].filter(i => sys.cicatrici?.[i]).length,
      aiuti: s.aiuti,
      ostacoli: s.ostacoli,
      partecipanti: s.gruppo ? s.partecipanti : 0,
      intralci: s.gruppo ? s.intralci : 0,
      confusione: !!sys.confusione,
      aiutoConfuso: s.aiutoConfuso
    };
  }

  async _prepareContext(options) {
    const ctx = await super._prepareContext(options);
    const actor = this.actor;
    const sys = actor.system;
    const s = this.s;
    const p = this.#parametri();
    const alv = p.alv;
    const componi = s.fase === "componi";
    const mano = s.fase === "mano";

    const gruppi = ["archetipo", "qualita", "abilita"].map(tipo => ({
      etichetta: t(tipo === "archetipo" ? "NTE.Tipo.archetipo" : `NTE.Tipo.${tipo}Plurale`),
      tratti: alv.map((e, i) => ({ e, i }))
        .filter(x => x.e.testo && A.tipoDi(x.i) === tipo)
        .map(x => ({ i: x.i, testo: x.e.testo, rafforzato: x.e.rafforzato, scelto: s.tratti.has(x.i) }))
    })).filter(g => g.tratti.length);

    const sventure = (sys.sventure || []).map((v, i) => ({ i, nome: v.nome, gettoni: v.gettoni, scelta: s.sventure.has(i) }))
      .filter(v => String(v.nome).trim());
    const cicatrici = (sys.cicatrici || []).map((c, i) => ({ i, nome: c.nome, scelta: s.cicatrici.has(i) }))
      .filter(c => String(c.nome).trim());

    const casuali = (p.confusione ? p.tratti : 0) + (p.confusione && p.aiutoConfuso ? p.aiuti : 0);
    const bianchi = (p.confusione ? 0 : p.tratti) + p.rafforzati + (p.confusione && p.aiutoConfuso ? 0 : p.aiuti) + p.partecipanti;
    const neri = p.difficolta + p.sventure + p.cicatrici + p.ostacoli + p.intralci;
    const totale = bianchi + neri + casuali;

    const righe = [];
    const riga = (chiave, valore) => righe.push({ etichetta: t(`NTE.Prova.Riga.${chiave}`), valore });
    if (p.tratti) riga("Tratti", p.confusione ? t("NTE.Prova.ACaso", { n: p.tratti }) : `${p.tratti} ○`);
    if (p.rafforzati) riga("Rafforzati", `${p.rafforzati} ○`);
    riga("Difficolta", `${p.difficolta} ●`);
    if (p.sventure) riga("Sventure", `${p.sventure} ●`);
    if (p.cicatrici) riga("Cicatrici", `${p.cicatrici} ●`);
    if (p.aiuti) riga("Aiuti", p.confusione && p.aiutoConfuso ? t("NTE.Prova.ACaso", { n: p.aiuti }) : `${p.aiuti} ○`);
    if (p.ostacoli) riga("Ostacoli", `${p.ostacoli} ●`);
    if (p.partecipanti) riga("Partecipanti", `${p.partecipanti} ○`);
    if (p.intralci) riga("Intralci", `${p.intralci} ●`);

    // Un bottone per ogni numero di gettoni: di serie si estrae con un clic.
    // Con l'opzione «Conferma prima di estrarre» il clic sceglie il numero e si estrae con il bottone sotto.
    // Con l'adrenalina resta solo il numero obbligato.
    const massimo = S.massimoPrima(totale);
    const forzato = componi && sys.adrenalina ? Math.min(4, Math.max(1, totale)) : null;
    const conferma = !!game.settings.get(SISTEMA, "confermaEstrazione");
    if (s.quanti !== null && (s.quanti > massimo || totale <= 0)) s.quanti = null;
    const scelto = forzato ?? s.quanti;
    const probabilita = game.settings.get(SISTEMA, "probabilita") && !casuali && totale > 0;
    const estrazioni = [1, 2, 3, 4].map(n => {
      const disabilitato = totale <= 0 || (forzato !== null ? n !== forzato : n > massimo);
      const pb = probabilita && !disabilitato ? Math.round(S.probAlmenoUnBianco(bianchi, neri, n) * 100) : null;
      const pu = pb !== null && s.pericolo ? Math.round(S.probUscita(bianchi, neri, n, s.pericolo, p.cicatrici) * 100) : null;
      return {
        n,
        disabilitato,
        scelto: conferma && !disabilitato && scelto === n,
        etichetta: t(conferma ? "NTE.Prova.ScegliN" : "NTE.Prova.Estrai", { n }),
        prob: pb !== null ? `${pb}%` : "",
        suggerimento: pb !== null ? [t("NTE.Prova.ProbBianco", { p: pb }), pu !== null ? t("NTE.Prova.ProbUscita", { p: pu }) : ""].filter(Boolean).join(" · ") : ""
      };
    });

    Object.assign(ctx, {
      eroe: actor.name,
      componi,
      mano,
      chiusa: s.fase === "chiusa",
      s,
      difficolta: NTE.difficolta.map(v => ({ valore: v, etichetta: t(`NTE.Difficolta.${v}`), scelta: v === s.difficolta })),
      pericoli: NTE.pericoli.map(v => ({ valore: v, etichetta: t(`NTE.Pericolo.${v}`), scelta: v === s.pericolo })),
      gruppi,
      nessunTratto: !gruppi.length,
      suggerimento: gruppi.length > 0 && s.tratti.size === 0,
      sventure,
      cicatrici,
      adrenalina: componi ? sys.adrenalina : s.adrenalina,
      confusione: componi ? sys.confusione : s.confusione,
      righe,
      bianchi,
      neri,
      casuali,
      totale,
      estrazioni,
      conferma,
      confermaPronta: conferma && totale > 0 && !!scelto,
      etichettaConferma: scelto ? t("NTE.Prova.Estrai", { n: scelto }) : t("NTE.Prova.EstraiScegli"),
      contatori: [
        { chiave: "aiuti", etichetta: t("NTE.Prova.Aiuti"), valore: s.aiuti, segno: "○" },
        { chiave: "ostacoli", etichetta: t("NTE.Prova.Ostacoli"), valore: s.ostacoli, segno: "●" }
      ],
      contatoriGruppo: [
        { chiave: "partecipanti", etichetta: t("NTE.Prova.Partecipanti"), valore: s.partecipanti, segno: "○" },
        { chiave: "intralci", etichetta: t("NTE.Prova.Intralci"), valore: s.intralci, segno: "●" }
      ]
    });
    if (mano) Object.assign(ctx, this.#contestoMano(alv));
    if (s.fase === "chiusa") ctx.riepilogo = s.riepilogo;
    return ctx;
  }

  #esito(alv) {
    const s = this.s;
    const tutti = [...s.primi, ...s.extra];
    const c = S.conta(tutti);
    const ignorati = Math.min(c.neri, s.cicatriciInGioco);
    const neriEff = c.neri - ignorati;
    return {
      c,
      ignorati,
      neriEff,
      riuscita: c.bianchi >= 1,
      esce: S.esceDiScena(neriEff, s.pericolo),
      bianchiExtra: Math.max(0, c.bianchi - 1),
      note: this.#note(c)
    };
  }

  #note(c) {
    const s = this.s;
    const note = [];
    if (s.aiuti && c.neri) note.push(t("NTE.Prova.Nota.Aiuto"));
    if (s.ostacoli && c.bianchi) note.push(t("NTE.Prova.Nota.Ostacolo"));
    if (s.gruppo && (s.partecipanti + s.intralci) && c.neri) note.push(t("NTE.Prova.Nota.GruppoNero"));
    if (s.gruppo && c.bianchi) note.push(t("NTE.Prova.Nota.GruppoRiuscita"));
    return note;
  }

  #contestoMano(alv) {
    const s = this.s;
    const e = this.#esito(alv);
    s.usiBianchi = Array.from({ length: e.bianchiExtra }, (_, k) => s.usiBianchi[k] ?? "migliora");
    s.usiNeri = s.rischiato ? [] : Array.from({ length: e.neriEff }, (_, k) => s.usiNeri[k] ?? "complica");

    // Ogni tratto ospita al massimo 1 ○: niente doppioni tra le scelte.
    const visti = new Set();
    s.usiBianchi = s.usiBianchi.map(u => {
      if (!u.startsWith("rafforza:")) return u;
      if (visti.has(u)) return "migliora";
      visti.add(u);
      return u;
    });
    let adr = false, con = false;
    s.usiNeri = s.usiNeri.map(u => {
      if (u === "adrenalina") { if (adr) return "complica"; adr = true; }
      if (u === "confusione") { if (con) return "complica"; con = true; }
      return u;
    });

    const usati = s.trattiUsati.filter(i => alv[i]?.testo);
    const opzioniBianco = k => [{ valore: "migliora", etichetta: t("NTE.Prova.Uso.Migliora"), scelto: s.usiBianchi[k] === "migliora" }]
      .concat(usati.filter(i => s.usiBianchi[k] === `rafforza:${i}` || !s.usiBianchi.includes(`rafforza:${i}`))
        .map(i => ({ valore: `rafforza:${i}`, etichetta: t("NTE.Prova.Uso.Rafforza", { tratto: alv[i].testo }), scelto: s.usiBianchi[k] === `rafforza:${i}` })));
    const opzioniNero = k => ["complica", "sventura", "adrenalina", "confusione"]
      .filter(v => !["adrenalina", "confusione"].includes(v) || s.usiNeri[k] === v || !s.usiNeri.includes(v))
      .map(v => ({ valore: v, etichetta: t(`NTE.Prova.Uso.${v}`), scelto: s.usiNeri[k] === v }));

    return {
      gettoni: [...s.primi, ...s.extra].map((g, k) => ({ bianco: g === S.BIANCO, rischio: k >= s.primi.length, primoRischio: k === s.primi.length && s.extra.length > 0 })),
      esito: e,
      usiBianchi: s.usiBianchi.map((u, k) => ({ k, opzioni: opzioniBianco(k) })),
      usiNeri: s.usiNeri.map((u, k) => ({ k, opzioni: opzioniNero(k) })),
      puoRischiare: S.puoRischiare(s.primi, s.resto, s.rischiato),
      quantiRischio: S.quantiRischio(s.primi),
      rischioBloccato: !s.rischiato && s.resto.length < S.quantiRischio(s.primi)
    };
  }

  async _onRender(context, options) {
    await super._onRender(context, options);
    const el = this.element;
    const s = this.s;
    const leggi = (sel, fn, ridisegna = false) => {
      const input = el.querySelector(sel);
      if (!input) return;
      input.addEventListener(input.type === "text" ? "input" : "change", () => {
        fn(input);
        if (ridisegna) this.render();
      });
    };
    leggi("[name=obiettivo]", i => { s.obiettivo = i.value; });
    leggi("[name=difficolta]", i => { s.difficolta = Number(i.value); }, true);
    leggi("[name=pericolo]", i => { s.pericolo = Number(i.value); }, true);
    leggi("[name=cruciale]", i => { s.cruciale = i.checked; });
    leggi("[name=gruppo]", i => { s.gruppo = i.checked; }, true);
    leggi("[name=aiutoConfuso]", i => { s.aiutoConfuso = i.checked; }, true);
    for (const sel of el.querySelectorAll("[data-uso-bianco]")) {
      sel.addEventListener("change", () => { s.usiBianchi[Number(sel.dataset.usoBianco)] = sel.value; this.render(); });
    }
    for (const sel of el.querySelectorAll("[data-uso-nero]")) {
      sel.addEventListener("change", () => { s.usiNeri[Number(sel.dataset.usoNero)] = sel.value; this.render(); });
    }
  }

  /* -------------------------------------------- */

  static #onTratto(event, target) {
    if (this.s.fase !== "componi") return;
    const i = Number(target.dataset.indice);
    if (this.s.tratti.has(i)) this.s.tratti.delete(i);
    else this.s.tratti.add(i);
    this.render();
    this.#aggiornaScheda();
  }

  static #onVoce(event, target) {
    if (this.s.fase !== "componi") return;
    const insieme = target.dataset.tipo === "cicatrice" ? this.s.cicatrici : this.s.sventure;
    const i = Number(target.dataset.indice);
    if (insieme.has(i)) insieme.delete(i);
    else insieme.add(i);
    this.render();
  }

  static #onContatore(event, target) {
    if (this.s.fase !== "componi") return;
    const k = target.dataset.chiave;
    if (!["aiuti", "ostacoli", "partecipanti", "intralci"].includes(k)) return;
    this.s[k] = Math.max(0, Math.min(9, this.s[k] + Number(target.dataset.delta || 0)));
    this.render();
  }

  static #onEstrai(event, target) {
    const s = this.s;
    if (s.fase !== "componi") return;
    const n = Math.max(1, Number(target?.dataset?.n) || 1);
    if (game.settings.get(SISTEMA, "confermaEstrazione")) {
      s.quanti = s.quanti === n ? null : n;
      this.render();
      return;
    }
    this.#estrai(n);
  }

  static #onConfermaEstrai() {
    const s = this.s;
    if (s.fase !== "componi") return;
    if (!this.actor.system.adrenalina && !s.quanti) return;
    this.#estrai(s.quanti || 1);
  }

  #estrai(scelti) {
    const s = this.s;
    const sys = this.actor.system;
    const p = this.#parametri();
    const comp = S.componi(p, caso);
    const totale = comp.bianchi + comp.neri;
    if (!totale) return;
    const quanti = sys.adrenalina ? Math.min(4, totale) : Math.min(scelti, S.massimoPrima(totale));
    const { estratti, resto } = S.estrai(S.riempi(comp.bianchi, comp.neri), quanti, caso);
    Object.assign(s, {
      fase: "mano",
      composizione: comp,
      primi: estratti,
      extra: [],
      resto,
      rischiato: false,
      adrenalina: !!sys.adrenalina,
      confusione: !!sys.confusione,
      trattiUsati: [...s.tratti].filter(i => p.alv[i]?.testo),
      cicatriciInGioco: p.cicatrici,
      usiBianchi: [],
      usiNeri: []
    });
    this.render();
  }

  static #onRischia() {
    const s = this.s;
    if (s.fase !== "mano" || !S.puoRischiare(s.primi, s.resto, s.rischiato)) return;
    const { estratti, resto } = S.estrai(s.resto, S.quantiRischio(s.primi), caso);
    Object.assign(s, { extra: estratti, resto, rischiato: true, usiNeri: [] });
    this.render();
  }

  static async #onChiudi() {
    const s = this.s;
    if (s.fase !== "mano") return;
    const actor = this.actor;
    const sys = actor.system;
    const alv = A.normalizza(sys.alveare);
    const e = this.#esito(alv);

    // ○: il ○ di un tratto rafforzato è finito nel sacchetto; poi si rafforzano i tratti scelti.
    const daRafforzare = s.usiBianchi.filter(u => u.startsWith("rafforza:")).map(u => Number(u.slice(9)));
    const migliora = s.usiBianchi.filter(u => u === "migliora").length;
    for (const i of s.trattiUsati) if (alv[i].testo) alv[i].rafforzato = false;
    for (const i of daRafforzare) if (alv[i]?.testo) alv[i].rafforzato = true;

    // ●: se ha rischiato li spende il narratore.
    let sventure = 0, complica = 0, adrenalina = false, confusione = false;
    if (!s.rischiato) {
      for (const u of s.usiNeri) {
        if (u === "sventura") sventure++;
        else if (u === "adrenalina") adrenalina = true;
        else if (u === "confusione") confusione = true;
        else complica++;
      }
    }
    const alNarratore = s.rischiato ? e.neriEff : complica;

    // Adrenalina e confusione di inizio prova si tolgono dopo averla affrontata.
    const update = { "system.alveare": alv, "system.adrenalina": adrenalina, "system.confusione": confusione };
    if (sventure) update["system.sventure"] = [...foundry.utils.deepClone(sys.sventure || []), { nome: "", gettoni: sventure }];
    await actor.update(update);

    const segni = arr => arr.map(g => (g === S.BIANCO ? "○" : "●")).join(" ");
    const dati = {
      eroe: actor.name,
      obiettivo: s.obiettivo.trim(),
      difficolta: t(`NTE.Difficolta.${s.difficolta}`),
      pericolo: s.pericolo ? t(`NTE.Pericolo.${s.pericolo}`) : "",
      cruciale: s.cruciale,
      tratti: s.trattiUsati.map(i => alv[i].testo).filter(Boolean),
      sacchetto: t("NTE.Chat.Sacchetto", { b: s.composizione.bianchi, n: s.composizione.neri }),
      casuali: s.composizione.casuali.length,
      primi: segni(s.primi),
      extra: segni(s.extra),
      rischiato: s.rischiato,
      riuscita: e.riuscita,
      esce: e.esce,
      ignorati: e.ignorati,
      migliora,
      rafforzati: daRafforzare.map(i => alv[i]?.testo).filter(Boolean),
      sventure,
      adrenalina,
      confusione,
      complica: s.rischiato ? 0 : complica,
      alNarratore,
      note: e.note
    };
    const content = await renderizza(percorso("templates/chat/prova.hbs"), dati);
    await ChatMessage.create({
      speaker: ChatMessage.getSpeaker({ actor }),
      content,
      flags: {
        [SISTEMA]: {
          prova: true,
          alNarratore: alNarratore ? { n: alNarratore, eroe: actor.name, uuid: actor.uuid, motivo: s.rischiato ? "rischio" : "complicazione", obiettivo: dati.obiettivo } : null
        }
      }
    });
    s.fase = "chiusa";
    s.riepilogo = dati;
    this.render();
    this.#aggiornaScheda();
  }

  static #onNuova() {
    this.nuova();
    this.render();
    this.#aggiornaScheda();
  }
}
