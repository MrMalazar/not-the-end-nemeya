import { SISTEMA, NTE, percorso, t, escapeHtml, renderizza, contenutoFinestra } from "../config.mjs";
import * as A from "../logic/alveare.mjs";
import * as V from "../logic/scheda.mjs";
import * as P from "../logic/prova.mjs";
import { ESEMPI, AMBIENTAZIONI, SCHEDE } from "../data/esempi.mjs";
import { GENERI } from "../data/raccoglitori.mjs";
import { GLOSSARIO } from "../data/glossario.mjs";
import { ruoliGenere } from "../data/carica.mjs";
import { ConDimensione, fattore, misura } from "../apps/dimensione.mjs";

const { HandlebarsApplicationMixin } = foundry.applications.api;
const { ActorSheetV2 } = foundry.applications.sheets;

const caso = () => (CONFIG.Dice?.randomUniform?.() ?? Math.random());

// Le prove in corso, una per eroe: restano anche se la scheda si chiude e si riapre.
const PROVE = new Map();

/**
 * Apre la scheda dell'eroe in modo Gioco con la prova pronta: dal bottone della barra, dall'API o da una richiesta del narratore.
 * Con una richiesta la prova parte già compilata (obiettivo, difficoltà, pericolo); senza, resta quella in corso o ne parte una libera.
 * Una prova già estratta e non chiusa non si perde.
 */
export async function apriProva(actor, richiesta = null) {
  if (!actor?.isOwner) return;
  const ora = PROVE.get(actor.uuid);
  const nuova = richiesta ? ora?.fase !== "mano" : (!ora || ora.fase === "chiusa");
  if (nuova) PROVE.set(actor.uuid, P.nuova(richiesta));
  const sheet = actor.sheet;
  if (typeof sheet?.vaiAllaProva === "function") await sheet.vaiAllaProva();
  else await sheet?.render({ force: true });
}

const LARGHEZZA = 840;
const LARGHEZZA_GUIDA = 480;
const STATI = ["adrenalina", "confusione"];
// Le sezioni della guida: la creazione a fasi, gli eroi d'esempio, il glossario.
const SEZIONI = ["crea", "eroi", "glossario"];
const LISTE = ["risorse", "sventure", "cicatrici"];

/** Toccare il colore libero lo sceglie, poi si aggiorna l'anteprima. */
function seguiColoreLibero(root, aggiorna) {
  const libero = root.querySelector("input[name='coloreLibero']");
  const radioLibero = root.querySelector("input[name='colore'][value='libero']");
  if (!libero || !radioLibero) return;
  const scegli = () => {
    radioLibero.checked = true;
    aggiorna();
  };
  libero.addEventListener("click", scegli);
  libero.addEventListener("input", scegli);
}

/** Il colore scelto nella finestra: #rrggbb, oppure «» per quello dell'eroe. */
function coloreScelto(root) {
  const c = root.querySelector("input[name='colore']:checked")?.value ?? "";
  return A.coloreValido(c === "libero" ? root.querySelector("input[name='coloreLibero']")?.value : c);
}

/** Nella finestra del colore di una cella l'esagono in cima prende il colore scelto. */
function seguiSceltaColore(root) {
  const esagono = root.querySelector(".nte-scelta-anteprima .nte-esagono");
  if (!esagono) return;
  const aggiorna = () => {
    const colore = coloreScelto(root);
    esagono.classList.toggle("colorata", !!colore);
    if (colore) {
      esagono.style.setProperty("--nte-accento", colore);
      esagono.style.setProperty("--nte-su-accento", V.testoSopra(colore));
    } else {
      esagono.style.removeProperty("--nte-accento");
      esagono.style.removeProperty("--nte-su-accento");
    }
  };
  seguiColoreLibero(root, aggiorna);
  root.addEventListener("change", aggiorna);
}

/** Nella finestra del simbolo l'esagono in cima segue la scelta; toccare il colore libero lo sceglie. */
function seguiSceltaSimbolo(root) {
  const anteprima = root.querySelector(".nte-scelta-anteprima");
  const esagono = anteprima?.querySelector(".nte-esagono");
  const posto = anteprima?.querySelector(".nte-esagono-simbolo");
  if (!esagono || !posto) return;
  const aggiorna = () => {
    const scelto = root.querySelector("input[name='simbolo']:checked");
    const svg = scelto && scelto.value !== "-" ? scelto.closest("label")?.querySelector(".nte-scelta-icona svg") : null;
    posto.innerHTML = svg ? svg.outerHTML : "";
    esagono.classList.toggle("con-simbolo", !!svg);
    const colore = coloreScelto(root);
    if (colore) anteprima.style.setProperty("--nte-simbolo", colore);
    else anteprima.style.removeProperty("--nte-simbolo");
  };
  seguiColoreLibero(root, aggiorna);
  root.addEventListener("change", aggiorna);
}

/**
 * Scheda dell'eroe.
 * Due modi: Gioco (si clicca un tratto per metterlo nella prova) e Modifica (si scrive negli esagoni).
 * Il bottone «Creazione guidata» nell'intestazione apre guida e compendio accanto alla scheda.
 */
export class EroeSheet extends ConDimensione(HandlebarsApplicationMixin(ActorSheetV2)) {
  _modo = null;
  _guida = false;
  _aperto = null;
  _campo = null;
  _risorsaAttiva = -1;
  _genere = GENERI[0]?.id ?? "";
  _famiglia = GENERI[0]?.famiglie[0]?.id ?? "";
  _ruolo = null;
  _base = null;
  _come = [];
  _forma = "m";
  _ambAperte = false;
  _paroleAperte = false;
  _variantiAperte = false;
  _fase = 1;
  _campoVisto = null;
  _scorriFase = null;
  _clicGuida = 0;
  _ambiente = AMBIENTAZIONI[0]?.id ?? "";
  _altAperto = "modo";
  _cerca = "";
  // La ricerca in cima alla guida e le spiegazioni delle fasi aperte (restano aperte fra un disegno e l'altro).
  _cercaGuida = "";
  _indiceGuida = [];
  _spiegazioni = new Set();
  _sezione = "crea";
  _eroeVisto = null;
  _scorriEroe = false;
  _scorriVoce = null;
  _glossarioAperti = new Set();
  _precedente = null;
  _annulla = "";
  _filtri = null;
  _mostraRuolo = false;
  _varianti = { conta: "otto", lezione: false, cicatrice: false };
  _timer = null;
  _bottoneGuida = null;

  static DEFAULT_OPTIONS = {
    classes: ["nte", "nte-eroe"],
    position: { width: LARGHEZZA, height: 900 },
    window: { resizable: true },
    form: { submitOnChange: true, closeOnSubmit: false },
    actions: {
      modo: EroeSheet.#onModo,
      guida: EroeSheet.#onGuida,
      esagono: EroeSheet.#onEsagono,
      rafforzo: EroeSheet.#onRafforzo,
      simbolo: EroeSheet.#onSimbolo,
      modificaTratto: EroeSheet.#onModificaTratto,
      svuota: EroeSheet.#onSvuota,
      ritratto: EroeSheet.#onRitratto,
      colore: EroeSheet.#onColore,
      stato: EroeSheet.#onStato,
      prova: EroeSheet.#onProva,
      provaTratto: EroeSheet.#onProvaTratto,
      provaVoce: EroeSheet.#onProvaVoce,
      provaContatore: EroeSheet.#onProvaContatore,
      provaOpzione: EroeSheet.#onProvaOpzione,
      provaRafforza: EroeSheet.#onProvaRafforza,
      provaNero: EroeSheet.#onProvaNero,
      provaDifficolta: EroeSheet.#onProvaDifficolta,
      provaPericolo: EroeSheet.#onProvaPericolo,
      provaQuanti: EroeSheet.#onProvaQuanti,
      provaEstrai: EroeSheet.#onProvaEstrai,
      provaRischia: EroeSheet.#onProvaRischia,
      provaChiudi: EroeSheet.#onProvaChiudi,
      provaAnnulla: EroeSheet.#onProvaAnnulla,
      aggiungi: EroeSheet.#onAggiungi,
      togli: EroeSheet.#onTogli,
      rara: EroeSheet.#onRara,
      gettoni: EroeSheet.#onGettoni,
      campo: EroeSheet.#onCampo,
      ambiente: EroeSheet.#onAmbiente,
      genere: EroeSheet.#onGenere,
      famiglia: EroeSheet.#onFamiglia,
      ruolo: EroeSheet.#onRuolo,
      usaRuolo: EroeSheet.#onUsaRuolo,
      ruoloCaso: EroeSheet.#onRuoloCaso,
      fase: EroeSheet.#onFase,
      base: EroeSheet.#onBase,
      come: EroeSheet.#onCome,
      forma: EroeSheet.#onForma,
      gruppoAlt: EroeSheet.#onGruppoAlt,
      esempio: EroeSheet.#onEsempio,
      variante: EroeSheet.#onVariante,
      usaScheda: EroeSheet.#onUsaScheda,
      annullaCopia: EroeSheet.#onAnnullaCopia,
      chiudiAnnulla: EroeSheet.#onChiudiAnnulla,
      ricomincia: EroeSheet.#onRicomincia,
      concludi: EroeSheet.#onConcludi,
      vediEroe: EroeSheet.#onVediEroe,
      sezione: EroeSheet.#onSezione,
      voceGlossario: EroeSheet.#onVoceGlossario
    }
  };

