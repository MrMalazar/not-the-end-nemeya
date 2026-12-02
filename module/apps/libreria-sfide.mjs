import { percorso, t } from "../config.mjs";
import * as F from "../logic/sfida.mjs";
import { sfideRaccolte } from "../data/carica.mjs";
import { GENERI } from "../data/raccoglitori.mjs";
import { mandaRichiesta } from "./richiesta.mjs";
import { ConDimensione } from "./dimensione.mjs";

const { HandlebarsApplicationMixin, ApplicationV2 } = foundry.applications.api;

/** Trasforma le chiavi con il punto ("system.tipo") in un oggetto annidato, per Actor.create. */
function annida(dati) {
  const out = {};
  for (const [k, v] of Object.entries(dati)) {
    const parti = k.split(".");
    let o = out;
    while (parti.length > 1) {
      const p = parti.shift();
      o[p] ??= {};
      o = o[p];
    }
    o[parti[0]] = v;
  }
  return out;
}

/**
 * Libreria delle sfide, per il narratore: le sfide raccolte dal manuale e da Echoes,
 * divise per tipo, filtrabili per genere e con la ricerca. A destra il dettaglio della sfida scelta,
 * con «Usa» su ogni prova e il bottone per crearla (o copiarla nella scheda da cui si è aperta la libreria).
 */
export class LibreriaSfide extends ConDimensione(HandlebarsApplicationMixin(ApplicationV2)) {
  static #istanza = null;

  /** destinazione: l'attore sfida in cui copiare la sfida scelta (facoltativo). */
  static apri({ destinazione = null } = {}) {
    if (!game.user.isGM) return null;
    LibreriaSfide.#istanza ??= new LibreriaSfide();
    const app = LibreriaSfide.#istanza;
    app._destinazione = destinazione?.uuid ?? null;
    if (destinazione?.system?.tipo && F.vuota(destinazione.system)) app._tipo = destinazione.system.tipo;
    return app.render({ force: true });
  }

  _tipo = "";
  _genere = "";
  _cerca = "";
  _scelta = null;
  _destinazione = null;

  static DEFAULT_OPTIONS = {
    id: "nte-libreria-sfide",
    classes: ["nte", "nte-libreria"],
    window: { title: "NTE.Libreria.Titolo", icon: "fa-solid fa-chess-knight", resizable: true },
    position: { width: 1100, height: 780 },
    actions: {
      tipo: LibreriaSfide.#onTipo,
      genere: LibreriaSfide.#onGenere,
      scegli: LibreriaSfide.#onScegli,
      crea: LibreriaSfide.#onCrea,
      copia: LibreriaSfide.#onCopia,
      usa: LibreriaSfide.#onUsa,
      nuova: LibreriaSfide.#onNuova,
      lasciaDestinazione: LibreriaSfide.#onLasciaDestinazione
    }
  };

  static PARTS = {
    corpo: { template: percorso("templates/apps/libreria.hbs"), scrollable: [".nte-libreria-elenco", ".nte-libreria-dettaglio"] }
  };

