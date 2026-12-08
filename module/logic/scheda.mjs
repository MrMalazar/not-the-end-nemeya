/**
 * Dati pronti per i modelli della scheda e della guida, senza dipendenze da Foundry.
 * t(chiave, dati) è la funzione di traduzione.
 */
import * as A from "./alveare.mjs";
import * as S from "./simboli.mjs";

/** Testo bianco o scuro sopra un colore, quello che si legge meglio (WCAG). */
export function testoSopra(colore) {
  const m = /^#?([0-9a-f]{6})$/i.exec(String(colore || "").trim());
  if (!m) return "#FFFFFF";
  const lin = c => { const v = c / 255; return v <= 0.04045 ? v / 12.92 : Math.pow((v + 0.055) / 1.055, 2.4); };
  const [r, g, b] = [0, 2, 4].map(i => lin(parseInt(m[1].slice(i, i + 2), 16)));
  const L = 0.2126 * r + 0.7152 * g + 0.0722 * b;
  const conBianco = 1.05 / (L + 0.05);
  const conScuro = (L + 0.05) / (0.0105 + 0.05);
  return conBianco >= conScuro ? "#FFFFFF" : "#15161B";
}

export function esagoni(alveare, o) {
  const alv = A.normalizza(alveare);
  return A.POSIZIONI.map((p, i) => {
    const e = alv[i];
    const tipo = A.tipoDi(i);
    const pieno = !!e.testo;
    // Si scrive nel tratto in Modifica (clic) e anche in Gioco, dal menu del tasto destro.
    const aperto = o.aperto === i;
    let valido = false;
    let bloccato = false;
    if (o.modifica && o.guida && !pieno) {
      valido = !!A.tipoAccettato(i, alv, o.varianti);
      bloccato = !valido;
    }
    const tag = pieno && e.alt ? o.t(`NTE.Alt.${e.alt}`) : o.t(`NTE.Tipo.${tipo}`);
    const inGioco = !o.modifica && pieno && !!o.inGioco && o.inGioco.has(i);
    let avviso = "";
    if (o.modifica && o.guida && pieno) {
      if (A.generico(e.testo)) avviso = o.t("NTE.Guida.Avviso.Generico");
      else if (A.orfana(i, alv)) avviso = o.t("NTE.Guida.Avviso.Orfana");
    }
    const stato = pieno ? "" : o.t(o.modifica ? (bloccato ? "NTE.Esagono.Chiuso" : "NTE.Esagono.Libero") : "NTE.Esagono.Vuoto");
    // Il simbolo sotto la parola: scelto a mano («-» = nessuno), oppure trovato dalle parole del tratto.
    const scelto = S.simbolo(e.simbolo);
    const sim = pieno && o.simboli !== false ? (scelto ? scelto.id : (e.simbolo === "-" ? null : S.concettoDi(e.testo, tipo))) : null;
    const nomeSim = sim ? S.simbolo(sim).nome : "";
    const coloreCella = pieno ? A.coloreValido(e.colore) : "";
    return {
      i,
      x: p[0],
      y: p[1],
      sx: (p[0] / A.LARGHEZZA * 100).toFixed(3),
      sy: (p[1] / A.ALTEZZA * 100).toFixed(3),
      tipo,
      testo: e.testo,
      tag,
      aperto,
      inGioco,
      piu: valido,
      disabilitato: !o.modifica && !(pieno && o.puoProvare),
      label: pieno ? [`${tag}: ${e.testo}`, e.rafforzato ? o.t("NTE.Rafforzo.Rafforzato") : "", avviso].filter(Boolean).join(" · ") : `${tag}, ${stato}`,
      etichettaTipo: o.t(`NTE.Tipo.${tipo}`),
      rafforzato: e.rafforzato,
      // Il bollino «+1» si vede solo sui tratti rafforzati; si mette e si toglie dal menu del tasto destro.
      mostraRafforzo: pieno && e.rafforzato,
      avviso,
      simbolo: sim ? S.iconaSvg(sim) : "",
      simboloNome: nomeSim,
      coloreSimbolo: sim ? e.coloreSimbolo : "",
      // Il colore della sola cella prende il posto di quello dell'eroe dentro l'esagono.
      coloreCella,
      suColoreCella: coloreCella ? testoSopra(coloreCella) : "",
      idInput: `${o.idBase}-esagono-${i}`,
      classi: [
        tipo,
        pieno ? "pieno" : "vuoto",
        valido ? "valido" : "",
        bloccato ? "bloccato" : "",
        aperto ? "aperto" : "",
        inGioco ? "in-gioco" : "",
        o.campo === `esagono:${i}` && !aperto ? "scelto" : "",
        sim ? "con-simbolo" : "",
        pieno && e.rafforzato ? "rafforzato" : "",
        coloreCella ? "colorata" : "",
        classeLunghezza(e.testo)
      ].filter(Boolean).join(" ")
    };
  });
}

export function checklist(nome, sys, varianti, t) {
  const alv = A.normalizza(sys.alveare);
  const c = A.conta(alv);
  const L = A.limiti(varianti);
  const std = A.standard(varianti);
  const nRisorse = (sys.risorse || []).filter(r => String(r.nome || "").trim()).length;
  const totOk = c.q + c.a >= L.tot;
  const qOk = std ? c.q >= 3 : totOk;
  const aOk = std ? c.a >= 4 : totOk;
  const frase = String(sys.frase || "").trim();
  const rischio = String(sys.rischio || "").trim();
  const n = String(nome || "").trim();
  const voce = (campo, etichetta, valore, livello) => ({
    campo, etichetta, valore,
    ok: livello === "ok", avviso: livello === "avviso", facoltativo: livello === "facoltativo"
  });
  return [
    voce("frase", t("NTE.Campo.Frase"), frase || t("NTE.Guida.DaScrivere"), frase ? "ok" : "avviso"),
    voce("archetipo", t("NTE.Tipo.archetipo"), alv[0].testo || t("NTE.Guida.Vuoto"), c.arc ? "ok" : "avviso"),
    voce("qualita", t("NTE.Tipo.qualitaPlurale"), std ? t("NTE.Guida.SuN", { n: c.q, tot: 3 }) : String(c.q), qOk ? "ok" : "avviso"),
    voce("abilita", t("NTE.Tipo.abilitaPlurale"), std ? t("NTE.Guida.SuN", { n: c.a, tot: 4 }) : String(c.a), aOk ? "ok" : "avviso"),
    voce("risorse", t("NTE.Campo.Risorse"), t("NTE.Guida.RisorseConta", { n: nRisorse }), nRisorse >= 3 && nRisorse <= 5 ? "ok" : "avviso"),
    voce("nome", t("NTE.Campo.Nome"), n || t("NTE.Guida.DaScegliere"), n ? "ok" : "avviso"),
    voce("rischio", t("NTE.Campo.Rischio"), rischio || t("NTE.Guida.Facoltativo"), rischio ? "ok" : "facoltativo")
  ];
}

/**
 * «Ricomincia»: le parti della scheda che si possono svuotare, e quali sono spuntate di serie.
 * Il nome resta, perché Foundry non accetta un attore senza nome.
 */
