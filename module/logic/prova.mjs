/**
 * La prova dentro la scheda dell'eroe, senza dipendenze da Foundry: lo stato, il sacchetto e i passi da mostrare.
 * I passi seguono il capitolo «Le prove»: cosa si tenta, quanto è difficile, i tratti, il sacchetto, quanti gettoni estrarre;
 * poi cosa è uscito, se rischiare e come spendere i gettoni.
 */
import * as A from "./alveare.mjs";
import * as S from "./sacchetto.mjs";

const DIFFICOLTA = [1, 2, 3, 4, 5, 6];
const PERICOLI = [0, 4, 3, 2, 1];
const CLASSI_PERICOLO = { 0: "niente", 4: "poco", 3: "abbastanza", 2: "molto", 1: "estremo" };
const CONTATORI = ["aiuti", "ostacoli", "partecipanti", "intralci"];

/**
 * Una prova nuova. Di serie la compone chi gioca: tratti, difficoltà, quanti gettoni.
 * r porta quello che ha già deciso il narratore con una richiesta (obiettivo, difficoltà, pericolo).
 */
export function nuova(r = null) {
  const d = Number(r?.difficolta);
  const p = Number(r?.pericolo);
  return {
    fase: "componi",
    obiettivo: String(r?.obiettivo ?? ""),
    difficolta: DIFFICOLTA.includes(d) ? d : null,
    pericolo: PERICOLI.includes(p) ? p : 0,
    dalNarratore: !!r,
    cruciale: false,
    quanti: null,
    tratti: [],
    sventure: [],
    cicatrici: [],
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

const alterna = (arr, v) => (arr.includes(v) ? arr.filter(x => x !== v) : [...arr, v]);

/** Un clic su un tratto (sull'alveare o fra quelli scelti): entra nella prova o ne esce. */
export function alternaTratto(s, i) {
  if (s.fase !== "componi") return s;
  return { ...s, tratti: alterna(s.tratti, i), quanti: null };
}

export function alternaVoce(s, tipo, i) {
  if (s.fase !== "componi") return s;
  const k = tipo === "cicatrice" ? "cicatrici" : "sventure";
  return { ...s, [k]: alterna(s[k], i), quanti: null };
}

export function difficolta(s, v) {
  const n = Number(v);
  if (s.fase !== "componi" || !DIFFICOLTA.includes(n)) return s;
  return { ...s, difficolta: n, quanti: null };
}

export function pericolo(s, v) {
  const n = Number(v);
  if (s.fase !== "componi" || !PERICOLI.includes(n)) return s;
  return { ...s, pericolo: n };
}

/** Prova cruciale, prova di gruppo, aiuti confusi: un clic accende, un altro spegne. */
export function opzione(s, chiave) {
  if (s.fase !== "componi" || !["cruciale", "gruppo", "aiutoConfuso"].includes(chiave)) return s;
  return { ...s, [chiave]: !s[chiave], quanti: chiave === "cruciale" ? s.quanti : null };
}

/**
 * Dopo l'estrazione i ○ in più vanno di serie a migliorare l'esito: un clic su un tratto ne prende uno per rafforzarlo,
 * un altro clic lo restituisce. Un tratto si rafforza una volta sola.
 */
export function rafforzaTratto(s, i) {
  const n = Number(i);
  if (s.fase !== "mano" || !s.trattiUsati.includes(n)) return s;
  const { usiBianchi } = usiPuliti(s, esito(s));
  const k = `rafforza:${n}`;
  const j = usiBianchi.indexOf(k);
  if (j >= 0) usiBianchi[j] = "migliora";
  else {
    const libero = usiBianchi.indexOf("migliora");
    if (libero < 0) return s;
    usiBianchi[libero] = k;
  }
  return { ...s, usiBianchi };
}

/**
 * I ● vanno di serie a complicare la scena: + ne sposta uno su sventura, adrenalina o confusione, − lo riporta indietro.
 * Adrenalina e confusione una volta sola; se si è rischiato i ● li spende il narratore.
 */
export function spostaNero(s, uso, delta) {
  if (s.fase !== "mano" || s.rischiato || !["sventura", "adrenalina", "confusione"].includes(uso)) return s;
  const { usiNeri } = usiPuliti(s, esito(s));
  if (Number(delta) > 0) {
    if (uso !== "sventura" && usiNeri.includes(uso)) return s;
    const j = usiNeri.indexOf("complica");
    if (j < 0) return s;
    usiNeri[j] = uso;
  } else {
    const j = usiNeri.lastIndexOf(uso);
    if (j < 0) return s;
    usiNeri[j] = "complica";
  }
  return { ...s, usiNeri };
}

/** Quanti gettoni estrarre: un secondo clic sullo stesso numero lo toglie. */
export function quanti(s, v) {
  const n = Number(v);
  if (s.fase !== "componi" || ![1, 2, 3, 4].includes(n)) return s;
  return { ...s, quanti: s.quanti === n ? null : n };
}

export function contatore(s, chiave, delta) {
  if (s.fase !== "componi" || !CONTATORI.includes(chiave)) return s;
  return { ...s, [chiave]: Math.max(0, Math.min(9, s[chiave] + Number(delta || 0))), quanti: null };
}

/** I numeri che compongono il sacchetto, dalla scheda e dalle scelte della prova. */
export function parametri(s, sys) {
  const alv = A.normalizza(sys.alveare);
  const tratti = s.tratti.filter(i => alv[i]?.testo);
  return {
    alv,
    tratti: tratti.length,
    rafforzati: tratti.filter(i => alv[i].rafforzato).length,
    difficolta: s.difficolta ?? 0,
    sventure: s.sventure.reduce((n, i) => n + (sys.sventure?.[i]?.gettoni || 0), 0),
    cicatrici: s.cicatrici.filter(i => sys.cicatrici?.[i] && String(sys.cicatrici[i].nome ?? "").trim()).length,
    aiuti: s.aiuti,
    ostacoli: s.ostacoli,
    partecipanti: s.gruppo ? s.partecipanti : 0,
    intralci: s.gruppo ? s.intralci : 0,
    confusione: !!sys.confusione,
    aiutoConfuso: s.aiutoConfuso
  };
}

/** Quanti ○, ● e gettoni a caso ci sono nel sacchetto, e da dove vengono. */
export function contaSacchetto(p, t) {
  const casuali = (p.confusione ? p.tratti : 0) + (p.confusione && p.aiutoConfuso ? p.aiuti : 0);
  const bianchi = (p.confusione ? 0 : p.tratti) + p.rafforzati + (p.confusione && p.aiutoConfuso ? 0 : p.aiuti) + p.partecipanti;
  const neri = p.difficolta + p.sventure + p.cicatrici + p.ostacoli + p.intralci;
  const righe = [];
  const riga = (chiave, valore) => righe.push({ etichetta: t(`NTE.Prova.Riga.${chiave}`), valore });
  if (p.tratti) riga("Tratti", p.confusione ? t("NTE.Prova.ACaso", { n: p.tratti }) : `${p.tratti} ○`);
  if (p.rafforzati) riga("Rafforzati", `${p.rafforzati} ○`);
  if (p.difficolta) riga("Difficolta", `${p.difficolta} ●`);
  if (p.sventure) riga("Sventure", `${p.sventure} ●`);
  if (p.cicatrici) riga("Cicatrici", `${p.cicatrici} ●`);
  if (p.aiuti) riga("Aiuti", p.confusione && p.aiutoConfuso ? t("NTE.Prova.ACaso", { n: p.aiuti }) : `${p.aiuti} ○`);
  if (p.ostacoli) riga("Ostacoli", `${p.ostacoli} ●`);
  if (p.partecipanti) riga("Partecipanti", `${p.partecipanti} ○`);
  if (p.intralci) riga("Intralci", `${p.intralci} ●`);
  return { bianchi, neri, casuali, totale: bianchi + neri + casuali, righe };
}

/** I gettoni da disegnare per il sacchetto: prima i ○, poi quelli a caso, poi i ●; oltre i 16 un «+N». */
function figure(c) {
  const tutti = [
    ...Array(c.bianchi).fill("bianco"),
    ...Array(c.casuali).fill("caso"),
    ...Array(c.neri).fill("nero")
  ];
  const max = 16;
  return { gettoni: tutti.slice(0, max).map(k => ({ [k]: true })), oltre: Math.max(0, tutti.length - max) };
}

/**
 * Quello che la scheda mostra della prova.
 * o: { t, probabilita: bool, nomi: { difficolta(v), pericolo(v) } }
 */
export function contesto(s, sys, o = {}) {
  const t = o.t || (k => k);
  const p = parametri(s, sys);
  const alv = p.alv;
  const c = contaSacchetto(p, t);
  const componi = s.fase === "componi";
  const mano = s.fase === "mano";
  const chiusa = s.fase === "chiusa";

  const scelti = s.tratti.filter(i => alv[i]?.testo).map(i => ({
    i, testo: alv[i].testo, tipo: t(`NTE.Tipo.${A.tipoDi(i)}`), rafforzato: alv[i].rafforzato
  }));
  const sventure = (sys.sventure || []).map((v, i) => ({ i, nome: v.nome, gettoni: v.gettoni, scelta: s.sventure.includes(i) }))
    .filter(v => String(v.nome ?? "").trim());
  const cicatrici = (sys.cicatrici || []).map((x, i) => ({ i, nome: x.nome, scelta: s.cicatrici.includes(i) }))
    .filter(x => String(x.nome ?? "").trim());

  // Quanti gettoni: si sceglie il numero, poi si estrae con il bottone che lo dice a parole.
  // Con l'adrenalina resta solo il numero obbligato.
  const adrenalina = componi ? !!sys.adrenalina : s.adrenalina;
  const confusione = componi ? !!sys.confusione : s.confusione;
  const massimo = S.massimoPrima(c.totale);
  const forzato = componi && sys.adrenalina ? Math.min(4, Math.max(1, c.totale)) : null;
  const quanti = forzato ?? (s.quanti !== null && s.quanti <= massimo && c.totale > 0 ? s.quanti : null);
  const prob = !!o.probabilita && !c.casuali && c.totale > 0;
  const scelte = [1, 2, 3, 4].map(n => {
    const disabilitato = c.totale <= 0 || (forzato !== null ? n !== forzato : n > massimo);
    const pb = prob && !disabilitato ? Math.round(S.probAlmenoUnBianco(c.bianchi, c.neri, n) * 100) : null;
    const pu = pb !== null && s.pericolo ? Math.round(S.probUscita(c.bianchi, c.neri, n, s.pericolo, p.cicatrici) * 100) : null;
    return {
      n,
      cerchi: Array.from({ length: n }),
      etichetta: t(n === 1 ? "NTE.Prova.Passo.UnGettone" : "NTE.Prova.Passo.NGettoni", { n }),
      scelto: !disabilitato && quanti === n,
      disabilitato,
      prob: pb !== null ? `${pb}%` : "",
      suggerimento: pb !== null ? [t("NTE.Prova.ProbBianco", { p: pb }), pu !== null ? t("NTE.Prova.ProbUscita", { p: pu }) : ""].filter(Boolean).join(" · ") : ""
    };
  });

  const conDifficolta = s.difficolta !== null && s.difficolta !== undefined;
  const ctx = {
    s,
    componi,
    mano,
    chiusa,
    difficolta: DIFFICOLTA.map(v => ({ valore: v, titolo: t(`NTE.Difficolta.${v}`), scelta: v === s.difficolta })),
    nomeDifficolta: conDifficolta ? t(`NTE.Difficolta.${s.difficolta}`) : "",
    // Il pericolo a parole, come nella scheda della sfida: quanti ● fanno uscire di scena.
    pericoli: PERICOLI.map(v => ({
      valore: v,
      parola: t(`NTE.PericoloBreve.${v}`),
      sotto: v ? t("NTE.Sfida.EsciBreve", { n: v }) : t("NTE.Sfida.Sicura"),
      classe: CLASSI_PERICOLO[v],
      titolo: t(`NTE.Pericolo.${v}`),
      scelta: v === s.pericolo
    })),
    descrizionePericolo: s.pericolo ? t("NTE.Prova.EsciCon", { n: s.pericolo }) : "",
    scelti,
    sventure,
    cicatrici,
    contatori: [
      { chiave: "aiuti", etichetta: t("NTE.Prova.Aiuti"), valore: s.aiuti, colore: "bianco" },
      { chiave: "ostacoli", etichetta: t("NTE.Prova.Ostacoli"), valore: s.ostacoli, colore: "nero" }
    ],
    contatoriGruppo: [
      { chiave: "partecipanti", etichetta: t("NTE.Prova.Partecipanti"), valore: s.partecipanti, colore: "bianco" },
      { chiave: "intralci", etichetta: t("NTE.Prova.Intralci"), valore: s.intralci, colore: "nero" }
    ],
    sacchetto: { ...c, ...figure(c) },
    adrenalina,
    confusione,
    scelte,
    quanti,
    puoEstrarre: componi && conDifficolta && c.totale > 0 && !!quanti,
    // Il bottone dice cosa manca: prima la difficoltà, poi quanti gettoni; poi cosa fa.
    etichettaEstrai: !conDifficolta ? t("NTE.Prova.Passo.ScegliDifficolta")
      : (quanti ? t(quanti === 1 ? "NTE.Prova.Passo.EstraiUno" : "NTE.Prova.Estrai", { n: quanti }) : t("NTE.Prova.EstraiScegli")),
    // I passi in ordine: tratti, difficoltà, estrazione. È attivo il primo che manca.
    fattoTratti: scelti.length > 0,
    fattoDifficolta: conDifficolta,
    passoTratti: componi && !scelti.length,
    passoDifficolta: componi && scelti.length > 0 && !conDifficolta,
    passoEstrai: componi && scelti.length > 0 && conDifficolta,
    riassunto: !componi ? {
      tratti: s.trattiUsati.map(i => alv[i]?.testo).filter(Boolean),
      sacchetto: s.composizione ? t("NTE.Chat.Sacchetto", { b: s.composizione.bianchi, n: s.composizione.neri }) : "",
      difficolta: conDifficolta ? t(`NTE.Difficolta.${s.difficolta}`) : ""
    } : null
  };
  if (mano) Object.assign(ctx, contestoMano(s, alv, t));
  if (chiusa) ctx.riepilogo = s.riepilogo;
  return ctx;
}

/** Cosa è uscito: riuscita, ● ignorati per le cicatrici, uscita di scena, ○ da spendere. */
export function esito(s, t = k => k) {
  const c = S.conta([...s.primi, ...s.extra]);
  const ignorati = Math.min(c.neri, s.cicatriciInGioco);
  const neriEff = c.neri - ignorati;
  const note = [];
  if (s.aiuti && c.neri) note.push(t("NTE.Prova.Nota.Aiuto"));
  if (s.ostacoli && c.bianchi) note.push(t("NTE.Prova.Nota.Ostacolo"));
  if (s.gruppo && (s.partecipanti + s.intralci) && c.neri) note.push(t("NTE.Prova.Nota.GruppoNero"));
  if (s.gruppo && c.bianchi) note.push(t("NTE.Prova.Nota.GruppoRiuscita"));
  return {
    c,
    ignorati,
    neriEff,
    riuscita: c.bianchi >= 1,
    esce: S.esceDiScena(neriEff, s.pericolo),
    bianchiExtra: Math.max(0, c.bianchi - 1),
    note
  };
}

/** Le scelte per spendere i gettoni, senza doppioni: un tratto si rafforza una volta, adrenalina e confusione una volta. */
export function usiPuliti(s, e) {
  const usiBianchi = Array.from({ length: e.bianchiExtra }, (_, k) => s.usiBianchi[k] ?? "migliora");
  const visti = new Set();
  const bianchi = usiBianchi.map(u => {
    if (!u.startsWith("rafforza:")) return u;
    if (visti.has(u)) return "migliora";
    visti.add(u);
    return u;
  });
  const usiNeri = s.rischiato ? [] : Array.from({ length: e.neriEff }, (_, k) => s.usiNeri[k] ?? "complica");
  let adr = false, con = false;
  const neri = usiNeri.map(u => {
    if (u === "adrenalina") { if (adr) return "complica"; adr = true; }
    if (u === "confusione") { if (con) return "complica"; con = true; }
    return u;
  });
  return { usiBianchi: bianchi, usiNeri: neri };
}

function contestoMano(s, alv, t) {
  const e = esito(s, t);
  const { usiBianchi, usiNeri } = usiPuliti(s, e);
  const usati = s.trattiUsati.filter(i => alv[i]?.testo);
  const k = S.quantiRischio(s.primi);
  const passoRischio = !s.rischiato && k > 0;
  const pieni = n => Array.from({ length: n }, () => ({}));
  // Ogni scelta compare una volta: i ○ in più restano su «Migliora l'esito» finché non si sceglie un tratto da rafforzare.
  const migliora = usiBianchi.filter(u => u === "migliora").length;
  const spesaBianchi = {
    totale: usiBianchi.length,
    migliora: pieni(migliora),
    tratti: usati.map(i => {
      const scelto = usiBianchi.includes(`rafforza:${i}`);
      return { i, testo: alv[i].testo, scelto, disabilitato: !scelto && migliora === 0 };
    })
  };
  // I ● restano su «Complica la scena»; con − e + si spostano su sventura, adrenalina e confusione.
  const conta = u => usiNeri.filter(x => x === u).length;
  const complica = conta("complica");
  const spesaNeri = {
    totale: usiNeri.length,
    complica: pieni(complica),
    voci: ["sventura", "adrenalina", "confusione"].map(u => {
      const n = conta(u);
      const massimo = u === "sventura" ? usiNeri.length : 1;
      return { uso: u, etichetta: t(`NTE.Prova.Uso.${u}`), gettoni: pieni(n), puoPiu: complica > 0 && n < massimo, puoMeno: n > 0 };
    })
  };
  return {
    gettoni: [...s.primi, ...s.extra].map((g, j) => ({ bianco: g === S.BIANCO, rischio: j >= s.primi.length, primoRischio: j === s.primi.length && s.extra.length > 0 })),
    esito: e,
    spesaBianchi,
    spesaNeri,
    puoRischiare: S.puoRischiare(s.primi, s.resto, s.rischiato),
    quantiRischio: k,
    rischioBloccato: !s.rischiato && s.resto.length < k,
    passoRischio,
    numeroSpendi: passoRischio ? 6 : 5,
    daSpendere: usiBianchi.length + usiNeri.length > 0 || (s.rischiato && e.neriEff > 0)
  };
}

/** Estrae i primi gettoni: con l'adrenalina sempre 4 (o tutti, se sono meno). */
export function estrai(s, sys, scelti, rng = Math.random) {
  if (s.fase !== "componi" || s.difficolta === null || s.difficolta === undefined) return s;
  const p = parametri(s, sys);
  const comp = S.componi(p, rng);
  const totale = comp.bianchi + comp.neri;
  if (!totale) return s;
  const quanti = sys.adrenalina ? Math.min(4, totale) : Math.min(Math.max(1, Number(scelti) || 1), S.massimoPrima(totale));
  const { estratti, resto } = S.estrai(S.riempi(comp.bianchi, comp.neri), quanti, rng);
  return {
    ...s,
    fase: "mano",
    composizione: comp,
    primi: estratti,
    extra: [],
    resto,
    rischiato: false,
    adrenalina: !!sys.adrenalina,
    confusione: !!sys.confusione,
    trattiUsati: s.tratti.filter(i => p.alv[i]?.testo),
    cicatriciInGioco: p.cicatrici,
    usiBianchi: [],
    usiNeri: []
  };
}

/**
 * L'estrazione si vede: i gettoni appena usciti (dal posto «da» in poi) escono dal sacchetto uno dopo l'altro,
 * poi compare l'esito. Segna i nuovi (nuovo, ordine) e restituisce { passo, fine } in millisecondi,
 * oppure null se non è uscito niente di nuovo. Con tanti gettoni il passo si accorcia: in tutto resta sotto i due secondi e mezzo.
 */
export function animaEstrazione(gettoni, da) {
  const lista = Array.isArray(gettoni) ? gettoni : [];
  const inizio = Number(da);
  const n = lista.length - inizio;
  if (!Number.isInteger(inizio) || inizio < 0 || n <= 0) return null;
  const passo = Math.round(Math.min(260, 1300 / n));
  lista.forEach((g, j) => {
    if (j >= inizio) Object.assign(g, { nuovo: true, ordine: j - inizio });
  });
  return { passo, fine: 150 + (n - 1) * passo + 720 };
}

/** Rischiare: si estrae fino ad arrivare a 5; i ● li spende il narratore. */
export function rischia(s, rng = Math.random) {
  if (s.fase !== "mano" || !S.puoRischiare(s.primi, s.resto, s.rischiato)) return s;
  const { estratti, resto } = S.estrai(s.resto, S.quantiRischio(s.primi), rng);
  return { ...s, extra: estratti, resto, rischiato: true, usiNeri: [] };
}

/**
 * Chiudere la prova: cosa cambia sulla scheda e cosa va in chat.
 * Restituisce { update, dati, alNarratore, stato }.
 */
export function chiudi(s, sys, nome, t = k => k) {
  const alv = A.normalizza(sys.alveare);
  const e = esito(s, t);
  const { usiBianchi, usiNeri } = usiPuliti(s, e);

  // ○: il ○ di un tratto rafforzato è finito nel sacchetto; poi si rafforzano i tratti scelti.
  const daRafforzare = usiBianchi.filter(u => u.startsWith("rafforza:")).map(u => Number(u.slice(9)));
  const migliora = usiBianchi.filter(u => u === "migliora").length;
  for (const i of s.trattiUsati) if (alv[i]?.testo) alv[i].rafforzato = false;
  for (const i of daRafforzare) if (alv[i]?.testo) alv[i].rafforzato = true;

  // ●: se ha rischiato li spende il narratore.
  let sventure = 0, complica = 0, adrenalina = false, confusione = false;
  if (!s.rischiato) {
    for (const u of usiNeri) {
      if (u === "sventura") sventure++;
      else if (u === "adrenalina") adrenalina = true;
      else if (u === "confusione") confusione = true;
      else complica++;
    }
  }
  const alNarratore = s.rischiato ? e.neriEff : complica;

  // Adrenalina e confusione di inizio prova si tolgono dopo averla affrontata.
  const update = { "system.alveare": alv, "system.adrenalina": adrenalina, "system.confusione": confusione };
  if (sventure) update["system.sventure"] = [...(sys.sventure || []).map(v => ({ ...v })), { nome: "", gettoni: sventure }];

  const segni = arr => arr.map(g => (g === S.BIANCO ? "○" : "●")).join(" ");
  const colori = arr => arr.map(g => (g === S.BIANCO ? "bianco" : "nero"));
  const dati = {
    eroe: nome,
    obiettivo: s.obiettivo.trim(),
    difficolta: t(`NTE.Difficolta.${s.difficolta}`),
    pericolo: s.pericolo ? t(`NTE.Pericolo.${s.pericolo}`) : "",
    cruciale: s.cruciale,
    tratti: s.trattiUsati.map(i => alv[i]?.testo).filter(Boolean),
    sacchetto: t("NTE.Chat.Sacchetto", { b: s.composizione.bianchi, n: s.composizione.neri }),
    casuali: s.composizione.casuali.length,
    bianchi: s.composizione.bianchi,
    neri: s.composizione.neri,
    primi: segni(s.primi),
    extra: segni(s.extra),
    primiG: colori(s.primi),
    extraG: colori(s.extra),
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
  return { update, dati, alNarratore, stato: { ...s, fase: "chiusa", riepilogo: dati } };
}
