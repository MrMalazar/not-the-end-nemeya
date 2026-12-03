import { SISTEMA, NTE, percorso, precarica, t } from "./config.mjs";
import { EroeData } from "./data/eroe.mjs";
import { SfidaData } from "./data/sfida.mjs";
import { EroeSheet } from "./sheets/eroe-sheet.mjs";
import { SfidaSheet } from "./sheets/sfida-sheet.mjs";
import { ProvaApp } from "./apps/prova.mjs";
import { SacchettoLibero } from "./apps/sacchetto-libero.mjs";
import { GettoniNarratore, registraGettoni } from "./apps/gettoni-narratore.mjs";
import { LibreriaSfide } from "./apps/libreria-sfide.mjs";
import { DIMENSIONI, aggiornaDimensioni } from "./apps/dimensione.mjs";

Hooks.once("init", () => {
  CONFIG.NTE = NTE;
  CONFIG.Actor.dataModels.eroe = EroeData;
  CONFIG.Actor.dataModels.sfida = SfidaData;

  const ConfigScheda = foundry.applications?.apps?.DocumentSheetConfig;
  const ClasseAttore = foundry.documents?.Actor ?? globalThis.Actor;
  const registra = (classe, opzioni) => {
    if (ConfigScheda?.registerSheet && ClasseAttore) ConfigScheda.registerSheet(ClasseAttore, SISTEMA, classe, opzioni);
    else (foundry.documents?.collections?.Actors ?? globalThis.Actors).registerSheet(SISTEMA, classe, opzioni);
  };
  registra(EroeSheet, { types: ["eroe"], makeDefault: true, label: "NTE.Scheda.Eroe" });
  registra(SfidaSheet, { types: ["sfida"], makeDefault: true, label: "NTE.Scheda.Sfida" });

  game.settings.register(SISTEMA, "probabilita", {
    name: "NTE.Impostazioni.Probabilita.Nome",
    hint: "NTE.Impostazioni.Probabilita.Suggerimento",
    scope: "client",
    config: true,
    type: Boolean,
    default: false
  });

  game.settings.register(SISTEMA, "confermaEstrazione", {
    name: "NTE.Impostazioni.Conferma.Nome",
    hint: "NTE.Impostazioni.Conferma.Suggerimento",
    scope: "client",
    config: true,
    type: Boolean,
    default: false
  });

  game.settings.register(SISTEMA, "dimensione", {
    name: "NTE.Impostazioni.Dimensione.Nome",
    hint: "NTE.Impostazioni.Dimensione.Suggerimento",
    scope: "client",
    config: true,
    type: String,
    choices: Object.fromEntries(DIMENSIONI.map(d => [d, `NTE.Dimensione.${d}`])),
    default: "media",
    onChange: d => aggiornaDimensioni(d)
  });

  game.settings.register(SISTEMA, "gettoni", {
    scope: "world",
    config: false,
    type: Object,
    default: { voci: [] },
    onChange: () => GettoniNarratore.aggiorna()
  });

  precarica([
    percorso("templates/eroe/scheda.hbs"),
    percorso("templates/eroe/guida.hbs"),
    percorso("templates/eroe/simbolo.hbs"),
    percorso("templates/sfida/scheda.hbs"),
    percorso("templates/chat/richiesta.hbs"),
    percorso("templates/apps/prova.hbs"),
    percorso("templates/apps/sacchetto.hbs"),
    percorso("templates/apps/gettoni.hbs"),
    percorso("templates/apps/libreria.hbs"),
    percorso("templates/chat/prova.hbs"),
    percorso("templates/chat/sacchetto.hbs")
  ]);

  game.nte = {
    prova: actor => ProvaApp.perAttore(actor).render({ force: true }),
    sacchetto: () => SacchettoLibero.apri(),
    gettoni: () => GettoniNarratore.apri(),
    sfide: () => LibreriaSfide.apri()
  };
});

/**
 * Gruppo «Nemeya» nella barra dei controlli in alto a sinistra, con il marchio come icona.
 * Dentro ci sono i bottoni speciali: la prova del proprio eroe, il sacchetto libero e, per il narratore, i suoi gettoni e la libreria delle sfide.
 * Sono tutti bottoni che aprono una finestra: il gruppo non ha uno strumento attivo e non cambia il livello della scena,
 * quindi i token restano selezionabili come prima.
 */
Hooks.on("getSceneControlButtons", controls => {
  try {
    if (!controls || Array.isArray(controls)) return;
    controls.nemeya = {
      name: "nemeya",
      order: Object.keys(controls).length,
      title: "NTE.Nemeya.Titolo",
      icon: "nte-icona-nemeya",
      visible: true,
      activeTool: "",
      onChange: () => {},
      tools: {
        nteProva: {
          name: "nteProva",
          order: 0,
          title: "NTE.Nemeya.Prova",
          icon: "fa-solid fa-circle-half-stroke",
          button: true,
          visible: true,
          onChange: () => apriProvaDellUtente()
        },
        nteSacchetto: {
          name: "nteSacchetto",
          order: 1,
          title: "NTE.Sacchetto.Titolo",
          icon: "fa-solid fa-coins",
          button: true,
          visible: true,
          onChange: () => SacchettoLibero.apri()
        },
        nteGettoni: {
          name: "nteGettoni",
          order: 2,
          title: "NTE.Gettoni.Titolo",
          icon: "fa-solid fa-circle",
          button: true,
          visible: game.user.isGM,
          onChange: () => GettoniNarratore.apri()
        },
        nteSfide: {
          name: "nteSfide",
          order: 3,
          title: "NTE.Nemeya.Sfide",
          icon: "fa-solid fa-chess-knight",
          button: true,
          visible: game.user.isGM,
          onChange: () => LibreriaSfide.apri()
        }
      }
    };
  } catch (err) {
    console.error(`${SISTEMA} | controlli della scena`, err);
  }
});

/** La prova dell'eroe di chi clicca: quello del token selezionato o il personaggio assegnato. */
function apriProvaDellUtente() {
  const eroe = eroeDellUtente();
  if (!eroe) {
    ui.notifications.warn(t("NTE.Richiesta.NessunEroe"));
    return;
  }
  const app = ProvaApp.perAttore(eroe);
  if (app.chiusa) app.nuova();
  app.render({ force: true });
}

Hooks.on("createChatMessage", message => {
  const dati = message.getFlag(SISTEMA, "alNarratore");
  if (dati) registraGettoni(dati);
});

/** Il bottone «Affronta» della richiesta di prova apre la prova per l'eroe di chi clicca. */
Hooks.on("renderChatMessageHTML", (message, html) => {
  const r = message.getFlag(SISTEMA, "richiesta");
  const bottone = r && html?.querySelector?.(".nte-affronta");
  if (!bottone) return;
  bottone.addEventListener("click", ev => {
    ev.preventDefault();
    const eroe = eroeDellUtente();
    if (!eroe) {
      ui.notifications.warn(t("NTE.Richiesta.NessunEroe"));
      return;
    }
    ProvaApp.perAttore(eroe).impostaRichiesta(r);
  });
});

function eroeDellUtente() {
  const daToken = (globalThis.canvas?.tokens?.controlled ?? []).map(tk => tk.actor).find(a => a?.type === "eroe" && a.isOwner);
  if (daToken) return daToken;
  const pg = game.user.character;
  if (pg?.type === "eroe" && pg.isOwner) return pg;
  if (game.user.isGM) return null;
  return game.actors.find(a => a.type === "eroe" && a.isOwner) ?? null;
}