export const PARTI_RESET = ["alveare", "testi", "risorse", "segni", "aspetto"];
export const RESET_DI_SERIE = { alveare: true, testi: true, risorse: true, segni: false, aspetto: false };

const copia = x => JSON.parse(JSON.stringify(x ?? null));

/**
 * L'aggiornamento che svuota le parti scelte e quello che lo annulla.
 * Le sventure le cambia solo il narratore: per chi gioca «segni» vuol dire cicatrici e stati.
 */
export function reset(actor, scelte, o = {}) {
  const sys = actor.system || {};
  const dati = {};
  const prima = {};
  const metti = (k, nuovo, vecchio) => { dati[k] = nuovo; prima[k] = vecchio; };
  if (scelte.alveare) metti("system.alveare", Array.from({ length: A.NUMERO }, A.vuoto), copia(sys.alveare));
  if (scelte.testi) {
    metti("system.frase", "", sys.frase ?? "");
    metti("system.rischio", "", sys.rischio ?? "");
  }
  if (scelte.risorse) metti("system.risorse", Array.from({ length: 5 }, () => ({ nome: "", rara: false })), copia(sys.risorse));
  if (scelte.segni) {
    if (o.narratore) metti("system.sventure", [], copia(sys.sventure));
    metti("system.cicatrici", [], copia(sys.cicatrici));
    metti("system.adrenalina", false, !!sys.adrenalina);
    metti("system.confusione", false, !!sys.confusione);
  }
  if (scelte.aspetto) {
    metti("system.colore", "", sys.colore ?? "");
    if (o.ritratto) metti("img", o.ritratto, actor.img);
  }
  return { dati, prima };
}

/** I nomi brevi delle parti svuotate, per l'avviso con «Annulla». */
export function nomiReset(scelte, t, narratore) {
  return PARTI_RESET.filter(k => scelte[k]).map(k => t(`NTE.Reset.Breve.${k}${k === "segni" && !narratore ? "Giocatore" : ""}`));
}

/** Il campo in cui sta scrivendo il giocatore: "frase", "nome", "rischio", "risorse" o "esagono:N". */
export function tipoCampo(campo) {
  if (!campo) return null;
  if (campo.startsWith("esagono:")) return A.tipoDi(Number(campo.slice(8)));
  return campo;
}

export function testoGuida(campo, alveare, varianti, mancanti, t) {
  const tipo = tipoCampo(campo);
  const c = A.conta(alveare);
  const std = A.standard(varianti);
  const g = { chiave: tipo, kicker: t("NTE.Guida.Scheda"), titolo: t(mancanti ? "NTE.Guida.CosaResta" : "NTE.Guida.Completa"), righe: [], domande: [], nota: "", motivo: "", indeciso: false, riepilogo: !tipo };
  const testi = k => ({ kicker: t(`NTE.Guida.${k}.Kicker`), titolo: t(`NTE.Guida.${k}.Titolo`) });
  if (tipo === "frase") Object.assign(g, testi("Frase"), { righe: [t("NTE.Guida.Frase.Riga")], domande: [t("NTE.Guida.Frase.Domanda")], nota: t("NTE.Guida.Frase.Nota") });
  if (tipo === "rischio") Object.assign(g, testi("Rischio"), { righe: [t("NTE.Guida.Rischio.Riga")] });
  if (tipo === "risorse") Object.assign(g, testi("Risorse"), { righe: [t("NTE.Guida.Risorse.Riga")], nota: t("NTE.Guida.Risorse.Nota") });
  if (tipo === "nome") Object.assign(g, testi("Nome"), { righe: [t("NTE.Guida.Nome.Riga")] });
  if (tipo === "archetipo") Object.assign(g, testi("Archetipo"), { righe: [t("NTE.Guida.Archetipo.Riga"), t("NTE.Guida.Archetipo.Raccoglitori")] });
  if (tipo === "qualita") Object.assign(g, testi("Qualita"), { righe: [t("NTE.Guida.Qualita.Riga")], indeciso: true });
  if (tipo === "abilita") Object.assign(g, testi("Abilita"), { righe: [t("NTE.Guida.Abilita.Riga")], indeciso: true });
  if (tipo === "qualita" && std) g.kicker = `${g.kicker} · ${t("NTE.Guida.SuN", { n: c.q, tot: 3 })}`;
  if (tipo === "abilita" && std) g.kicker = `${g.kicker} · ${t("NTE.Guida.SuN", { n: c.a, tot: 4 })}`;
  if (campo && campo.startsWith("esagono:")) {
    const k = A.motivoBlocco(Number(campo.slice(8)), alveare, varianti);
    if (k) g.motivo = t(k);
  }
  // A vista la prima riga; il resto (altre righe, domande, nota, «se sei indeciso») si apre a richiesta.
  g.primaRiga = g.righe[0] || "";
  g.altreRighe = g.righe.slice(1);
  g.altro = g.altreRighe.length > 0 || g.domande.length > 0 || !!g.nota || g.indeciso;
  return g;
}

/** Le parole lunghe si stringono un poco per stare nell'esagono. */
export function classeLunghezza(testo) {
  const n = String(testo ?? "").length;
  return n > 26 ? "lunghissimo" : (n > 15 ? "lungo" : "");
}

/**
 * Un esagono con un testo nuovo. Il simbolo scelto a mano (anche «nessuno») resta se il tratto vuol dire
 * ancora la stessa cosa, cioè se le parole portano allo stesso simbolo (una correzione, una parola in più);
 * se il tratto è un altro, torna quello trovato dalle parole. Il colore resta.
 */
export function cambiaTesto(e, testo, tipo, extra = {}) {
  const prima = String(e?.testo ?? "");
  const nuovo = String(testo ?? "");
  const stesso = prima === nuovo || (!!prima && !!nuovo && S.concettoDi(prima, tipo) === S.concettoDi(nuovo, tipo));
  return Object.assign({}, e, extra, { testo: nuovo, simbolo: stesso ? String(e?.simbolo ?? "") : "" });
}

/**
 * La finestra del simbolo di un esagono: un'anteprima dell'esagono, il colore (quello che viene dal colore
 * dell'eroe, uno della scheda o uno libero) e il simbolo: «dalle parole» (quello che il sistema trova),
 * «nessuno», oppure uno dei simboli, divisi per parola di «Come te la cavi?».
 * o: { accento, colori: [{ valore, etichetta }], t }
 */
export function sceltaSimbolo(e, tipo, o = {}) {
  const t = o.t || (k => k);
  const auto = S.concettoDi(e.testo, tipo);
  const scelto = S.simbolo(e.simbolo)?.id || (e.simbolo === "-" ? "-" : "");
  const attuale = scelto === "-" ? null : (scelto || auto);
  const colore = A.coloreValido(e.coloreSimbolo);
  const colori = (o.colori || []).map(c => ({ valore: c.valore, etichetta: c.etichetta, scelto: !!colore && colore.toLowerCase() === c.valore.toLowerCase() }));
  const libero = !!colore && !colori.some(c => c.scelto);
  return {
    testo: e.testo,
    tipo: t(`NTE.Tipo.${tipo}`),
    tipoChiave: tipo,
    lunghezza: classeLunghezza(e.testo),
    accento: A.coloreValido(o.accento) || "#9A521F",
    suAccento: testoSopra(A.coloreValido(o.accento) || "#9A521F"),
    puntiEsterni: A.PUNTI_ESTERNI,
    puntiInterni: A.PUNTI_INTERNI,
    svgAttuale: attuale ? S.iconaSvg(attuale) : "",
    auto: auto ? { svg: S.iconaSvg(auto), nome: S.simbolo(auto).nome } : null,
    automatico: scelto === "",
    nessuno: scelto === "-",
    gruppi: COME.map(w => ({
      nome: t(`NTE.Come.${w}`),
      voci: S.SIMBOLI.filter(x => x.come === w).map(x => ({ id: x.id, nome: x.nome, svg: S.iconaSvg(x.id), scelto: scelto === x.id }))
    })),
    colore,
    coloreEroe: !colore,
    colori,
    libero,
    valoreLibero: libero ? colore : (A.coloreValido(o.accento) || "#9A521F")
  };
}