  async #destinazione() {
    if (!this._destinazione) return null;
    try {
      const trova = foundry.utils?.fromUuid ?? globalThis.fromUuid;
      const a = await trova(this._destinazione);
      return a?.type === "sfida" ? a : null;
    } catch {
      return null;
    }
  }

  async _prepareContext(options) {
    const ctx = await super._prepareContext(options);
    const SFIDE = await sfideRaccolte();
    if (this._scelta && !SFIDE.some(s => s.id === this._scelta)) this._scelta = null;
    const lib = F.libreria({ SFIDE, tipo: this._tipo, genere: this._genere, cerca: this._cerca, scelta: this._scelta, t });
    const dest = await this.#destinazione();
    const conGenere = GENERI.filter(g => SFIDE.some(s => (s.generi || []).includes(g.id)));
    return Object.assign(ctx, lib, {
      cerca: this._cerca,
      generi: [{ id: "", nome: t("NTE.Libreria.Tutti"), attivo: !this._genere }]
        .concat(conGenere.map(g => ({ id: g.id, nome: g.nome, attivo: this._genere === g.id }))),
      d: this._scelta ? F.dettaglio(SFIDE, this._scelta, t) : null,
      destinazione: dest ? dest.name : "",
      vuota: dest ? F.vuota(dest.system) : true
    });
  }

  async _onRender(context, options) {
    await super._onRender(context, options);
    const cerca = this.element.querySelector("[data-cerca]");
    if (!cerca) return;
    cerca.addEventListener("input", () => {
      this._cerca = cerca.value;
      clearTimeout(this._timer);
      this._timer = setTimeout(async () => {
        await this.render();
        const c = this.element?.querySelector("[data-cerca]");
        if (c) {
          c.focus();
          c.setSelectionRange(c.value.length, c.value.length);
        }
      }, 220);
    });
  }

  static #onTipo(event, target) {
    this._tipo = target.dataset.tipo || "";
    this.render();
  }

  static #onGenere(event, target) {
    this._genere = target.dataset.genere || "";
    this.render();
  }

  static #onScegli(event, target) {
    const id = target.dataset.id;
    this._scelta = this._scelta === id ? null : id;
    this.render();
  }

  static #onLasciaDestinazione() {
    this._destinazione = null;
    this.render();
  }

  static async #onUsa(event, target) {
    const SFIDE = await sfideRaccolte();
    const s = SFIDE.find(x => x.id === this._scelta);
    await mandaRichiesta(F.richiestaDaRaccolta(s, Number(target.dataset.k), t));
  }

  /** Crea un attore «sfida» con i dati della sfida scelta e apre la sua scheda. */
  static async #onCrea() {
    const SFIDE = await sfideRaccolte();
    const s = SFIDE.find(x => x.id === this._scelta);
    if (!s || !game.user.isGM) return;
    const ClasseAttore = foundry.documents?.Actor ?? globalThis.Actor;
    const dati = annida(F.daRaccolta(s));
    const cartella = await LibreriaSfide.#cartella();
    const attore = await ClasseAttore.create(Object.assign(dati, { type: "sfida", folder: cartella?.id ?? null }));
    attore?.sheet?.render(true);
  }

  static async #cartella() {
    const nome = t("NTE.Libreria.Cartella");
    const esistente = game.folders?.find(f => f.type === "Actor" && f.name === nome);
    if (esistente) return esistente;
    const ClasseCartella = foundry.documents?.Folder ?? globalThis.Folder;
    try {
      return await ClasseCartella.create({ name: nome, type: "Actor" });
    } catch {
      return null;
    }
  }

  /** Copia la sfida scelta nella scheda da cui si è aperta la libreria; se la scheda non è vuota chiede conferma. */
  static async #onCopia() {
    const SFIDE = await sfideRaccolte();
    const s = SFIDE.find(x => x.id === this._scelta);
    const dest = await this.#destinazione();
    if (!s || !dest) return;
    if (!F.vuota(dest.system)) {
      const DialogV2 = foundry.applications?.api?.DialogV2;
      const ok = DialogV2 ? await DialogV2.confirm({
        window: { title: t("NTE.Libreria.Sostituisci.Titolo") },
        content: `<p>${t("NTE.Libreria.Sostituisci.Testo", { nome: dest.name })}</p>`,
        rejectClose: false
      }) : true;
      if (!ok) return;
    }
    await dest.update(F.daRaccolta(s));
    dest.sheet?._daLibreria?.();
    dest.sheet?.render(true);
  }

  /** Una sfida nuova, vuota, che si apre con la creazione guidata. */
  static async #onNuova() {
    if (!game.user.isGM) return;
    const ClasseAttore = foundry.documents?.Actor ?? globalThis.Actor;
    const tipo = this._tipo || "persona";
    const attore = await ClasseAttore.create({ name: t("NTE.Libreria.NuovaNome"), type: "sfida", system: { tipo } });
    attore?.sheet?.render(true);
  }
}