  static PARTS = {
    scheda: { template: percorso("templates/eroe/scheda.hbs"), scrollable: [".nte-scheda-corpo"] },
    guida: { template: percorso("templates/eroe/guida.hbs"), scrollable: [""] }
  };

  /* -------------------------------------------- */
  /*  Rendering                                   */
  /* -------------------------------------------- */

  /** La prova in corso per questo eroe (null = nessuna): in modo Gioco prende il posto della colonna. */
  get _prova() {
    return PROVE.get(this.actor?.uuid) ?? null;
  }

  set _prova(v) {
    const k = this.actor?.uuid;
    if (!k) return;
    if (v) PROVE.set(k, v);
    else PROVE.delete(k);
  }

  /** Porta la scheda in modo Gioco per la prova, chiudendo la creazione guidata se è aperta. */
  async vaiAllaProva() {
    if (this._guida) {
      this._guida = false;
      this.#allarga(false);
    }
    this._modo = "gioco";
    this._aperto = null;
    await this.render({ force: true });
    this.bringToFront?.();
  }

  async _renderFrame(options) {
    const frame = await super._renderFrame(options);
    const ancora = this.window?.controls ?? this.window?.close;
    if (this.isEditable && ancora) {
      const b = document.createElement("button");
      b.type = "button";
      b.className = "header-control nte-bottone-guida";
      b.dataset.action = "guida";
      b.setAttribute("aria-pressed", "false");
      b.innerHTML = `<i class="fa-regular fa-compass" inert></i><span>${t("NTE.Guida.Bottone")}</span>`;
      ancora.before(b);
      this._bottoneGuida = b;
    }
    return frame;
  }

  /** «Ricomincia la scheda» anche nel menu dell'intestazione, per chi non apre la creazione guidata. */
  _getHeaderControls() {
    const controls = super._getHeaderControls();
    if (this.isEditable) controls.unshift({ icon: "fa-solid fa-arrows-rotate", label: "NTE.Reset.Titolo", action: "ricomincia" });
    return controls;
  }

  async _prepareContext(options) {
    const ctx = await super._prepareContext(options);
    const actor = this.actor;
    const sys = actor.system;
    const alv = A.normalizza(sys.alveare);
    if (this._modo === null) this._modo = this.isEditable && !alv.some(e => e.testo) ? "modifica" : "gioco";
    const modifica = this.isEditable && this._modo === "modifica";
    if (!this.isEditable) this._aperto = null;
    const guida = this.isEditable && this._guida;
    const accento = sys.colore || NTE.coloreDiSerie;
    const isGM = game.user.isGM;
    const tiro = !modifica && this._prova ? this._prova : null;
    // Sull'alveare i tratti della prova portano il loro ○: quelli scelti, poi quelli usati fino alla chiusura.
    const inGioco = new Set(tiro?.fase === "componi" ? tiro.tratti : (tiro?.fase === "mano" ? tiro.trattiUsati : []));

    const risorse = (sys.risorse || []).map((r, i) => ({ i, nome: r.nome, rara: r.rara, id: `${this.id}-risorsa-${i}`, etichetta: t("NTE.Risorsa.N", { n: i + 1 }) }));
    const sventure = (sys.sventure || []).map((s, i) => ({
      i,
      nome: s.nome,
      gettoni: s.gettoni,
      palline: Array.from({ length: s.gettoni }),
      inAttesa: !String(s.nome).trim(),
      etichettaGettoni: t("NTE.Sventura.Gettoni", { n: s.gettoni }),
      id: `${this.id}-sventura-${i}`
    }));
    const cicatrici = (sys.cicatrici || []).map((c, i) => ({ i, nome: c.nome, id: `${this.id}-cicatrice-${i}` }));

    Object.assign(ctx, {
      actor,
      system: sys,
      coloreLibero: !NTE.colori.some(c => c.valore.toLowerCase() === String(accento).toLowerCase()),
      modifica,
      gioco: !modifica,
      editable: this.isEditable,
      isGM,
      guida,
      accento,
      idBase: this.id,
      puntiEsterni: A.PUNTI_ESTERNI,
      puntiInterni: A.PUNTI_INTERNI,
      esagoni: V.esagoni(alv, {
        modifica, guida, aperto: this._aperto, varianti: this._varianti, campo: this._campo,
        t, idBase: this.id, inGioco, puoProvare: actor.isOwner
      }),
      colori: NTE.colori.map(c => ({ valore: c.valore, etichetta: t(`NTE.Colore.${c.nome}`), scelto: c.valore === accento })),
      risorse: modifica ? risorse : risorse.filter(r => String(r.nome).trim()),
      sventure,
      puoScrivereSventure: isGM,
      cicatrici: modifica ? cicatrici : cicatrici.filter(c => String(c.nome).trim()),
      stati: STATI.map(k => ({ chiave: k, etichetta: t(`NTE.Stato.${k}`), attivo: !!sys[k], spiegazione: t(`NTE.Stato.${k}Spiegazione`) })),
      puoProvare: actor.isOwner,
      prova: tiro ? P.contesto(tiro, sys, { t, probabilita: !!game.settings.get(SISTEMA, "probabilita") }) : null,
      annulla: this.isEditable ? this._annulla : ""
    });
    // Subito dopo «Estrai» o «Rischia» i gettoni nuovi escono dal sacchetto; nei disegni seguenti restano fermi.
    const anima = this._anima;
    this._anima = null;
    if (ctx.prova?.mano && anima !== null && anima !== undefined) ctx.prova.anima = P.animaEstrazione(ctx.prova.gettoni, anima);
    if (guida) {
      // I ruoli del genere (quasi mille, divisi per ruolo base) arrivano da un file a parte, caricato la prima volta.
      const generi = V.conRuoli(GENERI, this._genere, await ruoliGenere(this._genere));
      Object.assign(ctx, this.#contestoGuida(actor, sys, alv, generi));
    }
    return ctx;
  }

  #contestoGuida(actor, sys, alv, generi) {
    const todo = V.checklist(actor.name, sys, this._varianti, t);
    const mancanti = todo.filter(x => x.avviso).length;
    // Un campo scelto dalla scheda (un esagono, la frase, il nome) porta la guida alla sua fase.
    // Se il clic arriva dalla guida stessa (una parola, un tratto del ruolo) la guida resta dov'è.
    if (this._campo !== this._campoVisto) {
      this._campoVisto = this._campo;
      const fc = V.faseDelCampo(this._campo);
      if (fc && Date.now() - this._clicGuida > 1500) {
        this._fase = fc;
        this._scorriFase = fc;
        this._sezione = "crea";
      }
    }
    const testo = V.testoGuida(this._campo, alv, this._varianti, mancanti, t);
    const tipo = V.tipoCampo(this._campo);
    const varianti = [
      { chiave: "meno", etichetta: t("NTE.Variante.Meno"), attiva: this._varianti.conta === "meno" },
      { chiave: "piu", etichetta: t("NTE.Variante.Piu"), attiva: this._varianti.conta === "piu" },
      { chiave: "lezione", etichetta: t("NTE.Variante.Lezione"), attiva: this._varianti.lezione },
      { chiave: "cicatrice", etichetta: t("NTE.Variante.Cicatrice"), attiva: this._varianti.cicatrice }
    ];
    const variantiAttive = this._varianti.conta !== "otto" || this._varianti.lezione || this._varianti.cicatrice;
    const opzioni = {
      campo: this._campo, genere: this._genere, famiglia: this._famiglia, ruolo: this._ruolo, base: this._base, come: this._come,
      forma: this._forma, alveare: alv, ambiente: this._ambiente,
      altAperto: this._altAperto, cerca: this._cerca, ESEMPI, AMBIENTAZIONI, SCHEDE, GENERI: generi, t
    };
    const compendio = V.contestoCompendio(opzioni);
    // Il testo su cui cerca la ricerca resta qui e non nella pagina: mille ruoli per genere la appesantirebbero.
    this._filtri = new Map(compendio.ruoli.map(x => [x.id, x.filtro]));
    const parole = V.sezioniParole(opzioni);
    const fasi = V.fasiGuida({ todo, compendio, campo: this._campo, fase: this._fase, alveare: alv, varianti: this._varianti, t });
    for (const x of fasi.fasi) x.spiegaAperta = this._spiegazioni.has(x.n);
    // Quello che la ricerca della guida trova: resta qui, i risultati si disegnano mentre si scrive.
    this._indiceGuida = V.indiceGuida({ GENERI: generi, SCHEDE, GLOSSARIO, genere: this._genere, come: compendio.come, risultati: compendio.risultati, ruoli: compendio.ruoli, t });
    const sezione = SEZIONI.includes(this._sezione) ? this._sezione : "crea";
    return {
      g: testo,
      cercaGuida: this._cercaGuida,
      sezioni: SEZIONI.map(k => ({ chiave: k, etichetta: t(`NTE.Sezione.${k}`), attiva: k === sezione })),
      sezioneCrea: sezione === "crea",
      sezioneEroi: sezione === "eroi",
      sezioneGlossario: sezione === "glossario",
      eroiEsempio: sezione === "eroi" ? V.contestoEroi({ SCHEDE, GENERI: generi, genere: this._genere, scelto: this._eroeVisto, idBase: this.id, t }) : null,
      glossario: sezione === "glossario" ? GLOSSARIO.map((gr, indice) => ({
        indice,
        titolo: gr.gruppo,
        termini: gr.voci.map(v => v[1]).join(" · "),
        aperto: this._glossarioAperti.has(indice),
        voci: gr.voci.map(([id, termine, definizione]) => ({ id, termine, definizione }))
      })) : null,
      todo: todo.map(x => Object.assign(x, { attivo: tipo === x.campo })),
      varianti,
      variantiAperte: this._variantiAperte || variantiAttive,
      todoConta: mancanti ? t("NTE.Guida.Mancano", { n: mancanti }) : t("NTE.Guida.NienteManca"),
      cerca: this._cerca,
      ...compendio,
      ...fasi,
      parole,
      paroleConta: parole.sezioni.reduce((n, x) => n + (x.chips || []).length, 0),
      paroleAperte: this._paroleAperte,
      ...V.contestoEsempi(opzioni),
      ambAperte: this._ambAperte,
      puntiMiniatura: A.PUNTI_ESTERNI
    };
  }