/** Quello che la finestra restituisce, ripulito: simbolo noto, «» o «-»; colore #rrggbb o «». */
export function letturaSimbolo(valori) {
  const v = valori || {};
  const simbolo = v.simbolo === "-" ? "-" : (S.simbolo(v.simbolo)?.id || "");
  const colore = A.coloreValido(v.colore === "libero" ? v.coloreLibero : v.colore);
  return { simbolo, colore, perTutti: !!v.perTutti };
}

/**
 * La finestra del colore di una cella: l'esagono com'è adesso (parola, tipo, simbolo), i campioni,
 * «Colore dell'eroe» per tornare come le altre e un colore libero.
 */
export function sceltaColore(e, tipo, o = {}) {
  const t = o.t || (k => k);
  const accento = A.coloreValido(o.accento) || "#9A521F";
  const colore = A.coloreValido(e.colore);
  const colori = (o.colori || []).map(c => ({ valore: c.valore, etichetta: c.etichetta, scelto: !!colore && colore.toLowerCase() === c.valore.toLowerCase() }));
  const libero = !!colore && !colori.some(c => c.scelto);
  const scelto = S.simbolo(e.simbolo);
  const sim = e.testo ? (scelto ? scelto.id : (e.simbolo === "-" ? null : S.concettoDi(e.testo, tipo))) : null;
  return {
    testo: e.testo,
    tipo: t(`NTE.Tipo.${tipo}`),
    tipoChiave: tipo,
    lunghezza: classeLunghezza(e.testo),
    accento,
    suAccento: testoSopra(accento),
    colore,
    suColore: colore ? testoSopra(colore) : "",
    puntiEsterni: A.PUNTI_ESTERNI,
    puntiInterni: A.PUNTI_INTERNI,
    svg: sim ? S.iconaSvg(sim) : "",
    coloreSimbolo: sim ? A.coloreValido(e.coloreSimbolo) : "",
    coloreEroe: !colore,
    colori,
    libero,
    valoreLibero: libero ? colore : accento
  };
}

/** Quello che la finestra del colore restituisce, ripulito: #rrggbb o «» (colore dell'eroe). */
export function letturaColore(valori) {
  const v = valori || {};
  return A.coloreValido(v.colore === "libero" ? v.coloreLibero : v.colore);
}

/** Il colore alla sola cella i; le altre non cambiano. Una cella vuota non prende colore. */
export function conColore(alveare, i, colore) {
  const alv = A.normalizza(alveare);
  if (!alv[i]?.testo) return alv;
  alv[i] = Object.assign({}, alv[i], { colore: A.coloreValido(colore) });
  return alv;
}

/** Applica la scelta all'alveare: il simbolo all'esagono i; il colore a lui o, se vale per tutti, a ogni tratto. */
export function conSimbolo(alveare, i, scelta) {
  const alv = A.normalizza(alveare);
  if (!alv[i]?.testo) return alv;
  alv[i] = Object.assign({}, alv[i], { simbolo: scelta.simbolo, coloreSimbolo: scelta.colore });
  if (scelta.perTutti) for (const e of alv) if (e.testo) e.coloreSimbolo = scelta.colore;
  return alv;
}

/* Le fasi della creazione guidata: le prime quattro portano a un ruolo, le ultime due riempiono la scheda. */
export const FASI = ["Storia", "Campo", "Come", "Ruolo", "Alveare", "Dettagli"];
const CAMPI_ALVEARE = ["archetipo", "qualita", "abilita"];
const CAMPI_DETTAGLI = ["frase", "risorse", "nome", "rischio"];
const DA_SCRIVERE = ["frase", "risorse", "nome"];

/** La fase a cui porta un campo della scheda: 5 per i tratti, 6 per frase, risorse, nome e rischio. */
export function faseDelCampo(campo) {
  const tipo = tipoCampo(campo);
  if (CAMPI_ALVEARE.includes(tipo)) return 5;
  if (CAMPI_DETTAGLI.includes(tipo)) return 6;
  return null;
}

/**
 * Da dove riparte la guida quando si apre: dall'inizio con l'alveare vuoto,
 * altrimenti dalla prima fase che ha ancora qualcosa da scrivere.
 */
export function faseIniziale(todo, alveare) {
  const c = A.conta(alveare);
  if (!(c.arc + c.q + c.a)) return 1;
  const manca = k => !!(todo || []).find(x => x.campo === k)?.avviso;
  if (CAMPI_ALVEARE.some(manca)) return 5;
  if (DA_SCRIVERE.some(manca)) return 6;
  return 1;
}

/**
 * Quello che serve alle sei fasi: titolo, cosa fare e perché, lo stato di ognuna per la mappa in alto,
 * le voci da scrivere divise fra alveare e dettagli, e in quale fase vanno l'aiuto e le parole del campo attivo.
 * o: { todo, compendio, campo, fase, alveare, varianti, t }
 */
