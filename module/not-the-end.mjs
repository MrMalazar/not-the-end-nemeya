import { SISTEMA, NTE, percorso, precarica } from "./config.mjs";
import { EroeData } from "./data/eroe.mjs";
import { EroeSheet } from "./sheets/eroe-sheet.mjs";
import { ProvaApp } from "./apps/prova.mjs";
import { SacchettoLibero } from "./apps/sacchetto-libero.mjs";
import { GettoniNarratore, registraGettoni } from "./apps/gettoni-narratore.mjs";

Hooks.once("init", () => {
  CONFIG.NTE = NTE;
  CONFIG.Actor.dataModels.eroe = EroeData;

  const opzioniScheda = { types: ["eroe"], makeDefault: true, label: "NTE.Scheda.Eroe" };
  const ConfigScheda = foundry.applications?.apps?.DocumentSheetConfig;
  const ClasseAttore = foundry.documents?.Actor ?? globalThis.Actor;
  if (ConfigScheda?.registerSheet && ClasseAttore) ConfigScheda.registerSheet(ClasseAttore, SISTEMA, EroeSheet, opzioniScheda);
  else (foundry.documents?.collections?.Actors ?? globalThis.Actors).registerSheet(SISTEMA, EroeSheet, opzioniScheda);

  game.settings.register(SISTEMA, "probabilita", {
    name: "NTE.Impostazioni.Probabilita.Nome",
    hint: "NTE.Impostazioni.Probabilita.Suggerimento",
    scope: "client",
    config: true,
    type: Boolean,
    default: false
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
    percorso("templates/apps/prova.hbs"),
    percorso("templates/apps/sacchetto.hbs"),
    percorso("templates/apps/gettoni.hbs"),
    percorso("templates/chat/prova.hbs"),
    percorso("templates/chat/sacchetto.hbs")
  ]);

  game.nte = {
    prova: actor => ProvaApp.perAttore(actor).render({ force: true }),
    sacchetto: () => SacchettoLibero.apri(),
    gettoni: () => GettoniNarratore.apri()
  };
});

/** Strumenti di Not the End nei controlli della scena, accanto a quelli dei token. */
Hooks.on("getSceneControlButtons", controls => {
  try {
    const tokens = controls.tokens ?? controls.token;
    if (!tokens?.tools) return;
    tokens.tools.nteSacchetto = {
      name: "nteSacchetto",
      order: 90,
      title: "NTE.Sacchetto.Titolo",
      icon: "fa-solid fa-circle-half-stroke",
      button: true,
      visible: true,
      onChange: () => SacchettoLibero.apri()
    };
    if (game.user.isGM) {
      tokens.tools.nteGettoni = {
        name: "nteGettoni",
        order: 91,
        title: "NTE.Gettoni.Titolo",
        icon: "fa-solid fa-circle",
        button: true,
        visible: true,
        onChange: () => GettoniNarratore.apri()
      };
    }
  } catch (err) {
    console.error(`${SISTEMA} | controlli della scena`, err);
  }
});

Hooks.on("createChatMessage", message => {
  const dati = message.getFlag(SISTEMA, "alNarratore");
  if (dati) registraGettoni(dati);
});
