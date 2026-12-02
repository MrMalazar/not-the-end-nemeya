/**
 * Dati pronti per i modelli della scheda e della guida, senza dipendenze da Foundry.
 * t(chiave, dati) è la funzione di traduzione.
 */
import * as A from "./alveare.mjs";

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
    const aperto = !!o.modifica && o.aperto === i;
    let valido = false;
    let bloccato = false;
    if (o.modifica && o.guida && !pieno) {
      valido = !!A.tipoAccettato(i, alv, o.varianti);
      bloccato = !valido;
    }
    const tag = pieno && e.alt ? o.t(`NTE.Alt.${e.alt}`) : o.t(`NTE.Tipo.${tipo}`);
    const lunghezza = e.testo.length;
    const inGioco = !o.modifica && pieno && !!o.inGioco && o.inGioco.has(i);
    let avviso = "";
    if (o.modifica && o.guida && pieno) {
      if (A.generico(e.testo)) avviso = o.t("NTE.Guida.Avviso.Generico");
      else if (A.orfana(i, alv)) avviso = o.t("NTE.Guida.Avviso.Orfana");
    }
    const stato = pieno ? "" : o.t(o.modifica ? (bloccato ? "NTE.Esagono.Chiuso" : "NTE.Esagono.Libero") : "NTE.Esagono.Vuoto");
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
      piu: valido,
      disabilitato: !o.modifica && !(pieno && o.puoProvare),
      label: pieno ? `${tag}: ${e.testo}` : `${tag}, ${stato}`,
      etichettaTipo: o.t(`NTE.Tipo.${tipo}`),
      rafforzato: e.rafforzato,
      mostraRafforzo: pieno && (!!o.modifica || e.rafforzato),
      puoRafforzare: !!o.modifica,
      etichettaRafforzo: o.t(e.rafforzato ? "NTE.Rafforzo.Togli" : "NTE.Rafforzo.Metti"),
      avviso,
      idInput: `${o.idBase}-esagono-${i}`,
      classi: [
        tipo,
        pieno ? "pieno" : "vuoto",
        valido ? "valido" : "",
        bloccato ? "bloccato" : "",
        aperto ? "aperto" : "",
        inGioco ? "in-gioco" : "",
        o.campo === `esagono:${i}` && !aperto ? "scelto" : "",
        lunghezza > 26 ? "lunghissimo" : (lunghezza > 15 ? "lungo" : "")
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
  return g;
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

/** La lettera sotto cui va un nome nell'indice: maiuscola e senza accento. */
export function letteraIndice(nome) {
  const c = String(nome).trim().charAt(0).normalize("NFKD").replace(/[\u0300-\u036f]/g, "").toUpperCase();
  return /[A-Z]/.test(c) ? c : "#";
}

// Un solo Intl.Collator: localeCompare con le opzioni ne crea uno a ogni confronto, e i ruoli di un genere sono mille.
const ORDINE = new Intl.Collator("it", { sensitivity: "base" });
const perNome = (a, b) => ORDINE.compare(a.nome, b.nome);

/** Dove va ogni tratto di un ruolo: le posizioni più usate dagli eroi del manuale (centro, 1-3, 7-10). */
export const POSTI_RUOLO = { qualita: [1, 2, 3], abilita: [7, 8, 9, 10] };

export function trattiRuolo(r) {
  if (!r) return [];
  return [[0, r.nome, "archetipo"]]
    .concat(r.qualita.slice(0, 3).map((q, k) => [POSTI_RUOLO.qualita[k], q, "qualita"]))
    .concat(r.abilita.slice(0, 4).map((a, k) => [POSTI_RUOLO.abilita[k], a, "abilita"]));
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
 * I tre passi del compendio (genere, famiglia, ruolo) e la scheda del ruolo scelto.
 * I ruoli della famiglia scelta vanno in ordine alfabetico e divisi per lettera, con un indice per saltare;
 * quelli delle altre famiglie del genere servono alla ricerca (restano nascosti finché non si cerca).
 * ruoli: tutti i ruoli del genere in un elenco piatto, con il testo su cui cerca la ricerca.
 */
export function contestoCompendio(o) {
  const { g, f, r } = scegliRuolo(o.GENERI, o.genere, o.famiglia, o.ruolo);
  const ruoli = [];
  for (const fx of (g && g.famiglie) || []) {
    for (const rx of fx.ruoli || []) {
      ruoli.push({
        id: rx.id,
        nome: rx.nome,
        famiglia: fx.id,
        famigliaNome: fx.nome,
        filtro: [rx.nome].concat(rx.qualita, rx.abilita).join(" · ").toLowerCase(),
        attivo: !!r && rx.id === r.id,
        altra: !f || fx.id !== f.id
      });
    }
  }
  const gruppi = [];
  for (const x of ruoli.filter(x => !x.altra).sort(perNome)) {
    const lettera = letteraIndice(x.nome);
    let gr = gruppi[gruppi.length - 1];
    if (!gr || gr.lettera !== lettera) gruppi.push(gr = { lettera, ruoli: [], attivo: false });
    gr.ruoli.push(x);
    if (x.attivo) gr.attivo = true;
  }
  const scheda = r ? { id: r.id, nome: r.nome, qualita: r.qualita, abilita: r.abilita, famiglia: f.nome, miniatura: A.miniatura(trattiRuolo(r)) } : null;
  return {
    generi: (o.GENERI || []).map(x => ({ id: x.id, nome: x.nome, attivo: !!g && x.id === g.id })),
    descrizioneGenere: g ? g.descrizione : "",
    famiglie: ((g && g.famiglie) || []).map(x => ({ id: x.id, nome: x.nome, n: x.n ?? (x.ruoli || []).length, attiva: !!f && x.id === f.id })),
    ruoli,
    gruppiRuoli: gruppi,
    indiceRuoli: gruppi.map(gr => gr.lettera),
    altriRuoli: ruoli.filter(x => x.altra).sort(perNome),
    nRuoli: ruoli.filter(x => !x.altra).length,
    nGenere: ruoli.length,
    ruolo: scheda,
    // La scheda del ruolo compare sotto la sua lettera; se la lettera non c'è (ruolo di un'altra famiglia) va in cima.
    ruoloInCima: !!scheda && !gruppi.some(gr => gr.attivo)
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
    aperta: extra.chiave ? (o.altAperto === extra.chiave || !!o.cerca) : true,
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

/** Eroi d'esempio e ambientazioni del manuale per il genere scelto. */
export function contestoEsempi(o) {
  const { SCHEDE, AMBIENTAZIONI, GENERI } = o;
  const { g } = scegliRuolo(GENERI, o.genere, null, null);
  const gruppi = schedeDelGenere(SCHEDE, g);
  const amb = ambientazioniDelGenere(AMBIENTAZIONI, g);
  const attiva = amb.find(a => a.id === o.ambiente) || amb[0] || null;
  return {
    eroi: gruppiSchede(gruppi, o.confronto || []),
    nEroi: gruppi.reduce((n, gr) => n + gr.schede.length, 0),
    eroiTutti: !((g && g.schede) || []).length,
    ambienti: amb.map(a => ({ id: a.id, nome: a.nome, attivo: !!attiva && a.id === attiva.id })),
    ambientiTutti: !((g && g.ambientazioni) || []).length,
    sezioniAmbiente: sezioniAmbiente(o, attiva)
  };
}

export function gruppiSchede(SCHEDE, confronto) {
  return SCHEDE.map(g => ({
    nome: g.gruppo,
    schede: g.schede.map(s => ({
      id: s.id,
      nome: s.nome,
      arch: s.arch,
      filtro: `${s.nome} ${s.arch}`.toLowerCase(),
      miniatura: A.miniatura(s.tratti),
      inConfronto: confronto.includes(s.id)
    }))
  }));
}

export function trovaScheda(SCHEDE, id) {
  for (const g of SCHEDE) {
    const s = g.schede.find(x => x.id === id);
    if (s) return Object.assign({ gruppo: g.gruppo }, s);
  }
  return null;
}

export function colonneConfronto(SCHEDE, confronto, t) {
  return confronto.map(id => trovaScheda(SCHEDE, id)).filter(Boolean).map(s => {
    const per = tipo => s.tratti.filter(x => x[2] === tipo).sort((a, b) => a[0] - b[0]).map(x => x[3] ? `${x[1]} (${t(`NTE.Alt.${x[3]}`)})` : x[1]);
    return {
      id: s.id,
      nome: s.nome,
      sotto: `${s.arch} · ${s.gruppo}`,
      miniatura: A.miniatura(s.tratti),
      archetipo: per("archetipo")[0] || "",
      qualita: per("qualita"),
      abilita: per("abilita")
    };
  });
}