export function fasiGuida(o) {
  const t = o.t || (k => k);
  const c = o.compendio || {};
  const tipo = tipoCampo(o.campo);
  const todo = o.todo || [];
  const voce = k => todo.find(x => x.campo === k);
  const conAttivo = x => Object.assign({}, x, { attivo: tipo === x.campo });
  const statoAlveare = CAMPI_ALVEARE.map(voce).filter(Boolean).map(conAttivo);
  const statoDettagli = CAMPI_DETTAGLI.map(voce).filter(Boolean).map(conAttivo);
  const n = A.conta(o.alveare);
  const L = A.limiti(o.varianti);
  const scritti = DA_SCRIVERE.filter(k => voce(k)?.ok).length;
  const genere = (c.generi || []).find(x => x.attivo);
  const famiglia = (c.famiglie || []).find(x => x.attiva);
  const paroleCome = (c.come || []).filter(x => x.attiva).map(x => x.etichetta).join(", ");
  const tratti = t("NTE.Guida.SuN", { n: n.arc + n.q + n.a, tot: 1 + L.tot });
  const dettagli = t("NTE.Guida.SuN", { n: scritti, tot: DA_SCRIVERE.length });
  const stati = {
    Storia: { valore: genere ? genere.nome : "" },
    Campo: { valore: famiglia ? famiglia.nome : "" },
    Come: { valore: paroleCome || t("NTE.Fase.Facoltativa"), stato: paroleCome, facoltativa: true },
    Ruolo: { valore: c.ruolo ? c.ruolo.nome : t("NTE.Guida.DaScegliere"), stato: c.ruolo ? c.ruolo.nome : "" },
    Alveare: { valore: tratti, stato: tratti, ok: statoAlveare.length > 0 && statoAlveare.every(x => x.ok), nota: n.arc + n.q + n.a > 0 ? t("NTE.Fase.Alveare.Simboli") : "" },
    Dettagli: { valore: dettagli, stato: dettagli, ok: scritti === DA_SCRIVERE.length, nota: t("NTE.Fase.Dettagli.Nota") }
  };
  const fase = {};
  FASI.forEach((k, i) => {
    const num = i + 1;
    const dopo = FASI[num];
    fase[k] = Object.assign({
      n: num,
      chiave: k,
      breve: t(`NTE.Fase.${k}.Breve`),
      titolo: t(`NTE.Fase.${k}.Titolo`),
      cosa: t(`NTE.Fase.${k}.Cosa`),
      cosaPiu: t(`NTE.Fase.${k}.CosaPiu`),
      perche: t(`NTE.Fase.${k}.Perche`),
      valore: "",
      stato: "",
      ok: false,
      facoltativa: false,
      nota: "",
      attiva: o.fase === num,
      prossima: dopo
        ? { n: num + 1, etichetta: `${t("NTE.Fase.N", { n: num + 1 })} · ${t(`NTE.Fase.${dopo}.Titolo`)}` }
        : { n: num + 1, etichetta: t("NTE.Fase.Fine.Titolo") }
    }, stati[k]);
  });
  const altrove = tipo === "risorse" || tipo === "nome";
  return {
    fasi: FASI.map(k => fase[k]),
    fase,
    statoAlveare,
    statoDettagli,
    aiutoAlveare: CAMPI_ALVEARE.includes(tipo),
    aiutoDettagli: CAMPI_DETTAGLI.includes(tipo),
    paroleAlveare: !tipo || CAMPI_ALVEARE.includes(tipo),
    paroleDettagli: DA_SCRIVERE.includes(tipo),
    // Le ambientazioni danno tratti, e per risorse e nome le loro liste: stanno nella fase del campo.
    ambAlveare: !altrove,
    ambDettagli: altrove,
    paroleCome,
    mancano: todo.filter(x => x.avviso).map(x => x.etichetta).join(", ")
  };
}

/**
 * Genere, famiglia e ruolo attivi. Gli id sconosciuti tornano ai primi dell'elenco;
 * il ruolo resta vuoto finché non si sceglie. Un ruolo di un'altra famiglia (dalla ricerca) si porta dietro la sua famiglia.
 */
export function scegliRuolo(GENERI, genere, famiglia, ruolo) {
  const elenco = GENERI || [];
  const g = elenco.find(x => x.id === genere) || elenco[0] || null;
  const famiglie = (g && g.famiglie) || [];
  let f = famiglie.find(x => x.id === famiglia) || null;
  let r = null;
  if (ruolo) {
    for (const fx of (f ? [f].concat(famiglie) : famiglie)) {
      r = (fx.ruoli || []).find(x => x.id === ruolo) || null;
      if (r) {
        f = fx;
        break;
      }
    }
  }
  return { g, f: f || famiglie[0] || null, r };
}

/**
 * GENERI con i ruoli di un genere al posto delle sole famiglie: raccoglitori.mjs dice quanti ruoli ha ogni famiglia,
 * i ruoli veri arrivano da module/data/ruoli/<genere>.mjs (caricati a parte). Senza ruoli caricati resta GENERI.
 */
export function conRuoli(GENERI, id, famiglie) {
  if (!famiglie) return GENERI;
  return (GENERI || []).map(g => (g.id === id ? Object.assign({}, g, { famiglie }) : g));
}

// Un solo Intl.Collator: localeCompare con le opzioni ne crea uno a ogni confronto, e i ruoli di un genere sono mille.
const ORDINE = new Intl.Collator("it", { sensitivity: "base" });
const perNome = (a, b) => ORDINE.compare(a.nome, b.nome);

/** Dove va ogni tratto di un ruolo: le posizioni più usate dagli eroi del manuale (centro, 1-3, 7-10). */
export const POSTI_RUOLO = { qualita: [1, 2, 3], abilita: [7, 8, 9, 10] };

/** Nome e qualità nella forma scelta: i ruoli che valgono per tutti hanno anche la forma al femminile. */
export function formaRuolo(r, forma) {
  if (!r) return null;
  const f = forma === "f" && r.forme;
  return { nome: f ? r.forme.nome : r.nome, qualita: f ? r.forme.qualita : r.qualita, abilita: r.abilita };
}

/** Il nome che si legge negli elenchi: le due forme quando sono diverse («Borsaiolo / Borsaiola»). */
export function etichettaRuolo(r) {
  return r.forme && r.forme.nome !== r.nome ? `${r.nome} / ${r.forme.nome}` : r.nome;
}

export function trattiRuolo(r, forma) {
  const x = formaRuolo(r, forma);
  if (!x) return [];
  return [[0, x.nome, "archetipo"]]
    .concat(x.qualita.slice(0, 3).map((q, k) => [POSTI_RUOLO.qualita[k], q, "qualita"]))
    .concat(x.abilita.slice(0, 4).map((a, k) => [POSTI_RUOLO.abilita[k], a, "abilita"]));
}

/** Le parole di «Come te la cavi?», nell'ordine in cui si mostrano. */
export const COME = ["Forza", "Astuzia", "Testa", "Parole", "Mani", "Dono", "Istinto"];

/** Quanto un ruolo base risponde alle parole scelte: 2 se una è la sua prima parola, 1 se è la seconda. */
export function puntiCome(base, scelte) {
  let p = 0;
  for (const w of scelte || []) {
    const i = (base.come || []).indexOf(w);
    if (i === 0) p += 2;
    else if (i === 1) p += 1;
  }
  return p;
}

/**
 * I ruoli base di una categoria che si vedono: senza parole scelte tutti, nell'ordine del file;
 * con le parole scelte solo quelli che le usano, prima quelli che le usano di più. Quello attivo resta sempre.
 */
export function basiVisibili(f, scelte, attiva) {
  const basi = (f && f.basi) || [];
  if (!(scelte || []).length) return basi.slice();
  return basi
    .map((b, i) => ({ b, i, p: puntiCome(b, scelte) }))
    .filter(x => x.p > 0 || x.b.id === attiva)
    .sort((x, y) => y.p - x.p || x.i - y.i)
    .map(x => x.b);
}

/** Le parole scelte che contano in una categoria: quelle che almeno un suo ruolo base usa. Le altre restano da parte. */
export function comeScelte(f, scelte) {
  const usate = new Set(((f && f.basi) || []).flatMap(b => b.come || []));
  return (scelte || []).filter(w => COME.includes(w) && usate.has(w));
}

/* «Somiglia a»: le parole dell'alveare contro le parole dei ruoli del genere. */

const PICCOLE = new Set("a al alla che col con d da dai dal dalla degli dei del della delle dello di e fra gli i il in l la le lo nel nella per senza su sul sulla tra un una uno".split(" "));