  async _onFirstRender(context, options) {
    await super._onFirstRender?.(context, options);
    const CM = foundry.applications?.ux?.ContextMenu;
    if (CM && this.isEditable) {
      new (CM.implementation ?? CM)(this.element, ".nte-esagono-btn", this.#vociEsagono(), { fixed: true, jQuery: false });
    }
  }

  async _onRender(context, options) {
    await super._onRender(context, options);
    // Il colore dell'eroe vale per tutta la finestra: intestazione, sfondo, alveare, guida.
    this.element.style.setProperty("--nte-accento", context.accento);
    this.element.style.setProperty("--nte-su-accento", V.testoSopra(context.accento));
    this.element.classList.toggle("con-guida", !!context.guida);
    if (this._bottoneGuida) {
      this._bottoneGuida.setAttribute("aria-pressed", String(!!context.guida));
      this._bottoneGuida.classList.toggle("attivo", !!context.guida);
    }
    // Se l'intestazione non ha accolto il bottone, resta quello dentro la scheda.
    const riserva = this.element.querySelector(".nte-guida-riserva");
    if (riserva) riserva.hidden = !!this._bottoneGuida;
    this.#filtra();
    this.#filtraGuida();
    this.#partenzaGettoni();
    // Dopo la scelta di un ruolo la sua scheda (sotto le sfumature del suo ruolo base) entra nella vista.
    // Dopo un'azione che porta a una fase (un esagono cliccato sulla scheda, «Usa come base») quella fase entra nella vista.
    const fase = this._scorriFase;
    this._scorriFase = null;
    if (this._mostraRuolo) {
      this._mostraRuolo = false;
      this.element.querySelector(".nte-guida .nte-ruolo-scheda")?.scrollIntoView?.({ block: "nearest", behavior: "smooth" });
    } else if (this._scorriEroe) {
      this._scorriEroe = false;
      this.element.querySelector(".nte-guida .nte-eroe-vista")?.scrollIntoView?.({ block: "nearest", behavior: "smooth" });
    } else if (this._scorriVoce) {
      // Dalla ricerca: la voce del glossario entra nella vista e si accende per un attimo.
      const voce = this.element.querySelector(`.nte-guida .nte-glossario-voce[data-voce="${this._scorriVoce}"]`);
      this._scorriVoce = null;
      if (voce) {
        voce.scrollIntoView?.({ block: "center", behavior: "smooth" });
        voce.classList.add("evidenziata");
      }
    } else if (fase) this.#mostraFase(fase, true);
  }

  /**
   * I gettoni appena estratti partono dalla bocca del sacchetto: qui si misura quanto distano, senza contare
   * l'animazione già in corso (offsetLeft e offsetTop non vedono le trasformazioni).
   */
  #partenzaGettoni() {
    const zona = this.element?.querySelector?.(".nte-passi.anima .nte-estrazione");
    const sacchetto = zona?.querySelector(".nte-sacchetto-icona");
    if (!sacchetto) return;
    const bx = sacchetto.offsetLeft + sacchetto.offsetWidth / 2;
    const by = sacchetto.offsetTop + sacchetto.offsetHeight * 0.3;
    for (const g of zona.querySelectorAll(".nte-gettone.nuovo")) {
      g.style.setProperty("--dx", `${Math.round(bx - (g.offsetLeft + g.offsetWidth / 2))}px`);
      g.style.setProperty("--dy", `${Math.round(by - (g.offsetTop + g.offsetHeight / 2))}px`);
    }
  }