/** La radice di una parola: minuscole, senza accenti, genere e numero ridotti (come nelle analisi dei ruoli). */
export function radice(parola) {
  const w = String(parola).normalize("NFKD").replace(/[̀-ͯ]/g, "").toLowerCase();
  for (const [suf, rep] of [["trice", "tor"], ["tore", "tor"], ["tori", "tor"], ["essa", "e"], ["ista", "ist"], ["iste", "ist"], ["isti", "ist"]]) {
    if (w.endsWith(suf) && w.length > suf.length + 2) return w.slice(0, -suf.length) + rep;
  }
  if (w.length > 3 && "aeio".includes(w.at(-1))) return w.slice(0, -1);
  return w;
}

// Parole che dicono la stessa cosa: contano come una sola quando si confrontano l'alveare e i ruoli.
const SINONIMI = [
  "magia mago incantesimo incantesimi arcano arcani stregoneria incantare incanti sortilegi",
  "spada spade lama lame scherma",
  "arco archi frecce freccia arciere",
  "ladro rubare furto furti scassinare borseggiare grimaldello",
  "curare cure guarire medicina medicare guaritore",
  "nascondersi furtivo furtività silenzioso ombra ombre muoversi",
  "convincere persuadere parlantina carisma carismatico eloquente eloquenza",
  "forte forza muscoli possente robusto nerboruto",
  "bosco boschi foresta foreste selva",
  "mare mari navigare nave navi vela",
  "fuoco fiamme fiamma incendio bruciare",
  "notte buio oscurità tenebre",
  "veleno veleni avvelenare",
  "libri libro studiare studio erudito colto",
  "cantare canto canti canzoni",
  "musica suonare melodie",
  "cucinare cucina ricette",
  "ingannare inganno inganni truffare truffa mentire bugie bugiardo",
  "combattere combattimento lotta lottare rissa risse",
  "cavalcare cavallo cavalli",
  "pregare preghiera preghiere fede devoto",
  "fantasmi fantasma spiriti spirito spettri",
  "visioni profezie prevedere presagi",
  "computer hackerare codice programmare",
  "riparare aggiustare attrezzi",
  "animali bestie domare addestrare",
  "seguire tracce pedinare inseguire",
  "pistola pistole fucile fucili sparare",
  "guidare pilotare"
].reduce((m, riga) => {
  const voci = riga.split(" ").map(radice);
  for (const v of voci) if (!m.has(v)) m.set(v, voci[0]);
  return m;
}, new Map());

/** Le parole di un testo, ridotte alla radice e ai sinonimi, senza le parole piccole. */
export function paroleDi(testo) {
  return String(testo || "").split(/[^\p{L}]+/u)
    .filter(w => w && !PICCOLE.has(w.normalize("NFKD").replace(/[̀-ͯ]/g, "").toLowerCase()))
    .map(w => { const r = radice(w); return SINONIMI.get(r) || r; });
}

const INDICI = new WeakMap();

/** Le parole di ogni ruolo del genere e quanto è rara ogni parola: si calcola una volta per genere. */
function indice(famiglie) {
  let ix = INDICI.get(famiglie);
  if (ix) return ix;
  const voci = [];
  const df = new Map();
  for (const f of famiglie || []) {
    for (const r of f.ruoli || []) {
      const nome = new Set(paroleDi(r.nome).concat(r.forme ? paroleDi(r.forme.nome) : []));
      const tratti = new Set(paroleDi(r.qualita.concat(r.abilita, r.forme ? r.forme.qualita : []).join(" ")));
      voci.push({ r, f, nome, tratti });
      for (const w of new Set([...nome, ...tratti])) df.set(w, (df.get(w) || 0) + 1);
    }
  }
  ix = { voci, df, n: voci.length };
  INDICI.set(famiglie, ix);
  return ix;
}

const piatto = s => String(s).normalize("NFKD").replace(/[̀-ͯ]/g, "").toLowerCase().trim();

/**
 * I ruoli base del genere più vicini a quello che c'è nell'alveare: per ognuno la sfumatura più vicina
 * e i tratti che le mancano (al massimo quattro), da mettere nell'alveare con un clic.
 * Una parola pesa di più quanto è rara nel genere, il doppio se sta nel nome del ruolo.
 */
export function somiglia(famiglie, alveare, o = {}) {
  const scritti = (alveare || []).map(e => String(e?.testo || "").trim()).filter(Boolean);
  if (!scritti.length || !(famiglie || []).length) return [];
  const ix = indice(famiglie);
  const cerca = new Set(scritti.flatMap(paroleDi));
  const idf = w => Math.log(ix.n / (1 + (ix.df.get(w) || 0)));
  const perBase = new Map();
  for (const v of ix.voci) {
    let p = 0;
    for (const w of cerca) {
      if (v.nome.has(w)) p += idf(w) * 2;
      if (v.tratti.has(w)) p += idf(w);
    }
    if (p <= 0) continue;
    const k = `${v.f.id}:${v.r.base}`;
    if (!perBase.has(k)) perBase.set(k, []);
    perBase.get(k).push({ p, v });
  }
  const gia = new Set(scritti.map(piatto));
  const forma = o.forma || "m";
  const out = [];
  const basi = [...perBase.values()].map(lst => lst.sort((a, b) => b.p - a.p || perNome(a.v.r, b.v.r)));
  basi.sort((a, b) => (b[0].p + (b[1]?.p || 0)) - (a[0].p + (a[1]?.p || 0)) || perNome(a[0].v.r, b[0].v.r));
  for (const lst of basi) {
    // La sfumatura più vicina che ha ancora qualcosa da aggiungere.
    const scelta = lst.find(x => {
      const t = formaRuolo(x.v.r, forma);
      return t.qualita.concat(t.abilita).some(q => !gia.has(piatto(q)));
    });
    if (!scelta) continue;
    const { r, f } = scelta.v;
    const t = formaRuolo(r, forma);
    const mancano = t.qualita.map(q => ({ testo: q, tipo: "qualita" })).concat(t.abilita.map(a => ({ testo: a, tipo: "abilita" })))
      .filter(x => !gia.has(piatto(x.testo))).slice(0, 4);
    out.push({ id: r.id, nome: t.nome, famiglia: f.id, famigliaNome: f.nome, base: r.baseNome, baseId: r.base, mancano });
    if (out.length >= (o.quanti || 3)) break;
  }
  return out;
}

/** Le parole delle fonti (manuale ed Echoes) dei raccoglitori collegati a una famiglia, senza doppioni. */
export function paroleFamiglia(g, f) {
  const out = { archetipi: [], qualita: [], abilita: [], alt: [], fonti: [] };
  if (!g || !f) return out;
  const visti = { archetipi: new Set(), qualita: new Set(), abilita: new Set(), alt: new Set() };
  for (const id of f.raccoglitori || []) {
    const r = (g.raccoglitori || []).find(x => x.id === id);
    if (!r) continue;
    for (const k of ["archetipi", "qualita", "abilita", "alt"]) {
      for (const w of r[k] || []) {
        const n = String(w).toLowerCase();
        if (visti[k].has(n)) continue;
        visti[k].add(n);
        out[k].push(w);
      }
    }
    for (const fo of r.fonti || []) if (!out.fonti.includes(fo)) out.fonti.push(fo);
  }
  return out;
}

/**
 * I tre passi del compendio (genere, categoria, ruolo) e la scheda del ruolo scelto.
 * Nel terzo passo la categoria mostra i suoi ruoli base, filtrati da «Come te la cavi?»; il ruolo base scelto
 * mostra le sue sfumature, la sfumatura scelta la sua scheda (con la forma scelta, se vale per tutti).
 * ruoli: tutte le sfumature del genere con il testo su cui cerca la ricerca; risultati: le stesse, divise per ruolo base,
 * per mostrare la ricerca. somiglia: i ruoli vicini a quello che c'è già nell'alveare.
 */
export function contestoCompendio(o) {
  const { g, f, r } = scegliRuolo(o.GENERI, o.genere, o.famiglia, o.ruolo);
  const t = o.t || (k => k);
  const forma = o.forma === "f" ? "f" : "m";
  const scelte = comeScelte(f, o.come);
  const famiglie = (g && g.famiglie) || [];
  const basiF = (f && f.basi) || [];
  const attiva = r ? r.base : (basiF.find(b => b.id === o.base)?.id ?? null);
  const usate = new Set(basiF.flatMap(b => b.come || []));
  const sfumature = b => b.ruoli.map(x => ({ id: x.id, nome: etichettaRuolo(x), famiglia: f.id, base: b.id, attivo: !!r && x.id === r.id }));
  const basi = basiVisibili(f, scelte, attiva).map(b => ({
    id: b.id,
    nome: b.nome,
    come: b.come,
    comeTesto: b.come.map(w => t(`NTE.Come.${w}`)).join(" · "),
    n: b.ruoli.length,
    attiva: b.id === attiva
  }));
  const bx = basiF.find(b => b.id === attiva) || null;
  const base = bx ? { id: bx.id, nome: bx.nome, sfumature: sfumature(bx) } : null;
  let scheda = null;
  if (r) {
    const x = formaRuolo(r, forma);
    scheda = {
      id: r.id, nome: x.nome, qualita: x.qualita, abilita: x.abilita, famiglia: f.nome, base: r.baseNome,
      miniatura: A.miniatura(trattiRuolo(r, forma)),
      forme: r.forme ? [
        { forma: "m", nome: r.forme.nome !== r.nome ? r.nome : t("NTE.Compendio.FormaM"), attiva: forma === "m" },
        { forma: "f", nome: r.forme.nome !== r.nome ? r.forme.nome : t("NTE.Compendio.FormaF"), attiva: forma === "f" }
      ] : null
    };
  }
  const ruoli = [];
  const risultati = [];
  for (const fx of famiglie) {
    for (const b of fx.basi || []) {
      risultati.push({ nome: b.nome, famiglia: fx.id, famigliaNome: fx.nome, ruoli: b.ruoli.map(x => ({ id: x.id, nome: etichettaRuolo(x), famiglia: fx.id, base: b.id })) });
      for (const x of b.ruoli) {
        const parole = [x.nome, b.nome].concat(x.qualita, x.abilita, x.forme ? [x.forme.nome].concat(x.forme.qualita) : []);
        ruoli.push({ id: x.id, filtro: parole.join(" · ").toLowerCase() });
      }
    }
  }
  const nRuoli = basiF.reduce((n, b) => n + b.ruoli.length, 0);
  return {
    generi: (o.GENERI || []).map(x => ({ id: x.id, nome: x.nome, attivo: !!g && x.id === g.id })),
    descrizioneGenere: g ? g.descrizione : "",
    famiglie: famiglie.map(x => ({ id: x.id, nome: x.nome, n: x.n ?? (x.ruoli || []).length, attiva: !!f && x.id === f.id })),
    come: COME.filter(w => usate.has(w)).map(w => ({ parola: w, etichetta: t(`NTE.Come.${w}`), spiega: t(`NTE.Come.${w}Spiega`), attiva: scelte.includes(w) })),
    comeTutti: !scelte.length,
    basi,
    base,
    ruoli,
    risultati,
    nBasi: basiF.length,
    nRuoli,
    nGenere: ruoli.length,
    ruolo: scheda,
    somiglia: o.alveare ? somiglia(famiglie, o.alveare, { forma }) : []
  };
}

function sezione(o, titolo, voci, extra = {}) {
  const chip = testo => ({ testo, filtro: String(testo).toLowerCase(), cat: extra.cat || "tratto", tipo: extra.tipo || "", alt: extra.alt || "" });
  return {
    titolo,
    chips: (voci || []).map(chip),
    righe: !!extra.righe,
    chiave: extra.chiave || "",
    apribile: !!extra.chiave,
    aperta: extra.chiave ? o.altAperto === extra.chiave : true,
    etichetta: !!extra.etichetta
  };
}

const piene = arr => arr.filter(x => x && (x.etichetta || x.chips.length));

function altriTratti(o) {
  const { ESEMPI, t } = o;
  return [{ titolo: t("NTE.Compendio.AlternativiTipi"), chips: [], etichetta: true, aperta: false }]
    .concat(ESEMPI.alt.map(gr => sezione(o, t(`NTE.AltGruppo.${gr.k}`), gr.items, { alt: gr.k, chiave: gr.k })));
}

/** I gruppi di eroi d'esempio del genere; se il manuale non ne ha, tutti. */
export function schedeDelGenere(SCHEDE, g) {
  const scelti = (SCHEDE || []).filter(gr => ((g && g.schede) || []).includes(gr.gruppo));
  return scelti.length ? scelti : (SCHEDE || []);
}

/** Le ambientazioni del manuale del genere; se non ce ne sono, tutte. */
export function ambientazioniDelGenere(AMBIENTAZIONI, g) {
  const scelte = (AMBIENTAZIONI || []).filter(a => ((g && g.ambientazioni) || []).includes(a.id));
  return scelte.length ? scelte : (AMBIENTAZIONI || []);
}

/**
 * Le parole per il campo attivo: per i tratti quelle delle fonti collegate alla famiglia,
 * per frase, risorse e nome gli esempi adatti.
 */