  /**
   * Porta in vista una fase della guida, sotto la mappa che resta in alto.
   * soloSeNascosta: non si muove se l'inizio della fase (o il suo aiuto) si vede già.
   */
  #mostraFase(n, soloSeNascosta = false) {
    const root = this.element?.querySelector(".nte-guida");
    const sez = root?.querySelector(`.nte-fase[data-fase="${n}"]`);
    if (!sez?.scrollIntoView) return;
    if (soloSeNascosta && root.getBoundingClientRect) {
      const vista = root.getBoundingClientRect();
      const mappa = root.querySelector(".nte-mappa")?.getBoundingClientRect().height || 0;
      const segno = (sez.querySelector(".nte-aiuto") || sez).getBoundingClientRect();
      if (segno.top >= vista.top + mappa && segno.top <= vista.bottom - 80) return;
    }
    sez.scrollIntoView({ block: "start", behavior: "smooth" });
  }

  /** Segna la fase su cui si sta lavorando, nella mappa e fra le fasi, senza ridisegnare. */
  #segnaFase(n) {
    this._fase = n;
    const root = this.element?.querySelector(".nte-guida");
    if (!root) return;
    for (const b of root.querySelectorAll(".nte-mappa-voce")) {
      const si = Number(b.dataset.fase) === n;
      b.classList.toggle("attiva", si);
      if (si) b.setAttribute("aria-current", "step");
      else b.removeAttribute("aria-current");
    }
    for (const sez of root.querySelectorAll(".nte-fase[data-fase]")) sez.classList.toggle("attiva", Number(sez.dataset.fase) === n);
  }

  _attachPartListeners(partId, html, options) {
    super._attachPartListeners(partId, html, options);
    if (partId === "scheda") this.#ascoltaScheda(html);
    if (partId === "guida") this.#ascoltaGuida(html);
  }

  #ascoltaScheda(html) {
    const inp = html.querySelector("[data-esagono-input]");
    if (inp) {
      const i = Number(inp.dataset.esagonoInput);
      inp.addEventListener("keydown", ev => {
        if (ev.key === "Enter") {
          ev.preventDefault();
          this.#chiudiEsagono(i, inp.value, true);
        } else if (ev.key === "Escape") {
          ev.preventDefault();
          ev.stopPropagation();
          this._aperto = null;
          this.#ridisegna();
        }
      });
      inp.addEventListener("change", ev => ev.stopPropagation());
      // Uscendo dal campo il tratto si salva e si chiude.
      inp.addEventListener("blur", () => this.#chiudiEsagono(i, inp.value, false));
      requestAnimationFrame(() => {
        if (!inp.isConnected) return;
        inp.focus();
        inp.select();
      });
    }
    for (const el of html.querySelectorAll("[data-campo]")) {
      el.addEventListener("focus", () => {
        if (el.dataset.risorsa !== undefined) this._risorsaAttiva = Number(el.dataset.risorsa);
        this.#impostaCampo(el.dataset.campo);
      });
    }
    for (const el of html.querySelectorAll("[data-lista]")) {
      el.addEventListener("change", ev => {
        ev.stopPropagation();
        const valore = el.type === "number" ? Number(el.value) : el.value;
        this.#aggiornaVoce(el.dataset.lista, Number(el.dataset.indice), { [el.dataset.chiave]: valore });
      });
    }
    this.#ascoltaProva(html);
  }

  /** I campi della prova restano nella prova: non vanno alla scheda dell'eroe. */
  #ascoltaProva(html) {
    for (const el of html.querySelectorAll("[data-prova]")) {
      const k = el.dataset.prova;
      if (k === "obiettivo") {
        el.addEventListener("input", () => {
          const s = this._prova;
          if (s) this._prova = { ...s, obiettivo: el.value };
        });
        el.addEventListener("keydown", ev => {
          if (ev.key !== "Enter") return;
          ev.preventDefault();
          el.blur();
        });
        el.addEventListener("change", ev => ev.stopPropagation());
      }
    }
  }

  #ascoltaGuida(html) {
    const cercaGuida = html.querySelector("[data-cerca-guida]");
    if (cercaGuida) {
      cercaGuida.addEventListener("input", () => {
        this._cercaGuida = cercaGuida.value;
        this.#filtraGuida();
      });
      cercaGuida.addEventListener("keydown", ev => {
        if (ev.key !== "Escape" || !cercaGuida.value) return;
        ev.preventDefault();
        ev.stopPropagation();
        this.#chiudiRicercaGuida();
      });
      cercaGuida.addEventListener("change", ev => ev.stopPropagation());
    }
    // Un risultato che porta altrove (una fase, un campo, un ruolo, un eroe) chiude la ricerca prima di agire:
    // così la fase è già visibile quando l'azione la porta in vista. Parole e «Come» lasciano la ricerca aperta.
    html.querySelector("[data-trovati-guida]")?.addEventListener("click", ev => {
      const b = ev.target?.closest?.(".nte-trovato");
      if (b && "chiudi" in b.dataset) this.#chiudiRicercaGuida();
    });
    for (const d of html.querySelectorAll("details[data-glossario]")) {
      d.addEventListener("toggle", () => {
        const n = Number(d.dataset.glossario);
        if (d.open) this._glossarioAperti.add(n);
        else this._glossarioAperti.delete(n);
      });
    }
    for (const d of html.querySelectorAll("details[data-spiega]")) {
      d.addEventListener("toggle", () => {
        const n = Number(d.dataset.spiega);
        if (d.open) this._spiegazioni.add(n);
        else this._spiegazioni.delete(n);
      });
    }
    const cerca = html.querySelector("[data-cerca]");
    if (cerca) {
      cerca.addEventListener("input", () => {
        this._cerca = cerca.value;
        this.#filtra();
      });
      cerca.addEventListener("change", ev => ev.stopPropagation());
    }
    const varianti = html.querySelector("[data-varianti]");
    if (varianti) varianti.addEventListener("toggle", () => { this._variantiAperte = varianti.open; });
    // Un clic dentro una fase la segna come quella su cui si sta lavorando.
    html.addEventListener("click", ev => {
      this._clicGuida = Date.now();
      const sez = ev.target?.closest?.(".nte-fase[data-fase]");
      const n = sez ? Number(sez.dataset.fase) : 0;
      if (n >= 1 && n <= V.FASI.length && n !== this._fase) this.#segnaFase(n);
    });
    const aperti = { ambientazioni: "_ambAperte", parole: "_paroleAperte" };
    for (const d of html.querySelectorAll("[data-extra]")) {
      d.addEventListener("toggle", () => {
        const k = aperti[d.dataset.extra];
        if (k) this[k] = d.open;
      });
    }
  }

  /** Svuota la ricerca della guida e rimette le fasi al loro posto, senza ridisegnare. */
  #chiudiRicercaGuida() {
    this._cercaGuida = "";
    const campo = this.element?.querySelector?.("[data-cerca-guida]");
    if (campo) campo.value = "";
    const root = this.element?.querySelector?.(".nte-guida");
    root?.classList.remove("in-ricerca");
    const box = root?.querySelector("[data-trovati-guida]");
    if (box) box.hidden = true;
  }

  /**
   * I risultati della ricerca della guida, disegnati mentre si scrive (il campo non perde il fuoco).
   * Con almeno due lettere le fasi lasciano il posto ai risultati, divisi per gruppo; ogni risultato è un bottone
   * con la sua azione (scrivere una parola, aprire un ruolo, portare a una fase con la spiegazione aperta).
   */
  #filtraGuida() {
    const root = this.element?.querySelector?.(".nte-guida");
    const box = root?.querySelector("[data-trovati-guida]");
    if (!box || typeof document === "undefined") return;
    const q = this._cercaGuida.trim();
    const attiva = q.replace(/\s/g, "").length >= 2;
    root.classList.toggle("in-ricerca", attiva);
    box.hidden = !attiva;
    box.replaceChildren();
    if (!attiva) return;
    const el = (tag, classe, testo) => {
      const x = document.createElement(tag);
      if (classe) x.className = classe;
      if (testo !== undefined) x.textContent = testo;
      return x;
    };
    const gruppi = V.cercaGuida(this._indiceGuida, q);
    if (!gruppi.length) {
      box.append(el("p", "nte-trovati-nessuno", t("NTE.Cerca.Nessuno", { q })));
      return;
    }
    for (const gr of gruppi) {
      const sez = el("section", "nte-trovati-gruppo");
      const h = el("h4", "", t(`NTE.Cerca.Gruppo.${gr.gruppo}`));
      h.append(el("span", "", String(gr.voci.length + gr.oltre)));
      sez.append(h);
      for (const v of gr.voci) {
        const b = el("button", "nte-trovato");
        b.type = "button";
        for (const [k, val] of Object.entries(v.dati)) b.dataset[k] = val;
        b.append(el("strong", "", v.titolo));
        if (v.testo) b.append(el("span", "", v.testo));
        sez.append(b);
      }
      if (gr.oltre) sez.append(el("p", "nte-trovati-oltre", t("NTE.Cerca.Altri", { n: gr.oltre })));
      box.append(sez);
    }
  }

  /**
   * La ricerca nasconde le voci senza ridisegnare, così il campo non perde il fuoco.
   * Senza ricerca si vedono i ruoli base della categoria; con la ricerca le sfumature di tutto il genere
   * che contengono la parola, divise per ruolo base.
   */
  #filtra() {
    const q = this._cerca.trim().toLowerCase();
    const root = this.element?.querySelector(".nte-guida");
    if (!root) return;
    const filtri = this._filtri || new Map();
    let trovati = 0;
    const risultati = root.querySelector("[data-risultati]");
    if (risultati) {
      for (const b of risultati.querySelectorAll("[data-action='ruolo']")) {
        const mostra = !!q && (filtri.get(b.dataset.ruolo) || "").includes(q);
        b.hidden = !mostra;
        if (mostra) trovati++;
      }
      for (const gr of risultati.querySelectorAll("[data-gruppo]")) gr.hidden = ![...gr.querySelectorAll("[data-action='ruolo']")].some(b => !b.hidden);
      risultati.hidden = !q;
    }
    const normale = root.querySelector("[data-normale]");
    if (normale) normale.hidden = !!q;
    const conta = root.querySelector("[data-conta-ruoli]");
    if (conta) conta.textContent = q ? t("NTE.Compendio.Trovati", { n: trovati }) : conta.dataset.contaRuoli;
    const nessuno = root.querySelector("[data-nessun-ruolo]");
    if (nessuno) nessuno.hidden = !q || trovati > 0;
    root.querySelector(".nte-famiglie")?.classList.toggle("in-ricerca", !!q);
    const fase = root.querySelector('.nte-fase[data-fase="4"]') || root;
    for (const el of fase.querySelectorAll("[data-filtro]")) el.hidden = !!q && !el.dataset.filtro.includes(q);
    for (const sez of fase.querySelectorAll("[data-sezione]")) {
      const voci = sez.querySelectorAll("[data-filtro]");
      sez.hidden = !!q && voci.length > 0 && [...voci].every(v => v.hidden);
    }
  }

  #ridisegna() {
    clearTimeout(this._timer);
    this.render({ parts: this._guida ? ["scheda", "guida"] : ["scheda"] });
  }

  #rinvia() {
    clearTimeout(this._timer);
    this._timer = setTimeout(() => {
      if (this.rendered && this._aperto === null) this.#ridisegna();
    }, 150);
  }

  #impostaCampo(campo) {
    if (this._campo === campo) return;
    this._campo = campo;
    if (this._guida && this.rendered) this.render({ parts: ["guida"] });
  }

  async _onClose(options) {
    clearTimeout(this._timer);
    return super._onClose(options);
  }

  /* -------------------------------------------- */
  /*  Esagoni                                     */
  /* -------------------------------------------- */

  async #chiudiEsagono(i, valore, avanza) {
    if (this._aperto !== i) return;
    this._aperto = null;
    const alv = A.normalizza(this.actor.system.alveare);
    const testo = String(valore ?? "").trim();
    if (testo === alv[i].testo) {
      if (avanza) this.#ridisegna();
      else this.#rinvia();
      return;
    }
    const eraVuoto = !alv[i].testo;
    alv[i] = testo ? V.cambiaTesto(alv[i], testo, A.tipoDi(i)) : A.vuoto();
    if (avanza && this._guida && eraVuoto && testo) {
      const liberi = A.postiLiberi(A.tipoDi(i), alv, this._varianti);
      if (liberi.length) {
        this._aperto = liberi[0];
        this._campo = `esagono:${liberi[0]}`;
      }
    }
    await this.actor.update({ "system.alveare": alv });
  }

  async #mettiTratto(testo, tipo, alt) {
    const alv = A.normalizza(this.actor.system.alveare);
    let i = null;
    const attivo = this._campo?.startsWith("esagono:") ? Number(this._campo.slice(8)) : null;
    if (attivo !== null) {
      const k = alv[attivo].testo ? A.tipoDi(attivo) : A.tipoAccettato(attivo, alv, this._varianti);
      if (k && (!tipo || k === tipo)) i = attivo;
    }
    if (i === null && tipo === "archetipo") i = 0;
    if (i === null) {
      for (const k of (tipo ? [tipo] : ["qualita", "abilita"])) {
        const liberi = A.postiLiberi(k, alv, this._varianti);
        if (liberi.length) {
          i = liberi[0];
          break;
        }
      }
    }
    if (i === null) {
      ui.notifications.info(t("NTE.Guida.NessunPosto"));
      return;
    }
    const eraVuoto = !alv[i].testo;
    alv[i] = V.cambiaTesto(alv[i], testo, A.tipoDi(i), { alt: alt || "" });
    this._aperto = null;
    if (eraVuoto) {
      const liberi = A.postiLiberi(A.tipoDi(i), alv, this._varianti);
      this._campo = liberi.length ? `esagono:${liberi[0]}` : `esagono:${i}`;
    } else this._campo = `esagono:${i}`;
    await this.actor.update({ "system.alveare": alv });
  }

  async #aggiornaVoce(lista, i, patch) {
    if (!LISTE.includes(lista)) return;
    const arr = foundry.utils.deepClone(this.actor.system[lista] ?? []);
    if (!arr[i]) return;
    Object.assign(arr[i], patch);
    await this.actor.update({ [`system.${lista}`]: arr });
  }

  /* -------------------------------------------- */
  /*  Azioni della scheda                         */
  /* -------------------------------------------- */

  static #onModo(event, target) {
    if (!this.isEditable) return;
    this._modo = target.dataset.modo === "modifica" ? "modifica" : "gioco";
    if (this._modo === "gioco" && this._guida) return EroeSheet.#onGuida.call(this);
    this._aperto = null;
    this.render();
  }

  static #onGuida() {
    if (!this.isEditable) return;
    this._guida = !this._guida;
    if (this._guida) {
      this._modo = "modifica";
      const sys = this.actor.system;
      this._fase = V.faseIniziale(V.checklist(this.actor.name, sys, this._varianti, t), A.normalizza(sys.alveare));
      this._scorriFase = this._fase > 1 ? this._fase : null;
    }
    this._campo = null;
    this._aperto = null;
    this.#allarga(this._guida);
    this.render();
  }

  /** Aggiunge o toglie la larghezza della guida, rispettando la misura che il giocatore ha dato alla finestra. */
  #allarga(conGuida) {
    const guida = Math.round(LARGHEZZA_GUIDA * fattore());
    const ora = typeof this.position?.width === "number" ? this.position.width : misura(LARGHEZZA, "w");
    const base = misura(LARGHEZZA, "w");
    const larghezza = conGuida ? ora + guida : Math.max(base, ora - guida);
    this.setPosition({ width: misura(larghezza, "w", 1) });
  }

  static #onEsagono(event, target) {
    const i = Number(target.dataset.indice);
    const alv = A.normalizza(this.actor.system.alveare);
    if (!(this.isEditable && this._modo === "modifica")) {
      // In Gioco un tratto entra nella prova o ne esce; senza una prova aperta ne parte una libera.
      if (!this.actor.isOwner || !alv[i]?.testo) return;
      const ora = this._prova;
      if (ora?.fase === "mano") return;
      this._prova = P.alternaTratto(!ora || ora.fase === "chiusa" ? P.nuova() : ora, i);
      this.render({ parts: ["scheda"] });
      return;
    }
    clearTimeout(this._timer);
    this._campo = `esagono:${i}`;
    const bloccato = this._guida && !alv[i].testo && !A.tipoAccettato(i, alv, this._varianti);
    this._aperto = bloccato ? null : i;
    this.#ridisegna();
  }

  /** Menu del tasto destro: si scrive nel tratto, anche in Gioco. */
  static #onModificaTratto(event, target) {
    if (!this.isEditable) return;
    const i = Number(target.dataset.indice);
    clearTimeout(this._timer);
    this._campo = `esagono:${i}`;
    this._aperto = i;
    this.#ridisegna();
  }

  /** Menu del tasto destro: il +1 si mette o si toglie. */
  static async #onRafforzo(event, target) {
    if (!this.isEditable) return;
    const i = Number(target.dataset.indice);
    const alv = A.normalizza(this.actor.system.alveare);
    if (!alv[i]?.testo) return;
    alv[i].rafforzato = !alv[i].rafforzato;
    await this.actor.update({ "system.alveare": alv });
  }

  /** Menu del tasto destro: il tratto si svuota (parola, simbolo e +1), dopo una conferma. */
  static async #onSvuota(event, target) {
    if (!this.isEditable) return;
    const i = Number(target.dataset.indice);
    const alv = A.normalizza(this.actor.system.alveare);
    if (!alv[i]?.testo) return;
    const ok = await foundry.applications.api.DialogV2.confirm({
      window: { title: t("NTE.Esagono.Menu.Svuota") },
      content: `<p>${escapeHtml(t("NTE.Esagono.Menu.SvuotaDomanda", { tratto: alv[i].testo }))}</p>`
    });
    if (!ok) return;
    alv[i] = A.vuoto();
    if (this._aperto === i) this._aperto = null;
    await this.actor.update({ "system.alveare": alv });
  }

  /**
   * Il menu del tasto destro sugli esagoni, in Gioco e in Modifica: quello che si può cambiare di un tratto.
   * Foundry 14 vuole label, onClick e visible; Foundry 13 name, callback e condition.
   */
  #vociEsagono() {
    const nuovo = (game.release?.generation ?? 13) >= 14;
    const tratto = el => A.normalizza(this.actor.system.alveare)[Number(el?.dataset?.indice)] ?? A.vuoto();
    const voce = (label, icona, visibile, azione) => {
      const vede = el => this.isEditable && visibile(el, tratto(el));
      const fa = (ev, el) => azione.call(this, ev, el);
      return nuovo
        ? { label, icon: `<i class="fa-solid ${icona}"></i>`, visible: vede, onClick: fa }
        : { name: label, icon: `<i class="fa-solid ${icona}"></i>`, condition: vede, callback: el => fa(null, el) };
    };
    const scrivibile = (el, e) => {
      if (e.testo) return false;
      const alv = A.normalizza(this.actor.system.alveare);
      return !this._guida || !!A.tipoAccettato(Number(el.dataset.indice), alv, this._varianti);
    };
    return [
      voce("NTE.Esagono.Menu.Modifica", "fa-pen", (el, e) => !!e.testo, EroeSheet.#onModificaTratto),
      voce("NTE.Esagono.Menu.Scrivi", "fa-pen", scrivibile, EroeSheet.#onModificaTratto),
      voce("NTE.Esagono.Menu.Rafforza", "fa-circle-plus", (el, e) => !!e.testo && !e.rafforzato, EroeSheet.#onRafforzo),
      voce("NTE.Esagono.Menu.TogliRafforzo", "fa-circle-minus", (el, e) => !!e.testo && !!e.rafforzato, EroeSheet.#onRafforzo),
      voce("NTE.Esagono.Menu.Simbolo", "fa-shapes", (el, e) => !!e.testo, EroeSheet.#onSimbolo),
      voce("NTE.Esagono.Menu.Colore", "fa-palette", (el, e) => !!e.testo, EroeSheet.#onColoreCella),
      voce("NTE.Esagono.Menu.Svuota", "fa-eraser", (el, e) => !!e.testo, EroeSheet.#onSvuota)
    ];
  }

  static #onRitratto() {
    if (!(this.isEditable && this._modo === "modifica")) return;
    const FP = foundry.applications?.apps?.FilePicker?.implementation ?? globalThis.FilePicker;
    const fp = new FP({
      type: "image",
      current: this.actor.img,
      callback: path => this.actor.update({ img: path })
    });
    fp.browse();
  }

  static async #onColore(event, target) {
    if (!this.isEditable) return;
    await this.actor.update({ "system.colore": target.dataset.colore || "" });
  }

  static async #onStato(event, target) {
    const k = target.dataset.stato;
    if (!this.isEditable || !STATI.includes(k)) return;
    await this.actor.update({ [`system.${k}`]: !this.actor.system[k] });
  }

  /** «Nuova prova»: una prova libera nella scheda. Una prova già estratta e non chiusa resta dov'è. */
  static #onProva() {
    if (!this.actor.isOwner) return;
    if (this._prova?.fase !== "mano") this._prova = P.nuova();
    return this.vaiAllaProva();
  }

  #cambiaProva(fn) {
    const s = this._prova;
    if (!s || !this.actor.isOwner) return;
    this._prova = fn(s);
    this.render({ parts: ["scheda"] });
  }

  static #onProvaTratto(event, target) {
    this.#cambiaProva(s => P.alternaTratto(s, Number(target.dataset.indice)));
  }

  static #onProvaVoce(event, target) {
    this.#cambiaProva(s => P.alternaVoce(s, target.dataset.tipo, Number(target.dataset.indice)));
  }

  static #onProvaContatore(event, target) {
    this.#cambiaProva(s => P.contatore(s, target.dataset.chiave, Number(target.dataset.delta)));
  }

  /** Prova cruciale, prova di gruppo, aiuti confusi: bottoni che si accendono e si spengono. */
  static #onProvaOpzione(event, target) {
    this.#cambiaProva(s => P.opzione(s, target.dataset.chiave));
  }

  /** Spesa dei ○ in più: un tratto da rafforzare prende un ○ da «Migliora l'esito», un altro clic lo restituisce. */
  static #onProvaRafforza(event, target) {
    this.#cambiaProva(s => P.rafforzaTratto(s, target.dataset.indice));
  }

  /** Spesa dei ●: + e − spostano un ● fra «Complica la scena» e sventura, adrenalina, confusione. */
  static #onProvaNero(event, target) {
    this.#cambiaProva(s => P.spostaNero(s, target.dataset.uso, target.dataset.delta));
  }

  static #onProvaDifficolta(event, target) {
    this.#cambiaProva(s => P.difficolta(s, target.dataset.valore));
  }

  static #onProvaPericolo(event, target) {
    this.#cambiaProva(s => P.pericolo(s, target.dataset.valore));
  }

  static #onProvaQuanti(event, target) {
    this.#cambiaProva(s => P.quanti(s, target.dataset.n));
  }

  static #onProvaEstrai() {
    const s = this._prova;
    if (!s || s.fase !== "componi") return;
    const sys = this.actor.system;
    const ctx = P.contesto(s, sys, { t });
    if (!ctx.puoEstrarre) return;
    this.#cambiaProva(x => {
      this._anima = 0;
      return P.estrai(x, sys, ctx.quanti, caso);
    });
  }

  static #onProvaRischia() {
    this.#cambiaProva(s => {
      const dopo = P.rischia(s, caso);
      if (dopo !== s) this._anima = s.primi.length;
      return dopo;
    });
  }

  /** Chiudere la prova: gli effetti sulla scheda, il riepilogo in chat, i ● al narratore se ne ha. */
  static async #onProvaChiudi() {
    const s = this._prova;
    if (!s || s.fase !== "mano" || !this.actor.isOwner) return;
    const actor = this.actor;
    const r = P.chiudi(s, actor.system, actor.name, t);
    this._prova = r.stato;
    await actor.update(r.update);
    const content = await renderizza(percorso("templates/chat/prova.hbs"), r.dati);
    await ChatMessage.create({
      speaker: ChatMessage.getSpeaker({ actor }),
      content,
      flags: {
        [SISTEMA]: {
          prova: true,
          alNarratore: r.alNarratore ? { n: r.alNarratore, eroe: actor.name, uuid: actor.uuid, motivo: s.rischiato ? "rischio" : "complicazione", obiettivo: r.dati.obiettivo } : null
        }
      }
    });
    this.render({ parts: ["scheda"] });
  }

  static #onProvaAnnulla() {
    this._prova = null;
    this.render({ parts: ["scheda"] });
  }

  static async #onAggiungi(event, target) {
    const lista = target.dataset.lista;
    if (!LISTE.includes(lista)) return;
    if (lista === "sventure" ? !game.user.isGM : !this.isEditable) return;
    const nuove = { risorse: { nome: "", rara: false }, sventure: { nome: "", gettoni: 1 }, cicatrici: { nome: "" } };
    const arr = foundry.utils.deepClone(this.actor.system[lista] ?? []);
    arr.push(nuove[lista]);
    await this.actor.update({ [`system.${lista}`]: arr });
  }

  static async #onTogli(event, target) {
    const lista = target.dataset.lista;
    if (!LISTE.includes(lista)) return;
    if (lista === "sventure" ? !game.user.isGM : !this.isEditable) return;
    const arr = foundry.utils.deepClone(this.actor.system[lista] ?? []);
    arr.splice(Number(target.dataset.indice), 1);
    await this.actor.update({ [`system.${lista}`]: arr });
  }

  static async #onRara(event, target) {
    if (!this.isEditable) return;
    const i = Number(target.dataset.indice);
    const r = this.actor.system.risorse?.[i];
    if (r) await this.#aggiornaVoce("risorse", i, { rara: !r.rara });
  }

  static async #onGettoni(event, target) {
    if (!game.user.isGM) return;
    const i = Number(target.dataset.indice);
    const s = this.actor.system.sventure?.[i];
    if (!s) return;
    const n = Math.max(1, s.gettoni + Number(target.dataset.delta || 0));
    await this.#aggiornaVoce("sventure", i, { gettoni: n });
  }

  /* -------------------------------------------- */
  /*  Azioni della guida                          */
  /* -------------------------------------------- */

  static #onCampo(event, target) {
    const campo = target.dataset.campo;
    this._sezione = "crea";
    const alv = A.normalizza(this.actor.system.alveare);
    this._aperto = null;
    if (["archetipo", "qualita", "abilita"].includes(campo)) {
      let i = campo === "archetipo" ? 0 : null;
      if (i === null) {
        const liberi = A.postiLiberi(campo, alv, this._varianti);
        if (liberi.length) i = liberi[0];
        else {
          const pieni = alv.map((e, j) => j).filter(j => alv[j].testo && A.tipoDi(j) === campo);
          i = pieni.length ? pieni[0] : (campo === "qualita" ? 1 : 7);
        }
      }
      this._campo = `esagono:${i}`;
      this._aperto = this._modo === "modifica" && (alv[i].testo || A.tipoAccettato(i, alv, this._varianti)) ? i : null;
      this.#ridisegna();
      return;
    }
    this._campo = campo;
    this.#ridisegna();
    const sel = { frase: "[name='system.frase']", nome: "[name='name']", rischio: "[name='system.rischio']", risorse: "[data-risorsa]" }[campo];
    if (sel) setTimeout(() => this.element?.querySelector(sel)?.focus(), 50);
  }

  static #onAmbiente(event, target) {
    this._ambiente = target.dataset.ambiente;
    this.render({ parts: ["guida"] });
  }

  static #onGenere(event, target) {
    const { g } = V.scegliRuolo(GENERI, target.dataset.genere, null, null);
    if (!g) return;
    this._genere = g.id;
    this._famiglia = g.famiglie[0]?.id ?? "";
    this._ruolo = null;
    this._base = null;
    this.render({ parts: ["guida"] });
  }

  static #onFamiglia(event, target) {
    this._famiglia = target.dataset.famiglia;
    this._ruolo = null;
    this._base = null;
    this.render({ parts: ["guida"] });
  }

  /** Un clic apre il ruolo base e le sue sfumature, un altro lo chiude. */
  static #onBase(event, target) {
    const aperto = target.getAttribute("aria-pressed") === "true";
    this._base = aperto ? null : target.dataset.base;
    this._ruolo = null;
    this.render({ parts: ["guida"] });
  }

  /** «Come te la cavi?»: ogni parola si accende e si spegne; «Tutti» le spegne tutte. */
  static #onCome(event, target) {
    const w = target.dataset.parola;
    this._sezione = "crea";
    if (!w) this._come = [];
    else this._come = this._come.includes(w) ? this._come.filter(x => x !== w) : this._come.concat(w);
    this.render({ parts: ["guida"] });
  }

  /** La forma del ruolo che vale per tutti: decide il nome e le qualità che vanno nell'alveare. */
  static #onForma(event, target) {
    this._forma = target.dataset.forma === "f" ? "f" : "m";
    this.render({ parts: ["guida"] });
  }

  /**
   * Un clic sceglie la sfumatura, un altro la toglie. Dalla ricerca e da «Somiglia a» il ruolo porta con sé
   * la sua categoria e il suo ruolo base, e la ricerca si chiude per mostrarlo al suo posto.
   */
  static #onRuolo(event, target) {
    const id = target.dataset.ruolo;
    const daFuori = "daFuori" in target.dataset;
    this._sezione = "crea";
    this._ruolo = !daFuori && this._ruolo === id ? null : id;
    if (target.dataset.famiglia) this._famiglia = target.dataset.famiglia;
    if (target.dataset.base) this._base = target.dataset.base;
    if (daFuori) this._cerca = "";
    this._mostraRuolo = !!this._ruolo;
    this.render({ parts: ["guida"] });
  }

  /** La mappa delle fasi e i bottoni «Avanti» portano a una fase senza ridisegnare. */
  static #onFase(event, target) {
    const n = Number(target.dataset.fase);
    if (this._cercaGuida.trim()) this.#chiudiRicercaGuida();
    // Da un'altra sezione (dalla ricerca): si torna alla creazione e la fase entra nella vista dopo il disegno.
    if (this._sezione !== "crea") {
      this._sezione = "crea";
      if (n >= 1 && n <= V.FASI.length) this._fase = n;
      if ("spiega" in target.dataset) this._spiegazioni.add(n);
      if (target.dataset.apri === "varianti") this._variantiAperte = true;
      this._scorriFase = n;
      this.render({ parts: ["guida"] });
      return;
    }
    if (n >= 1 && n <= V.FASI.length) this.#segnaFase(n);
    // Dalla ricerca: la fase arriva con la sua spiegazione aperta, o con la tendina delle varianti aperta.
    const root = this.element?.querySelector(".nte-guida");
    if ("spiega" in target.dataset) {
      this._spiegazioni.add(n);
      const d = root?.querySelector(`details[data-spiega="${n}"]`);
      if (d) d.open = true;
    }
    if (target.dataset.apri === "varianti") {
      this._variantiAperte = true;
      const d = root?.querySelector("[data-varianti]");
      if (d) d.open = true;
    }
    this.#mostraFase(n);
  }

  /** Un eroe d'esempio, dalla sua sezione o dalla ricerca: si vede sotto l'elenco, come sulla scheda. */
  static #onVediEroe(event, target) {
    const id = target.dataset.id;
    if (!id) return;
    this._sezione = "eroi";
    this._eroeVisto = id;
    this._scorriEroe = true;
    this.render({ parts: ["guida"] });
  }

  /** Le sezioni della guida: creazione, eroi d'esempio, glossario. */
  static #onSezione(event, target) {
    const k = target.dataset.sezione;
    if (!SEZIONI.includes(k)) return;
    if (this._cercaGuida.trim()) this.#chiudiRicercaGuida();
    if (k === this._sezione) return;
    this._sezione = k;
    this.render({ parts: ["guida"] });
  }

  /** Dalla ricerca, una voce del glossario: la sua sezione, con la voce in vista. */
  static #onVoceGlossario(event, target) {
    this._sezione = "glossario";
    this._scorriVoce = target.dataset.voce || null;
    const gruppo = GLOSSARIO.findIndex(gr => gr.voci.some(v => v[0] === this._scorriVoce));
    if (gruppo >= 0) this._glossarioAperti.add(gruppo);
    this.render({ parts: ["guida"] });
  }

  /** Un ruolo a caso: fra i ruoli base che si vedono nella categoria o, con la ricerca, fra quelli trovati. */
  static async #onRuoloCaso() {
    let scelta = null;
    if (this._cerca.trim()) {
      const root = this.element?.querySelector(".nte-guida [data-risultati]");
      const visibili = [...(root?.querySelectorAll("[data-action='ruolo']") || [])].filter(b => !b.hidden && !b.closest("[hidden]"));
      const altri = visibili.filter(x => x.dataset.ruolo !== this._ruolo);
      const pool = altri.length ? altri : visibili;
      const b = pool[Math.floor(Math.random() * pool.length)];
      if (b) scelta = { id: b.dataset.ruolo, famiglia: b.dataset.famiglia, base: b.dataset.base };
      this._cerca = "";
    } else {
      const generi = V.conRuoli(GENERI, this._genere, await ruoliGenere(this._genere));
      const { f } = V.scegliRuolo(generi, this._genere, this._famiglia, null);
      const tutti = V.basiVisibili(f, V.comeScelte(f, this._come), null).flatMap(b => b.ruoli);
      const altri = tutti.filter(r => r.id !== this._ruolo);
      const r = (altri.length ? altri : tutti)[Math.floor(Math.random() * (altri.length || tutti.length))];
      if (r) scelta = { id: r.id, famiglia: f.id, base: r.base };
    }
    if (!scelta) return;
    this._ruolo = scelta.id;
    if (scelta.famiglia) this._famiglia = scelta.famiglia;
    if (scelta.base) this._base = scelta.base;
    this._mostraRuolo = true;
    this.render({ parts: ["guida"] });
  }

  /** Mette nell'alveare archetipo, 3 qualità e 4 abilità del ruolo; il riquadro in alto permette di annullare. */
  static async #onUsaRuolo(event, target) {
    if (!this.isEditable) return;
    const generi = V.conRuoli(GENERI, this._genere, await ruoliGenere(this._genere));
    const { r } = V.scegliRuolo(generi, this._genere, this._famiglia, target.dataset.ruolo);
    if (!r) return;
    this._precedente = { "system.alveare": foundry.utils.deepClone(this.actor.system.alveare) };
    this._annulla = t("NTE.Guida.CopiataRuolo", { nome: V.formaRuolo(r, this._forma).nome });
    this._aperto = null;
    this._campo = null;
    this._fase = 5;
    this._scorriFase = 5;
    await this.actor.update({ "system.alveare": A.daTratti(V.trattiRuolo(r, this._forma)) });
  }

  static #onGruppoAlt(event, target) {
    const k = target.dataset.chiave;
    this._altAperto = this._altAperto === k ? null : k;
    this.render({ parts: ["guida"] });
  }

  static async #onEsempio(event, target) {
    if (!this.isEditable) return;
    const { testo, tipo, alt, cat } = target.dataset;
    if (cat === "frase") {
      this._campo = "frase";
      return this.actor.update({ "system.frase": testo });
    }
    if (cat === "nome") {
      this._campo = "nome";
      return this.actor.update({ name: testo });
    }
    if (cat === "risorsa") {
      const arr = foundry.utils.deepClone(this.actor.system.risorse ?? []);
      let j = this._risorsaAttiva >= 0 && this._risorsaAttiva < arr.length && this._campo === "risorse" ? this._risorsaAttiva : arr.findIndex(r => !String(r.nome).trim());
      if (j < 0) {
        arr.push({ nome: "", rara: false });
        j = arr.length - 1;
      }
      arr[j].nome = testo;
      const prossimo = arr.findIndex(r => !String(r.nome).trim());
      this._risorsaAttiva = prossimo >= 0 ? prossimo : j;
      this._campo = "risorse";
      return this.actor.update({ "system.risorse": arr });
    }
    return this.#mettiTratto(testo, tipo || null, alt || "");
  }

  static #onVariante(event, target) {
    const k = target.dataset.chiave;
    const v = this._varianti;
    if (k === "meno" || k === "piu") v.conta = v.conta === k ? "otto" : k;
    else if (k === "lezione" || k === "cicatrice") v[k] = !v[k];
    this.#ridisegna();
  }

  static async #onUsaScheda(event, target) {
    if (!this.isEditable) return;
    const s = V.trovaScheda(SCHEDE, target.dataset.id);
    if (!s) return;
    const sys = this.actor.system;
    this._precedente = {
      name: this.actor.name,
      "system.frase": sys.frase,
      "system.alveare": foundry.utils.deepClone(sys.alveare),
      "system.risorse": foundry.utils.deepClone(sys.risorse)
    };
    this._annulla = t("NTE.Guida.Copiata", { nome: s.nome });
    const risorse = (s.risorse || []).slice(0, 5).map(nome => ({ nome, rara: false }));
    while (risorse.length < 5) risorse.push({ nome: "", rara: false });
    this._aperto = null;
    this._campo = null;
    this._fase = 5;
    this._scorriFase = 5;
    this._sezione = "crea";
    await this.actor.update({ name: s.nome, "system.frase": s.frase || "", "system.alveare": A.daTratti(s.tratti), "system.risorse": risorse });
  }

  static async #onAnnullaCopia() {
    const p = this._precedente;
    this._precedente = null;
    this._annulla = "";
    if (p) await this.actor.update(p);
    else this.render();
  }

  static #onChiudiAnnulla() {
    this._precedente = null;
    this._annulla = "";
    this.render();
  }

  /**
   * Ricomincia: una finestra chiede cosa svuotare (di serie alveare, frase e rischio, risorse).
   * Dopo si può annullare dall'avviso; se si svuota l'alveare si apre la creazione guidata per rifarlo.
   */
  static async #onRicomincia() {
    if (!this.isEditable) return;
    const narratore = !!game.user.isGM;
    const scelte = await this.#chiediReset(narratore);
    if (!scelte || typeof scelte !== "object") return;
    const ritratto = this.actor.constructor?.DEFAULT_ICON ?? globalThis.CONST?.DEFAULT_TOKEN ?? "icons/svg/mystery-man.svg";
    const { dati, prima } = V.reset(this.actor, scelte, { narratore, ritratto });
    if (!Object.keys(dati).length) {
      ui.notifications.info(t("NTE.Reset.Nessuna"));
      return;
    }
    this._precedente = prima;
    this._annulla = t("NTE.Reset.Fatto", { parti: V.nomiReset(scelte, t, narratore).join(", ") });
    this._aperto = null;
    this._campo = null;
    if (scelte.alveare) {
      this._fase = 1;
      this._scorriFase = 1;
      this._modo = "modifica";
      if (!this._guida) {
        this._guida = true;
        this.#allarga(true);
      }
    }
    await this.actor.update(dati);
  }

  async #chiediReset(narratore) {
    const DialogV2 = foundry.applications?.api?.DialogV2;
    if (!DialogV2) return null;
    const voce = k => {
      const chiave = `NTE.Reset.Parte.${k}${k === "segni" && !narratore ? "Giocatore" : ""}`;
      return `<label class="nte-spunta"><input type="checkbox" name="${k}"${V.RESET_DI_SERIE[k] ? " checked" : ""}><span>${escapeHtml(t(chiave))}</span></label>`;
    };
    const content = contenutoFinestra(`<div class="nte-reset"><p class="nte-nota">${escapeHtml(t("NTE.Reset.Spiega"))}</p>`
      + `<div class="nte-reset-parti">${V.PARTI_RESET.map(voce).join("")}</div></div>`);
    return DialogV2.wait({
      window: { title: t("NTE.Reset.Titolo"), icon: "fa-solid fa-arrows-rotate" },
      classes: ["nte", "nte-finestra-reset"],
      position: { width: 420 },
      content,
      rejectClose: false,
      buttons: [
        {
          action: "svuota",
          label: t("NTE.Reset.Conferma"),
          icon: "fa-solid fa-arrows-rotate",
          default: true,
          callback: (event, button) => Object.fromEntries(V.PARTI_RESET.map(k => [k, !!button.form?.elements?.[k]?.checked]))
        },
        { action: "annulla", label: t("NTE.Reset.Annulla"), icon: "fa-solid fa-xmark" }
      ]
    });
  }

  /**
   * Il simbolo di un esagono: una finestra per sceglierlo (o lasciarlo alle parole del tratto, o toglierlo)
   * e per il suo colore; il colore può valere per tutti i simboli dell'eroe. Si apre dal menu del tasto destro.
   */
  static async #onSimbolo(event, target) {
    if (!this.isEditable) return;
    const i = Number(target.dataset.indice);
    const sys = this.actor.system;
    const alv = A.normalizza(sys.alveare);
    if (!alv[i]?.testo) return;
    const risposta = await this.#chiediSimbolo(alv[i], A.tipoDi(i), sys);
    if (!risposta || typeof risposta !== "object") return;
    await this.actor.update({ "system.alveare": V.conSimbolo(alv, i, V.letturaSimbolo(risposta)) });
  }

  async #chiediSimbolo(e, tipo, sys) {
    const DialogV2 = foundry.applications?.api?.DialogV2;
    if (!DialogV2) return null;
    const colori = NTE.colori.concat(NTE.coloriSimboli).map(c => ({ valore: c.valore, etichetta: t(`NTE.Colore.${c.nome}`) }));
    const dati = V.sceltaSimbolo(e, tipo, { accento: sys.colore || NTE.coloreDiSerie, colori, t });
    const content = contenutoFinestra(await renderizza(percorso("templates/eroe/simbolo.hbs"), dati));
    const leggi = form => {
      const el = form?.elements ?? {};
      return { simbolo: el.simbolo?.value ?? "", colore: el.colore?.value ?? "", coloreLibero: el.coloreLibero?.value ?? "", perTutti: !!el.perTutti?.checked };
    };
    return DialogV2.wait({
      window: { title: t("NTE.Simbolo.Titolo"), icon: "fa-solid fa-shapes" },
      classes: ["nte", "nte-finestra-simbolo"],
      position: { width: 640 },
      content,
      rejectClose: false,
      render: (ev, dialog) => {
        const root = dialog?.querySelector ? dialog : (dialog?.element ?? ev?.target?.element);
        if (root?.querySelector) seguiSceltaSimbolo(root);
      },
      buttons: [
        { action: "applica", label: t("NTE.Simbolo.Applica"), icon: "fa-solid fa-check", default: true, callback: (event, button) => leggi(button.form) },
        { action: "annulla", label: t("NTE.Simbolo.Annulla"), icon: "fa-solid fa-xmark" }
      ]
    });
  }

  /** Il colore di una sola cella: dal menu del tasto destro, una finestra con l'anteprima e i campioni. */
  static async #onColoreCella(event, target) {
    if (!this.isEditable) return;
    const i = Number(target.dataset.indice);
    const sys = this.actor.system;
    const alv = A.normalizza(sys.alveare);
    if (!alv[i]?.testo) return;
    const risposta = await this.#chiediColore(alv[i], A.tipoDi(i), sys);
    if (!risposta || typeof risposta !== "object") return;
    await this.actor.update({ "system.alveare": V.conColore(alv, i, V.letturaColore(risposta)) });
  }

  async #chiediColore(e, tipo, sys) {
    const DialogV2 = foundry.applications?.api?.DialogV2;
    if (!DialogV2) return null;
    const colori = NTE.coloriCelle.map(c => ({ valore: c.valore, etichetta: t(`NTE.Colore.${c.nome}`) }));
    const dati = V.sceltaColore(e, tipo, { accento: sys.colore || NTE.coloreDiSerie, colori, t });
    const content = contenutoFinestra(await renderizza(percorso("templates/eroe/colore.hbs"), dati));
    const leggi = form => {
      const el = form?.elements ?? {};
      return { colore: el.colore?.value ?? "", coloreLibero: el.coloreLibero?.value ?? "" };
    };
    return DialogV2.wait({
      window: { title: t("NTE.ColoreCella.Titolo"), icon: "fa-solid fa-palette" },
      classes: ["nte", "nte-finestra-simbolo", "nte-finestra-colore"],
      position: { width: 520 },
      content,
      rejectClose: false,
      render: (ev, dialog) => {
        const root = dialog?.querySelector ? dialog : (dialog?.element ?? ev?.target?.element);
        if (root?.querySelector) seguiSceltaColore(root);
      },
      buttons: [
        { action: "applica", label: t("NTE.ColoreCella.Applica"), icon: "fa-solid fa-check", default: true, callback: (event, button) => leggi(button.form) },
        { action: "annulla", label: t("NTE.ColoreCella.Annulla"), icon: "fa-solid fa-xmark" }
      ]
    });
  }

  static #onConcludi() {
    this._guida = false;
    this._modo = "gioco";
    this._campo = null;
    this._aperto = null;
    this._annulla = "";
    this._precedente = null;
    this.#allarga(false);
    this.render();
  }
}