export function sezioniParole(o) {
  const { ESEMPI, SCHEDE, GENERI, t } = o;
  const tipo = tipoCampo(o.campo);
  const { g, f } = scegliRuolo(GENERI, o.genere, o.famiglia, null);
  const s = (titolo, voci, extra) => sezione(o, titolo, voci, extra);
  const eroi = schedeDelGenere(SCHEDE, g).flatMap(gr => gr.schede);
  const vuoto = { titolo: "", nota: "", sezioni: [] };
  if (tipo === "rischio") return vuoto;
  if (tipo === "frase") {
    return { titolo: t("NTE.Compendio.Parole.Frasi"), nota: "", sezioni: piene([s("", ESEMPI.frasi.concat(eroi.map(x => x.frase).filter(Boolean)), { cat: "frase", righe: true })]) };
  }
  if (tipo === "risorse") {
    return { titolo: t("NTE.Compendio.Parole.Risorse"), nota: "", sezioni: piene(eroi.map(x => s(t("NTE.Compendio.RisorseDi", { nome: x.nome }), x.risorse || [], { cat: "risorsa" }))) };
  }
  if (tipo === "nome") {
    let nomi = ((g && g.nomi) || []).map(n => s(n.titolo, n.nomi, { cat: "nome" }));
    if (!nomi.length) nomi = [s(t("NTE.Compendio.NomiEroi"), eroi.map(x => x.nome), { cat: "nome" })];
    return { titolo: t("NTE.Compendio.Parole.Nomi", { genere: g ? g.nome : "" }), nota: "", sezioni: piene(nomi) };
  }
  const p = paroleFamiglia(g, f);
  const daFonti = p.archetipi.length + p.qualita.length + p.abilita.length > 0;
  if (!daFonti) {
    // Famiglia senza parole nelle fonti: restano i ruoli proposti e, per qualità e abilità, i tratti alternativi.
    if (tipo !== "qualita" && tipo !== "abilita") return vuoto;
    return { titolo: t("NTE.Compendio.AlternativiTipi"), nota: "", sezioni: piene(altriTratti(o).slice(1)) };
  }
  const A_ = s(t("NTE.Tipo.archetipoPlurale"), p.archetipi, { tipo: "archetipo" });
  const Q_ = s(t("NTE.Tipo.qualitaPlurale"), p.qualita, { tipo: "qualita" });
  const B_ = s(t("NTE.Tipo.abilitaPlurale"), p.abilita, { tipo: "abilita" });
  const alt = s(t("NTE.Compendio.Alternativi"), p.alt, { alt: "altro" });
  let sezioni = [];
  if (!tipo) sezioni = [A_, Q_, B_, alt];
  if (tipo === "archetipo") sezioni = [A_];
  if (tipo === "qualita") sezioni = [Q_, alt].concat(altriTratti(o));
  if (tipo === "abilita") sezioni = [B_, alt].concat(altriTratti(o));
  return {
    titolo: t("NTE.Compendio.Parole.Fonti", { famiglia: f.nome }),
    nota: t("NTE.Raccoglitori.Fonti", { fonti: p.fonti.join(", ") }),
    sezioni: piene(sezioni)
  };
}

/** Le parole di un'ambientazione del manuale per il campo attivo. */
export function sezioniAmbiente(o, amb) {
  const { t } = o;
  if (!amb) return [];
  const tipo = tipoCampo(o.campo);
  const s = (titolo, voci, extra) => sezione(o, titolo, voci, extra);
  const A_ = s(t("NTE.Tipo.archetipoPlurale"), amb.archetipi, { tipo: "archetipo" });
  const Q_ = s(t("NTE.Tipo.qualitaPlurale"), amb.qualita, { tipo: "qualita" });
  const B_ = s(t("NTE.Tipo.abilitaPlurale"), amb.abilita, { tipo: "abilita" });
  const alt = s(t("NTE.Compendio.Alternativi"), amb.alt, { alt: "altro" });
  let out = [];
  if (!tipo || tipo === "frase" || tipo === "rischio") out = [A_, Q_, B_, alt];
  if (tipo === "archetipo") out = [A_];
  if (tipo === "qualita") out = [Q_, alt];
  if (tipo === "abilita") out = [B_, alt];
  if (tipo === "risorse") out = [s(t("NTE.Compendio.Comuni"), amb.risorse.comuni, { cat: "risorsa" }), s(t("NTE.Compendio.Rare"), amb.risorse.rare, { cat: "risorsa" }), s(t("NTE.Compendio.Eccezionali"), amb.risorse.eccezionali, { cat: "risorsa" })];
  if (tipo === "nome") {
    out = [s(t("NTE.Compendio.NomiTipici"), amb.nomi, { cat: "nome" })];
    if (amb.knight) out.push(s(t("NTE.Compendio.PerKnight"), amb.knight, { cat: "nome" }));
  }
  return piene(out);
}

/** Le ambientazioni del manuale per il genere scelto (gli eroi d'esempio hanno la loro sezione: contestoEroi). */
export function contestoEsempi(o) {
  const { AMBIENTAZIONI, GENERI } = o;
  const { g } = scegliRuolo(GENERI, o.genere, null, null);
  const amb = ambientazioniDelGenere(AMBIENTAZIONI, g);
  const attiva = amb.find(a => a.id === o.ambiente) || amb[0] || null;
  return {
    ambienti: amb.map(a => ({ id: a.id, nome: a.nome, attivo: !!attiva && a.id === attiva.id })),
    ambientiTutti: !((g && g.ambientazioni) || []).length,
    sezioniAmbiente: sezioniAmbiente(o, attiva)
  };
}

/**
 * La sezione degli eroi d'esempio: tutti gli eroi, prima i gruppi del genere scelto. Sotto, quello scelto
 * (o il primo) come sulla scheda: alveare con le parole e i simboli, frase, risorse.
 * o: { SCHEDE, GENERI, genere, scelto, idBase, t }
 */
export function contestoEroi(o) {
  const t = o.t || (k => k);
  const { g } = scegliRuolo(o.GENERI, o.genere, null, null);
  const delGenere = new Set((g && g.schede) || []);
  const gruppi = (o.SCHEDE || []).slice().sort((a, b) => Number(delGenere.has(b.gruppo)) - Number(delGenere.has(a.gruppo)));
  const tutti = gruppi.flatMap(gr => gr.schede);
  const s = tutti.find(x => x.id === o.scelto) || tutti[0] || null;
  let eroe = null;
  if (s) {
    const per = tipo => s.tratti.filter(x => x[2] === tipo).sort((a, b) => a[0] - b[0]).map(x => x[1]);
    eroe = {
      id: s.id,
      nome: s.nome,
      arch: s.arch,
      gruppo: (gruppi.find(gr => gr.schede.includes(s)) || {}).gruppo || "",
      frase: s.frase || "",
      risorse: (s.risorse || []).slice(),
      esagoni: esagoni(A.daTratti(s.tratti), { t, idBase: `${o.idBase || "nte"}-esempio`, modifica: false }),
      // Per chi legge con lo screen reader: l'alveare disegnato è nascosto, qui i tratti per tipo.
      tratti: ["archetipo", "qualita", "abilita"].map(k => ({ tipo: t(`NTE.Tipo.${k === "archetipo" ? k : `${k}Plurale`}`), parole: per(k).join(", ") })).filter(x => x.parole)
    };
  }
  return {
    gruppi: gruppi.map(gr => ({ nome: gr.gruppo, voci: gr.schede.map(x => ({ id: x.id, nome: x.nome, arch: x.arch, attivo: !!s && x.id === s.id })) })),
    eroe
  };
}

export function trovaScheda(SCHEDE, id) {
  for (const g of SCHEDE) {
    const s = g.schede.find(x => x.id === id);
    if (s) return Object.assign({ gruppo: g.gruppo }, s);
  }
  return null;
}

/* La ricerca della guida: la guida mostra poco e il resto si cerca. */

/** Minuscole e senza accenti: «qualità» si trova anche scrivendo «qualita». */
export function normalizzaRicerca(testo) {
  return String(testo ?? "").toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "").replace(/\s+/g, " ").trim();
}

/** L'ordine dei gruppi nei risultati. */
export const GRUPPI_RICERCA = ["guida", "glossario", "consigli", "come", "parole", "ruoli", "eroi"];

// I campi della scheda con i testi del loro aiuto (gli stessi di testoGuida).
const CONSIGLI = [
  ["archetipo", "Archetipo", ["Raccoglitori"]],
  ["qualita", "Qualita", []],
  ["abilita", "Abilita", []],
  ["frase", "Frase", ["Domanda", "Nota"]],
  ["rischio", "Rischio", []],
  ["risorse", "Risorse", ["Nota"]],
  ["nome", "Nome", []]
];

/**
 * Tutto quello che la ricerca trova, in voci { gruppo, titolo, testo, cerca, dati }.
 * dati sono gli attributi data-* del bottone del risultato (action compresa); chiudi = la ricerca si chiude al clic.
 * o: { GENERI, SCHEDE, GLOSSARIO, genere, come (dal compendio), risultati (dal compendio), ruoli (filtri dei ruoli), t }
 */
export function indiceGuida(o) {
  const t = o.t || (k => k);
  const out = [];
  const voce = (gruppo, titolo, testo, dati, extra = []) => {
    if (!String(titolo ?? "").trim()) return;
    out.push({ gruppo, titolo: String(titolo), testo: String(testo ?? ""), cerca: normalizzaRicerca([titolo, testo].concat(extra).join(" ")), dati });
  };
  // Le fasi: il loro titolo, cosa si fa, il perché e le note.
  FASI.forEach((k, i) => voce("guida", t(`NTE.Fase.${k}.Titolo`), t(`NTE.Fase.${k}.Cosa`),
    { action: "fase", fase: String(i + 1), spiega: "1", chiudi: "1" },
    [t(`NTE.Fase.${k}.CosaPiu`), t(`NTE.Fase.${k}.Perche`), t(`NTE.Fase.${k}.Breve`)]));
  voce("guida", t("NTE.Cerca.Simboli"), t("NTE.Fase.Alveare.Simboli"), { action: "fase", fase: "5", spiega: "1", chiudi: "1" }, [t("NTE.Simbolo.Titolo")]);
  voce("guida", t("NTE.Variante.Titolo"), t("NTE.Fase.Alveare.Varianti"), { action: "fase", fase: "5", apri: "varianti", chiudi: "1" },
    [t("NTE.Variante.Meno"), t("NTE.Variante.Piu"), t("NTE.Variante.Lezione"), t("NTE.Variante.Cicatrice")]);
  // Il glossario: nei risultati la prima frase della definizione; un clic porta alla voce.
  for (const gr of o.GLOSSARIO || []) {
    for (const [id, termine, definizione] of gr.voci) {
      voce("glossario", termine, String(definizione).split(/(?<=\.)\s/)[0], { action: "voceGlossario", voce: id, chiudi: "1" }, [definizione, gr.gruppo]);
    }
  }
  // I consigli sui campi della scheda: si apre il campo e la guida mostra il suo aiuto.
  for (const [campo, k, altri] of CONSIGLI) {
    const extra = [t(`NTE.Guida.${k}.Kicker`)].concat(altri.map(x => t(`NTE.Guida.${k}.${x}`)));
    if (campo === "qualita" || campo === "abilita") extra.push(t("NTE.Guida.Indeciso.D1"), t("NTE.Guida.Indeciso.D2"), t("NTE.Guida.Indeciso.D3"));
    voce("consigli", t(`NTE.Guida.${k}.Titolo`), t(`NTE.Guida.${k}.Riga`), { action: "campo", campo, chiudi: "1" }, extra);
  }
  // Le parole di «Come te la cavi?».
  for (const c of o.come || []) voce("come", c.etichetta, c.spiega, { action: "come", parola: c.parola });
  // Le parole del manuale, di tutte le categorie del genere: un clic le scrive nel posto giusto.
  const { g } = scegliRuolo(o.GENERI, o.genere, null, null);
  const viste = new Map();
  for (const f of (g && g.famiglie) || []) {
    const p = paroleFamiglia(g, f);
    const gruppi = [["archetipi", "archetipo", ""], ["qualita", "qualita", ""], ["abilita", "abilita", ""], ["alt", "", "altro"]];
    for (const [k, tipo, alt] of gruppi) {
      for (const w of p[k]) {
        const chiave = `${tipo}|${alt}|${normalizzaRicerca(w)}`;
        if (viste.has(chiave)) { viste.get(chiave).push(f.nome); continue; }
        const dove = [f.nome];
        viste.set(chiave, dove);
        const etichetta = alt ? t("NTE.Compendio.Alternativi") : t(`NTE.Tipo.${tipo}`);
        out.push({ gruppo: "parole", titolo: String(w), testo: `${etichetta} · ${f.nome}`, dove, cercaBase: normalizzaRicerca(`${w} ${etichetta}`), dati: { action: "esempio", testo: String(w), tipo, alt, cat: "tratto" } });
      }
    }
  }
  for (const v of out) {
    if (v.gruppo !== "parole" || !v.dove) continue;
    v.cerca = normalizzaRicerca(`${v.cercaBase} ${v.dove.join(" ")}`);
    if (v.dove.length > 1) v.testo = `${v.testo.split(" · ")[0]} · ${v.dove.slice(0, 3).join(", ")}${v.dove.length > 3 ? "…" : ""}`;
    delete v.cercaBase;
    delete v.dove;
  }
  // I ruoli del genere: si trovano anche dalle parole dei loro tratti.
  const filtri = new Map((o.ruoli || []).map(x => [x.id, x.filtro]));
  for (const b of o.risultati || []) {
    for (const r of b.ruoli || []) {
      voce("ruoli", r.nome, `${b.nome} · ${b.famigliaNome}`, { action: "ruolo", ruolo: r.id, famiglia: r.famiglia, base: r.base, daFuori: "", chiudi: "1" }, [filtri.get(r.id) || ""]);
    }
  }
  // Gli eroi d'esempio: si aprono nella loro sezione.
  for (const gr of schedeDelGenere(o.SCHEDE, g)) {
    for (const x of gr.schede || []) {
      voce("eroi", x.nome, `${x.arch} · ${gr.gruppo}`, { action: "vediEroe", id: x.id, chiudi: "1" }, (x.tratti || []).map(tr => tr[1]));
    }
  }
  return out;
}

/**
 * Le voci che contengono tutte le parole cercate (almeno due lettere in tutto), divise per gruppo.
 * Prima quelle il cui titolo comincia con la parola, poi quelle che la hanno nel titolo, poi le altre.
 */
export function cercaGuida(indice, q, max = 6) {
  const parole = normalizzaRicerca(q).split(" ").filter(Boolean);
  if (parole.join("").length < 2) return [];
  const gruppi = new Map();
  for (const v of indice || []) {
    if (!parole.every(p => v.cerca.includes(p))) continue;
    const titolo = normalizzaRicerca(v.titolo);
    const punti = titolo.startsWith(parole[0]) ? 0 : (titolo.includes(parole[0]) ? 1 : 2);
    if (!gruppi.has(v.gruppo)) gruppi.set(v.gruppo, []);
    gruppi.get(v.gruppo).push({ v, punti });
  }
  return GRUPPI_RICERCA.filter(k => gruppi.has(k)).map(k => {
    const voci = gruppi.get(k).sort((a, b) => a.punti - b.punti || a.v.titolo.localeCompare(b.v.titolo, "it")).map(x => x.v);
    return { gruppo: k, voci: voci.slice(0, max), oltre: Math.max(0, voci.length - max) };
  });
}

