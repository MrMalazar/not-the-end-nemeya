// Prove delle regole pure. Si lanciano con: node --test test/
import { test } from "node:test";
import assert from "node:assert/strict";
import * as A from "../module/logic/alveare.mjs";
import * as S from "../module/logic/sacchetto.mjs";

const alveareDi = coppie => {
  const alv = Array.from({ length: A.NUMERO }, A.vuoto);
  for (const [i, testo] of coppie) alv[i].testo = testo;
  return alv;
};

test("tipi per anello", () => {
  assert.equal(A.tipoDi(0), "archetipo");
  for (let i = 1; i <= 6; i++) assert.equal(A.tipoDi(i), "qualita");
  for (let i = 7; i <= 18; i++) assert.equal(A.tipoDi(i), "abilita");
});

test("ogni qualità ha sei vicini e il centro tocca solo le qualità", () => {
  for (let i = 1; i <= 6; i++) {
    const vicini = [...Array(A.NUMERO).keys()].filter(j => A.adiacenti(i, j));
    assert.equal(vicini.length, 6, `qualità ${i}`);
  }
  const centro = [...Array(A.NUMERO).keys()].filter(j => A.adiacenti(0, j));
  assert.deepEqual(centro, [1, 2, 3, 4, 5, 6]);
});

test("normalizza riempie fino a 19 e pulisce i vuoti", () => {
  const alv = A.normalizza([
    { testo: " Astuto ", alt: "modo", rafforzato: true, simbolo: "astuzia", coloreSimbolo: "#1F6E68", colore: "#9B2F2A" },
    { testo: "", alt: "x", rafforzato: true, simbolo: "lotta", coloreSimbolo: "#123456", colore: "#123456" },
    { testo: "Forte", coloreSimbolo: "red; background: url(x)", colore: "blue" }
  ]);
  assert.equal(alv.length, 19);
  assert.deepEqual(alv[0], { testo: "Astuto", alt: "modo", rafforzato: true, simbolo: "astuzia", coloreSimbolo: "#1F6E68", colore: "#9B2F2A" });
  assert.deepEqual(alv[1], { testo: "", alt: "", rafforzato: false, simbolo: "", coloreSimbolo: "", colore: "" });
  assert.equal(alv[2].coloreSimbolo, "", "nella scheda arriva solo un colore #rrggbb");
  assert.equal(alv[2].colore, "", "anche per la cella");
});

test("guida: abilità solo accanto a una qualità", () => {
  const alv = alveareDi([[0, "Cacciatore"], [1, "Astuto"]]);
  assert.equal(A.tipoAccettato(7, alv), "abilita");
  assert.equal(A.tipoAccettato(18, alv), null);
  assert.equal(A.motivoBlocco(18, alv), "NTE.Guida.Blocco.Vicina");
});

test("guida: tre qualità di serie, poi il primo anello si chiude", () => {
  const alv = alveareDi([[1, "A"], [2, "B"], [3, "C"]]);
  assert.equal(A.tipoAccettato(4, alv), null);
  assert.equal(A.motivoBlocco(4, alv), "NTE.Guida.Blocco.Qualita");
  assert.equal(A.tipoAccettato(4, alv, { conta: "piu" }), "qualita");
});

test("guida: la lezione al posto di un tratto toglie un posto", () => {
  assert.deepEqual(A.limiti({ lezione: true }), { q: 3, a: 4, tot: 6 });
  assert.deepEqual(A.limiti({ conta: "meno" }), { q: 3, a: 4, tot: 4 });
});

test("abilità orfana", () => {
  const alv = alveareDi([[18, "Argomentare"]]);
  assert.equal(A.orfana(18, alv), true);
  alv[6].testo = "Geniale";
  assert.equal(A.orfana(18, alv), false);
});

test("daTratti dalla scheda di Lothar", () => {
  const alv = A.daTratti([[0, "Cacciatore di taglie", "archetipo"], [10, "Tirare con l'arco", "abilita"], [12, "Porgi l'altra guancia", "abilita", "modo"]]);
  assert.equal(alv[0].testo, "Cacciatore di taglie");
  assert.equal(alv[12].alt, "modo");
  assert.equal(alv[5].testo, "");
});

test("comporre il sacchetto", () => {
  const c = S.componi({ tratti: 4, rafforzati: 1, difficolta: 3, sventure: 1, cicatrici: 1, aiuti: 1, ostacoli: 1 });
  assert.deepEqual(c, { bianchi: 6, neri: 6, casuali: [] });
});

test("prova di gruppo: Lothar guida, Etienne aiuta con un tratto", () => {
  const c = S.componi({ tratti: 4, difficolta: 3, partecipanti: 1 });
  assert.equal(c.bianchi, 5);
  assert.equal(c.neri, 3);
});

test("confusione: i tratti diventano gettoni a caso", () => {
  let k = 0;
  const rng = () => (k++ % 2 ? 0.9 : 0.1);
  const c = S.componi({ tratti: 4, difficolta: 2, confusione: true }, rng);
  assert.deepEqual(c.casuali, ["bianco", "nero", "bianco", "nero"]);
  assert.equal(c.bianchi, 2);
  assert.equal(c.neri, 4);
});

test("estrarre senza rimettere", () => {
  const sacchetto = S.riempi(2, 3);
  const { estratti, resto } = S.estrai(sacchetto, 4, () => 0);
  assert.equal(estratti.length, 4);
  assert.equal(resto.length, 1);
  assert.deepEqual(S.conta([...estratti, ...resto]), { bianchi: 2, neri: 3 });
});

test("rischio: si arriva sempre a 5", () => {
  assert.equal(S.quantiRischio(["nero", "nero", "nero"]), 2);
  assert.equal(S.puoRischiare(["nero", "nero", "nero"], ["bianco", "nero"]), true);
  assert.equal(S.puoRischiare(["nero", "nero", "nero"], ["bianco"]), false);
  assert.equal(S.puoRischiare(["nero"], ["bianco", "nero", "nero", "nero"], true), false);
});

test("massimo alla prima estrazione", () => {
  assert.equal(S.massimoPrima(9), 4);
  assert.equal(S.massimoPrima(2), 2);
  assert.equal(S.massimoPrima(0), 1);
});

test("uscire di scena e cicatrici", () => {
  assert.equal(S.esceDiScena(2, 2), true);
  assert.equal(S.esceDiScena(5, 0), false);
  assert.equal(S.esceDiScena(S.neriEffettivi(2, 1), 2), false);
});

test("probabilità: 1 ○ e 3 ●, estrarne 4 assicura il successo", () => {
  assert.equal(S.probAlmenoUnBianco(1, 3, 4), 1);
  assert.ok(Math.abs(S.probAlmenoUnBianco(1, 3, 1) - 0.25) < 1e-9);
  const somma = [0, 1, 2, 3].reduce((p, x) => p + S.probNeri(3, 3, 3, x), 0);
  assert.ok(Math.abs(somma - 1) < 1e-9);
  assert.ok(Math.abs(S.probUscita(4, 4, 3, 2) - S.probNeri(4, 4, 3, 2) - S.probNeri(4, 4, 3, 3)) < 1e-9);
});

import * as V from "../module/logic/scheda.mjs";
const t = (k, d) => (d ? `${k}${JSON.stringify(d)}` : k);

test("scheda: in Modifica con la guida i posti vuoti validi hanno il +", () => {
  const alv = alveareDi([[0, "Hacker"], [1, "Astuto"]]);
  const es = V.esagoni(alv, { modifica: true, guida: true, aperto: null, varianti: {}, t, idBase: "s", puoProvare: true });
  assert.equal(es.length, 19);
  assert.equal(es[7].piu, true);
  assert.equal(es[18].piu, false);
  assert.match(es[18].classi, /bloccato/);
  assert.equal(es[0].testo, "Hacker");
});

test("scheda: in Gioco gli esagoni vuoti non si cliccano", () => {
  const alv = alveareDi([[0, "Hacker"]]);
  const es = V.esagoni(alv, { modifica: false, guida: false, aperto: null, varianti: {}, t, idBase: "s", puoProvare: true, inGioco: new Set([0]) });
  assert.equal(es[0].disabilitato, false);
  assert.equal(es[5].disabilitato, true);
  assert.match(es[0].classi, /in-gioco/);
});

test("guida: elenco di quel che manca", () => {
  const sys = { frase: "Un cacciatore", rischio: "", alveare: alveareDi([[0, "A"], [1, "B"], [2, "C"], [3, "D"], [7, "E"], [8, "F"], [9, "G"], [10, "H"]]), risorse: [{ nome: "Arco" }, { nome: "Frecce" }, { nome: "Manette" }] };
  const todo = V.checklist("Lothar", sys, {}, t);
  assert.deepEqual(todo.map(x => x.ok || x.facoltativo), [true, true, true, true, true, true, true]);
  const g = V.testoGuida("esagono:11", sys.alveare, {}, 0, t);
  assert.equal(g.chiave, "abilita");
  assert.equal(g.motivo, "NTE.Guida.Blocco.Abilita");
  assert.equal(V.testoGuida("esagono:18", sys.alveare, {}, 0, t).motivo, "NTE.Guida.Blocco.Vicina");
});

import * as F from "../module/logic/sfida.mjs";
import { SFIDE_RACCOLTE } from "../module/data/sfide-raccolte.mjs";
const SFIDA = id => SFIDE_RACCOLTE.find(x => x.id === id);

test("sfida: l'eccezione senza pericolo eredita quello della sfida", () => {
  assert.equal(F.pericoloEffettivo(-1, 3), 3);
  assert.equal(F.pericoloEffettivo(0, 3), 0);
  assert.equal(F.pericoloEffettivo(2, 3), 2);
});

test("sfida: righe e richiesta dal Barone Cornelius", () => {
  const b = SFIDA("il-barone-cornelius");
  const sys = F.comeSistema(b);
  const r = F.righe(sys, t);
  assert.equal(r.length, 3);
  assert.equal(r[0].difficolta, 4);
  assert.equal(r[0].pericolo, 3);
  assert.equal(r[2].pericolo, 3);
  const req = F.richiesta(b.nome, sys, 0, t);
  assert.deepEqual([req.difficolta, req.pericolo], [5, 2]);
  assert.equal(req.obiettivo, "Affrontarlo in duello · Il Barone Cornelius");
});

test("sfida: una prova impossibile non si manda", () => {
  const d = SFIDA("il-dedalo-del-gelido-tormento");
  const sys = F.comeSistema(d);
  assert.equal(F.richiesta(d.nome, sys, 0, t), null);
  assert.equal(F.righe(sys, t)[1].puoUsare, false);
  assert.equal(F.richiesta(d.nome, sys, 1, t).pericolo, 0);
});

test("sfide raccolte: valori ammessi, la prima prova è generale, ogni sfida ha la sua fonte", () => {
  assert.ok(SFIDE_RACCOLTE.length >= 80, `${SFIDE_RACCOLTE.length} sfide`);
  assert.equal(new Set(SFIDE_RACCOLTE.map(s => s.id)).size, SFIDE_RACCOLTE.length);
  for (const s of SFIDE_RACCOLTE) {
    assert.ok(F.TIPI.includes(s.tipo), s.id);
    assert.ok(s.nome && s.descrizione, s.id);
    assert.ok(["Manuale", "Echoes"].includes(s.fonte.libro) && s.fonte.pagina > 0, s.id);
    assert.ok(s.generi.length, s.id);
    const [g, ...altre] = s.prove;
    assert.ok(F.DIFFICOLTA.includes(g.difficolta) && F.PERICOLI.includes(g.pericolo), `${s.id}: prova generale`);
    for (const p of altre) {
      assert.ok(F.DIFFICOLTA_ECCEZIONE.includes(p.difficolta), `${s.id}: ${p.prova}`);
      assert.ok(F.PERICOLI_ECCEZIONE.includes(p.pericolo), `${s.id}: ${p.prova}`);
      assert.ok(p.prova.length <= 90 && !p.prova.includes("—"), `${s.id}: ${p.prova}`);
    }
    for (const x of [].concat(s.sventure, s.complicazioni, s.testo, [s.descrizione, s.regole, s.approfondimenti])) assert.ok(!/\(\d b\)/.test(x), `${s.id}: simbolo b rimasto in «${x}»`);
  }
});

test("sfide raccolte: dalla libreria alla scheda, con la fonte", () => {
  const s = SFIDE_RACCOLTE.find(x => x.id === "agenti-della-booker-s");
  const d = F.daRaccolta(s);
  assert.equal(d.name, "Agenti della Booker's");
  assert.equal(d["system.difficolta"], "4");
  assert.equal(d["system.pericolo"], 4);
  assert.equal(d["system.eccezioni"].length, 3);
  assert.equal(d["system.fonte"], "Echoes, p. 110 · New Orleans 1920 · Il cimitero dei marinai");
  const r = F.richiestaDaRaccolta(s, 2, t);
  assert.deepEqual([r.difficolta, r.pericolo], [3, 4]);
});

test("sfide: difficoltà «come la sfida» nelle eccezioni", () => {
  const sys = { difficolta: "4", pericolo: 3, eccezioni: [{ prova: "Durante un temporale", difficolta: "come", pericolo: 2 }] };
  const r = F.righe(sys, t);
  assert.equal(r[1].difficolta, 4);
  assert.equal(r[1].pericolo, 2);
  assert.deepEqual([F.richiesta("X", sys, 0, t).difficolta, F.richiesta("X", sys, 0, t).pericolo], [4, 2]);
  assert.deepEqual(F.gettoni("4").map(g => g.pieno), [true, true, true, true, false, false]);
  assert.deepEqual(F.gettoni("impossibile"), []);
  assert.equal(F.classePericolo(1), "estremo");
});

test("libreria: divisa per tipo, filtri per genere e ricerca, dettaglio con le righe", () => {
  const tutte = F.libreria({ SFIDE: SFIDE_RACCOLTE, t });
  assert.equal(tutte.trovate, SFIDE_RACCOLTE.length);
  assert.equal(tutte.gruppi.reduce((n, g) => n + g.sfide.length, 0), SFIDE_RACCOLTE.length);
  const luoghi = F.libreria({ SFIDE: SFIDE_RACCOLTE, tipo: "luogo", genere: "fiaba", t });
  assert.ok(luoghi.gruppi.every(g => g.tipo === "luogo"));
  assert.ok(luoghi.trovate > 0 && luoghi.trovate < tutte.trovate);
  const cerca = F.libreria({ SFIDE: SFIDE_RACCOLTE, cerca: "sassofono", t });
  assert.ok(cerca.gruppi.flatMap(g => g.sfide).some(s => s.id === "affrontare-la-echo-danse-macabre"));
  const d = F.dettaglio(SFIDE_RACCOLTE, "il-barone-cornelius", t);
  assert.equal(d.prove.length, 3);
  assert.equal(d.prove[0].prova, "Affrontarlo");
  assert.ok(d.regole.length > 0);
});

test("libreria: esempi per i passi della creazione, senza doppioni", () => {
  for (const passo of ["eccezioni", "sventure", "complicazioni"]) {
    const e = F.esempiPasso(SFIDE_RACCOLTE, "persona", passo, 12);
    assert.equal(e.length, 12, passo);
    assert.equal(new Set(e.map(x => x.testo.toLowerCase())).size, e.length, passo);
  }
  assert.ok(F.esempiPasso(SFIDE_RACCOLTE, "persona", "eccezioni").every(x => x.difficolta !== "come"));
  assert.equal(F.esempiPasso(SFIDE_RACCOLTE, "luogo", "chi", 3).length, 3);
});

test("ricomincia: svuota solo le parti scelte e prepara l'annullamento", () => {
  const actor = { img: "ritratto.webp", system: { frase: "Una frase", rischio: "Tutto", colore: "#123456", alveare: [{ testo: "Mago", alt: "", rafforzato: true }], risorse: [{ nome: "Bastone", rara: false }], sventure: [{ nome: "Ferito", gettoni: 1 }], cicatrici: [{ nome: "Segno" }], adrenalina: true, confusione: false } };
  const { dati, prima } = V.reset(actor, V.RESET_DI_SERIE, { narratore: false });
  assert.equal(dati["system.alveare"].length, 19);
  assert.ok(dati["system.alveare"].every(e => !e.testo && !e.rafforzato));
  assert.equal(dati["system.frase"], "");
  assert.equal(dati["system.risorse"].length, 5);
  assert.ok(!("system.sventure" in dati) && !("img" in dati));
  assert.equal(prima["system.alveare"][0].testo, "Mago");
  const segni = V.reset(actor, { segni: true, aspetto: true }, { narratore: false, ritratto: "icons/svg/mystery-man.svg" });
  assert.ok(!("system.sventure" in segni.dati), "chi gioca non toglie le sventure");
  assert.equal(segni.dati["system.adrenalina"], false);
  assert.equal(segni.dati.img, "icons/svg/mystery-man.svg");
  assert.ok("system.sventure" in V.reset(actor, { segni: true }, { narratore: true }).dati);
  assert.deepEqual(V.nomiReset({ alveare: true, segni: true }, k => k, false), ["NTE.Reset.Breve.alveare", "NTE.Reset.Breve.segniGiocatore"]);
});

test("colore: testo bianco sui colori scuri, scuro su quelli chiari", () => {
  assert.equal(V.testoSopra("#9A521F"), "#FFFFFF");
  assert.equal(V.testoSopra("#1F6E68"), "#FFFFFF");
  assert.equal(V.testoSopra("#F2D14B"), "#15161B");
  assert.equal(V.testoSopra("nonsense"), "#FFFFFF");
});

/* Raccoglitori per genere */

const { GENERI } = await import("../module/data/raccoglitori.mjs");
const CARICA = await import("../module/data/carica.mjs");
// I ruoli stanno in un file per genere: qui si caricano tutti, come farebbe il compendio aprendo ogni genere.
const PIENI = {};
for (const g of GENERI) PIENI[g.id] = await CARICA.ruoliGenere(g.id);
const conRuoliDi = id => VS.conRuoli(GENERI, id, PIENI[id]);
const { ESEMPI: ES, AMBIENTAZIONI: AMB, SCHEDE: SCH } = await import("../module/data/esempi.mjs");
const VS = await import("../module/logic/scheda.mjs");
const tr = (k, d) => (d ? `${k}:${JSON.stringify(d)}` : k);
const { readFileSync } = await import("node:fs");
const GL = await import("../module/data/glossario.mjs");

test("glossario: voci con id unici, termine e definizione; ○ e ● come sulla scheda", () => {
  const voci = GL.vociGlossario();
  assert.ok(voci.length >= 50);
  assert.equal(new Set(voci.map(v => v.id)).size, voci.length);
  for (const v of voci) {
    assert.match(v.id, /^[a-z-]+$/);
    assert.ok(v.termine.trim() && v.definizione.trim().endsWith("."), v.id);
    assert.ok(!/—/.test(v.definizione), "niente trattini lunghi: " + v.id);
  }
  const per = Object.fromEntries(voci.map(v => [v.id, v.definizione]));
  assert.match(per.rischiare, /5 in tutto/);
  assert.match(per.pericolo, /con 4 ●/);
  assert.match(per.adrenalina, /4 gettoni/);
});
const LINGUA = JSON.parse(readFileSync(new URL("../lang/it.json", import.meta.url), "utf8"));
const it = (k, d) => {
  let v = k.split(".").reduce((o, x) => o?.[x], LINGUA);
  if (typeof v !== "string") throw new Error("chiave mancante " + k);
  for (const [a, b] of Object.entries(d || {})) v = v.replaceAll(`{${a}}`, String(b));
  return v;
};

test("guida: la ricerca trova fasi, consigli, parole, ruoli ed eroi, anche senza accenti", () => {
  const generi = conRuoliDi("fantasy");
  const c = VS.contestoCompendio({ GENERI: generi, genere: "fantasy", t: it });
  const indice = VS.indiceGuida({ GENERI: generi, SCHEDE: SCH, GLOSSARIO: GL.GLOSSARIO, genere: "fantasy", come: c.come, risultati: c.risultati, ruoli: c.ruoli, t: it });
  assert.deepEqual([...new Set(indice.map(v => v.gruppo))].sort(), ["come", "consigli", "eroi", "glossario", "guida", "parole", "ruoli"]);
  assert.equal(indice.filter(v => v.gruppo === "glossario").length, GL.vociGlossario().length, "tutte le voci del glossario");
  const adr = VS.cercaGuida(indice, "adrenalina").find(g => g.gruppo === "glossario").voci[0];
  assert.deepEqual([adr.titolo, adr.dati.action, adr.dati.voce, adr.dati.chiudi], ["Adrenalina", "voceGlossario", "adrenalina", "1"]);
  assert.ok(!adr.testo.includes("Nella prossima prova"), "nei risultati solo la prima frase");
  assert.ok(VS.cercaGuida(indice, "profondita").some(g => g.gruppo === "glossario"), "senza accenti anche nel glossario");
  assert.equal(indice.filter(v => v.gruppo === "ruoli").length, c.ruoli.length, "tutti i ruoli del genere");
  assert.deepEqual(VS.cercaGuida(indice, "a"), [], "con una lettera non cerca");

  const qualita = VS.cercaGuida(indice, "qualita").find(g => g.gruppo === "consigli");
  assert.ok(qualita.voci.some(v => v.dati.action === "campo" && v.dati.campo === "qualita"), "«qualita» trova «Qualità»");
  const corona = VS.cercaGuida(indice, "corona esterna").find(g => g.gruppo === "guida").voci[0];
  assert.deepEqual([corona.dati.action, corona.dati.fase, corona.dati.spiega], ["fase", "5", "1"], "dal testo della spiegazione si arriva alla fase, con la spiegazione aperta");
  assert.ok(VS.cercaGuida(indice, "cicatrice").find(g => g.gruppo === "guida").voci.some(v => v.dati.apri === "varianti"));

  const r0 = c.ruoli[0];
  const tratto = r0.filtro.split(" · ")[2];
  const ruoli = VS.cercaGuida(indice, tratto, 2000).find(g => g.gruppo === "ruoli");
  assert.ok(ruoli.voci.some(v => v.dati.ruolo === r0.id), "un ruolo si trova anche da un suo tratto");
  assert.ok("daFuori" in ruoli.voci[0].dati && ruoli.voci[0].dati.chiudi === "1");

  const g = generi.find(x => x.id === "fantasy");
  const p = VS.paroleFamiglia(g, g.famiglie[0]);
  const parola = VS.cercaGuida(indice, p.qualita[0], 2000).find(x => x.gruppo === "parole").voci.find(v => v.titolo === p.qualita[0]);
  assert.deepEqual([parola.dati.action, parola.dati.tipo, parola.dati.cat], ["esempio", "qualita", "tratto"]);
  assert.ok(!("chiudi" in parola.dati), "scrivere una parola lascia la ricerca aperta");

  const eroe = VS.schedeDelGenere(SCH, g)[0].schede[0];
  const trovato = VS.cercaGuida(indice, eroe.nome).find(x => x.gruppo === "eroi").voci.find(v => v.dati.id === eroe.id);
  assert.equal(trovato.dati.action, "vediEroe");

  const molti = VS.cercaGuida(indice, "ma");
  assert.ok(molti.every(x => x.voci.length <= 6) && molti.some(x => x.oltre > 0), "sei per gruppo, poi «e altri»");
  assert.deepEqual(molti.map(x => x.gruppo), VS.GRUPPI_RICERCA.filter(k => molti.some(x => x.gruppo === k)), "i gruppi nel loro ordine");
  const primi = VS.cercaGuida(indice, "mag").find(x => x.gruppo === "ruoli").voci;
  assert.ok(VS.normalizzaRicerca(primi[0].titolo).startsWith("mag"), "prima i titoli che cominciano con la parola");
});

test("guida: a vista la prima riga dell'aiuto, il resto a richiesta", () => {
  const alv = alveareDi([[0, "Mago"]]);
  const q = VS.testoGuida("esagono:1", alv, { conta: "otto" }, 1, it);
  assert.equal(q.primaRiga, it("NTE.Guida.Qualita.Riga"));
  assert.ok(q.altro && q.indeciso, "«se sei indeciso» va in «Altri spunti»");
  const f = VS.testoGuida("frase", alv, { conta: "otto" }, 1, it);
  assert.ok(f.altro && f.domande.length === 1 && f.nota);
  const n = VS.testoGuida("nome", alv, { conta: "otto" }, 1, it);
  assert.equal(n.altro, false, "il nome ha una riga sola: niente tendina");
});

test("raccoglitori: id unici, almeno un archetipo, niente parole ripetute", () => {
  const generi = new Set();
  for (const g of GENERI) {
    assert.ok(!generi.has(g.id), g.id);
    generi.add(g.id);
    assert.ok(g.raccoglitori.length > 0, g.id);
    const ids = new Set();
    for (const r of g.raccoglitori) {
      assert.ok(!ids.has(r.id), `${g.id}/${r.id}`);
      ids.add(r.id);
      assert.ok(r.archetipi.length > 0, `${g.id}/${r.id} senza archetipi`);
      assert.ok(r.fonti.length > 0, `${g.id}/${r.id} senza fonti`);
      for (const k of ["archetipi", "qualita", "abilita", "alt"]) {
        const minuscole = r[k].map(w => w.toLowerCase());
        assert.equal(new Set(minuscole).size, minuscole.length, `${g.id}/${r.id}/${k}`);
      }
    }
    for (const n of g.nomi) assert.ok(n.titolo && n.nomi.length > 0, `${g.id} nomi`);
  }
  assert.deepEqual(GENERI.map(g => g.id), ["fantasy", "fantascienza", "mondo-reale", "storico", "horror", "fiaba"]);
});

test("ruoli: categorie divise in ruoli base, 3 qualità e 4 abilità, nomi unici nel genere, categorie di una parola", () => {
  let totale = 0;
  for (const g of GENERI) {
    const famiglie = PIENI[g.id];
    assert.ok(famiglie, `${g.id}: file dei ruoli mancante`);
    // Le famiglie del file sono quelle di raccoglitori.mjs, nello stesso ordine e con gli stessi conti.
    assert.deepEqual(famiglie.map(f => f.id), g.famiglie.map(f => f.id), `${g.id}: famiglie diverse`);
    assert.deepEqual(famiglie.map(f => f.n), g.famiglie.map(f => f.n), `${g.id}: conti diversi`);
    assert.deepEqual(famiglie.map(f => f.basi.length), g.famiglie.map(f => f.nBasi), `${g.id}: ruoli base diversi`);
    const ruoli = famiglie.flatMap(f => f.ruoli);
    totale += ruoli.length;
    assert.ok(ruoli.length > 900 && ruoli.length <= 1000, `${g.id}: ${ruoli.length} ruoli`);
    assert.equal(new Set(ruoli.map(r => r.id)).size, ruoli.length, `${g.id}: id ripetuti`);
    // Nomi unici, contando anche la forma al femminile quando è diversa.
    const nomi = ruoli.flatMap(r => (r.forme && r.forme.nome !== r.nome ? [r.nome, r.forme.nome] : [r.nome])).map(n => n.toLowerCase());
    assert.equal(new Set(nomi).size, nomi.length, `${g.id}: nomi ripetuti`);
    assert.equal(new Set(famiglie.map(f => f.id)).size, famiglie.length, `${g.id}: famiglie ripetute`);
    const raccoglitori = new Set(g.raccoglitori.map(r => r.id));
    for (const f of famiglie) {
      assert.equal(f.nome.split(/\s+/).length, 1, `${g.id}/${f.id}: «${f.nome}» deve essere una parola sola`);
      for (const id of f.raccoglitori) assert.ok(raccoglitori.has(id), `${g.id}/${f.id} → ${id}`);
      assert.ok(f.basi.length >= 10 && f.basi.length <= 16, `${g.id}/${f.id}: ${f.basi.length} ruoli base`);
      assert.equal(new Set(f.basi.map(b => b.id)).size, f.basi.length, `${g.id}/${f.id}: ruoli base ripetuti`);
      assert.deepEqual(f.ruoli, f.basi.flatMap(b => b.ruoli), `${g.id}/${f.id}: elenco piatto diverso`);
      for (const b of f.basi) {
        assert.ok(b.come.length >= 1 && b.come.length <= 2 && b.come.every(w => VS.COME.includes(w)), `${g.id}/${b.id}: come ${b.come}`);
        assert.equal(new Set(b.come).size, b.come.length, `${g.id}/${b.id}: parola ripetuta`);
        assert.ok(b.ruoli.length >= 3, `${g.id}/${b.id}: ${b.ruoli.length} sfumature`);
        for (const r of b.ruoli) assert.ok(r.base === b.id && r.baseNome === b.nome, `${g.id}/${r.id}: ruolo base`);
      }
      for (const r of f.ruoli) {
        assert.ok(r.id, `${g.id}: ruolo senza id («${r.nome}»)`);
        assert.equal(r.qualita.length, 3, `${g.id}/${r.id} qualità`);
        assert.equal(r.abilita.length, 4, `${g.id}/${r.id} abilità`);
        const tratti = [r.nome, ...r.qualita, ...r.abilita];
        if (r.forme) {
          assert.equal(r.forme.qualita.length, 3, `${g.id}/${r.id} qualità al femminile`);
          tratti.push(...r.forme.qualita.filter((q, k) => q !== r.qualita[k]));
          if (r.forme.nome !== r.nome) tratti.push(r.forme.nome);
        }
        for (const x of tratti) assert.ok(x && x.length <= 26 && !/[—–]/.test(x), `${g.id}/${r.id}: «${x}»`);
        assert.equal(new Set(tratti.map(x => x.toLowerCase())).size, tratti.length, `${g.id}/${r.id}: tratto ripetuto`);
      }
    }
  }
  assert.equal(totale, 5851);
});

test("ruoli: «usa come base» riempie un alveare valido, con ogni abilità accanto a una qualità", () => {
  for (const g of GENERI) {
    for (const r of PIENI[g.id].flatMap(f => f.ruoli)) {
      const alv = A.daTratti(VS.trattiRuolo(r));
      const c = A.conta(alv);
      assert.equal(alv[0].testo, r.nome);
      assert.equal(c.q, 3, r.id);
      assert.equal(c.a, 4, r.id);
      for (let i = 0; i < A.NUMERO; i++) if (alv[i].testo && A.tipoDi(i) === "abilita") assert.ok(!A.orfana(i, alv), `${r.id}: abilità ${i} orfana`);
      // Al femminile cambiano solo il nome e le qualità.
      if (r.forme) {
        const f = A.daTratti(VS.trattiRuolo(r, "f"));
        assert.equal(f[0].testo, r.forme.nome);
        assert.deepEqual([1, 2, 3].map(i => f[i].testo), r.forme.qualita);
        assert.deepEqual([7, 8, 9, 10].map(i => f[i].testo), [7, 8, 9, 10].map(i => alv[i].testo));
      }
    }
  }
});

test("carica: lo stesso id del costruttore, e i ruoli si caricano una volta sola", async () => {
  assert.equal(CARICA.slug("Città d'acciaio è già qui"), "citta-d-acciaio-e-gia-qui");
  assert.equal(CARICA.slug("  Maestro d’armi  "), "maestro-darmi");
  assert.equal(await CARICA.ruoliGenere("fiaba"), PIENI.fiaba);
  assert.equal(CARICA.ruoliCaricati("fiaba"), PIENI.fiaba);
  assert.equal(await CARICA.ruoliGenere(""), null);
  // Senza ruoli caricati GENERI resta com'è; con i ruoli cambia solo il genere chiesto.
  assert.equal(VS.conRuoli(GENERI, "fiaba", null), GENERI);
  const pieni = conRuoliDi("fiaba");
  assert.equal(pieni.find(g => g.id === "fiaba").famiglie, PIENI.fiaba);
  assert.equal(pieni.find(g => g.id === "fantasy"), GENERI.find(g => g.id === "fantasy"));
});

test("compendio: id sconosciuti tornano ai primi, il ruolo della ricerca porta con sé categoria e ruolo base", () => {
  const vuoto = VS.scegliRuolo(GENERI, "nessuno", "nessuna", null);
  assert.equal(vuoto.g.id, "fantasy");
  assert.equal(vuoto.f.id, GENERI[0].famiglie[0].id);
  assert.equal(vuoto.r, null);
  // Senza ruoli caricati nessun ruolo si trova, ma niente si rompe.
  assert.equal(VS.scegliRuolo(GENERI, "mondo-reale", "cucina", "cuoco").r, null);
  const vuota = VS.contestoCompendio({ GENERI, genere: "mondo-reale", famiglia: "cucina", t: tr });
  assert.deepEqual([vuota.basi.length, vuota.ruoli.length, vuota.base, vuota.ruolo], [0, 0, null, null]);
  const generi = conRuoliDi("mondo-reale");
  const cuoco = VS.scegliRuolo(generi, "mondo-reale", "uffici", "cuoco");
  assert.equal(cuoco.f.id, "cucina");
  assert.equal(cuoco.r.nome, "Cuoco");
  const c = VS.contestoCompendio({ GENERI: generi, genere: "mondo-reale", famiglia: "uffici", ruolo: "cuoco", t: tr });
  assert.equal(c.generi.filter(x => x.attivo).length, 1);
  assert.equal(c.famiglie.find(x => x.attiva).id, "cucina");
  const cucina = PIENI["mondo-reale"].find(f => f.id === "cucina");
  assert.equal(c.nBasi, cucina.basi.length);
  assert.equal(c.nRuoli, cucina.ruoli.length);
  assert.equal(c.nGenere, PIENI["mondo-reale"].reduce((n, f) => n + f.n, 0));
  assert.equal(c.ruoli.length, c.nGenere);
  // Senza parole scelte si vedono tutti i ruoli base, nell'ordine del file; quello del ruolo scelto è aperto.
  assert.deepEqual(c.basi.map(b => b.id), cucina.basi.map(b => b.id));
  assert.deepEqual(c.basi.filter(b => b.attiva).map(b => b.id), ["cuoco"]);
  assert.equal(c.base.id, "cuoco");
  assert.ok(c.base.sfumature.find(x => x.id === "cuoco").attivo);
  assert.ok(c.ruoli.find(x => x.id === "cuoco").filtro.includes("cucinare"));
  // La ricerca: ogni sfumatura del genere una volta, sotto il suo ruolo base.
  assert.equal(c.risultati.reduce((n, b) => n + b.ruoli.length, 0), c.nGenere);
  assert.ok(c.risultati.every(b => b.ruoli.every(x => x.famiglia && x.base)));
  assert.equal(c.ruolo.nome, "Cuoco");
  assert.equal(c.ruolo.base, "Cuoco");
  assert.equal(c.ruolo.forme, null);
  assert.equal(c.ruolo.miniatura.filter(m => m.tipo !== "vuoto").length, 8);
  // Un ruolo base aperto senza sfumatura scelta.
  const aperto = VS.contestoCompendio({ GENERI: generi, genere: "mondo-reale", famiglia: "cucina", base: "chef", t: tr });
  assert.equal(aperto.base.id, "chef");
  assert.equal(aperto.ruolo, null);
  assert.equal(VS.contestoCompendio({ GENERI: generi, genere: "mondo-reale", famiglia: "cucina", base: "nessuno", t: tr }).base, null);
});

test("compendio: «Come te la cavi?» tiene i ruoli base che usano le parole scelte, prima quelli che le usano di più", () => {
  const generi = conRuoliDi("fantasy");
  const magia = PIENI.fantasy.find(f => f.id === "magia");
  const o = { GENERI: generi, genere: "fantasy", famiglia: "magia", t: tr };
  const tutti = VS.contestoCompendio(o);
  const usate = new Set(magia.basi.flatMap(b => b.come));
  assert.deepEqual(tutti.come.map(c => c.parola), VS.COME.filter(w => usate.has(w)));
  assert.ok(tutti.comeTutti && tutti.come.every(c => !c.attiva && c.spiega === `NTE.Come.${c.parola}Spiega`));
  const dono = VS.contestoCompendio(Object.assign({}, o, { come: ["Dono"] }));
  assert.ok(!dono.comeTutti && dono.come.find(c => c.parola === "Dono").attiva);
  assert.ok(dono.basi.every(b => b.come.includes("Dono")));
  const punti = dono.basi.map(b => VS.puntiCome(b, ["Dono"]));
  assert.deepEqual(punti, punti.slice().sort((a, b) => b - a));
  assert.equal(dono.basi[0].come[0], "Dono");
  assert.equal(dono.basi[0].comeTesto, dono.basi[0].come.map(w => `NTE.Come.${w}`).join(" · "));
  // Due parole: la prima parola di un ruolo base vale 2, la seconda 1.
  assert.equal(VS.puntiCome({ come: ["Forza", "Dono"] }, ["Dono", "Forza"]), 3);
  assert.equal(VS.puntiCome({ come: ["Forza", "Dono"] }, ["Testa"]), 0);
  // Una parola che nessun ruolo base della categoria usa non conta e non si vede.
  const fuori = VS.COME.find(w => !usate.has(w));
  if (fuori) {
    const c = VS.contestoCompendio(Object.assign({}, o, { come: [fuori] }));
    assert.ok(c.comeTutti);
    assert.equal(c.basi.length, magia.basi.length);
  }
  // Il ruolo base del ruolo scelto resta anche se le parole lo escluderebbero.
  const altro = magia.basi.find(b => !b.come.includes("Forza"));
  const c = VS.contestoCompendio(Object.assign({}, o, { come: ["Forza"], ruolo: altro.ruoli[0].id }));
  assert.ok(c.basi.some(b => b.id === altro.id && b.attiva));
  assert.ok(c.basi.filter(b => !b.attiva).every(b => b.come.includes("Forza")));
  assert.deepEqual(VS.comeScelte(magia, ["Forza", "Forza?", fuori]), ["Forza"]);
});

test("compendio: i ruoli che valgono per tutti mostrano le due forme e la forma scelta decide nome e qualità", () => {
  const generi = conRuoliDi("fantasy");
  const r = PIENI.fantasy.flatMap(f => f.ruoli).find(x => x.nome === "Borsaiolo");
  assert.equal(r.forme.nome, "Borsaiola");
  assert.equal(VS.etichettaRuolo(r), "Borsaiolo / Borsaiola");
  const o = { GENERI: generi, genere: "fantasy", famiglia: "magia", ruolo: r.id, t: tr };
  const m = VS.contestoCompendio(o);
  assert.equal(m.ruolo.nome, "Borsaiolo");
  assert.deepEqual(m.ruolo.forme.map(x => [x.nome, x.attiva]), [["Borsaiolo", true], ["Borsaiola", false]]);
  assert.equal(m.base.sfumature.find(x => x.id === r.id).nome, "Borsaiolo / Borsaiola");
  const f = VS.contestoCompendio(Object.assign({}, o, { forma: "f" }));
  assert.equal(f.ruolo.nome, "Borsaiola");
  assert.deepEqual(f.ruolo.qualita, r.forme.qualita);
  assert.deepEqual(f.ruolo.abilita, r.abilita);
  // Stesso nome nelle due forme: i bottoni dicono la forma, non il nome.
  const nipote = PIENI.fiaba.flatMap(x => x.ruoli).find(x => x.nome === "Nipote dei nonni");
  assert.equal(VS.etichettaRuolo(nipote), "Nipote dei nonni");
  const n = VS.contestoCompendio({ GENERI: conRuoliDi("fiaba"), genere: "fiaba", famiglia: "bosco", ruolo: nipote.id, t: tr });
  assert.deepEqual(n.ruolo.forme.map(x => x.nome), ["NTE.Compendio.FormaM", "NTE.Compendio.FormaF"]);
});

test("somiglia a: dalle parole dell'alveare i ruoli base più vicini, con i tratti che mancano", () => {
  assert.equal(VS.radice("Cacciatrice"), "cacciator");
  assert.equal(VS.radice("Poetessa"), "poete");
  assert.equal(VS.radice("Lupi"), "lup");
  assert.deepEqual(VS.paroleDi("Tirare con l'arco"), VS.paroleDi("Tirare frecce"));
  const alv = testi => testi.map(testo => ({ testo }));
  assert.deepEqual(VS.somiglia(PIENI.fantasy, alv(["", " "])), []);
  assert.deepEqual(VS.somiglia([], alv(["Arco"])), []);
  const s = VS.somiglia(PIENI.fantasy, alv(["", "Silenzioso", "", "", "", "", "", "Arco"]));
  assert.equal(s.length, 3);
  assert.equal(new Set(s.map(x => `${x.famiglia}:${x.baseId}`)).size, 3, "tre ruoli base diversi");
  assert.ok(s.some(x => ["Arciere", "Ranger", "Elfo"].includes(x.base)), s.map(x => x.base).join());
  for (const x of s) {
    assert.ok(x.mancano.length > 0 && x.mancano.length <= 4);
    assert.ok(x.mancano.every(m => ["qualita", "abilita"].includes(m.tipo) && !["silenzioso", "arco"].includes(m.testo.toLowerCase())));
  }
  // Al femminile: nome e qualità dei ruoli che valgono per tutti.
  const lupa = VS.somiglia(PIENI.fiaba, alv(["", "Feroce", "", "", "", "", "", "Ululare"]), { forma: "f" })[0];
  assert.equal(lupa.nome, "Lupa");
  assert.deepEqual(lupa.mancano.filter(m => m.tipo === "qualita").map(m => m.testo), ["Fiera", "Affamata"]);
  // Nel compendio arriva con l'alveare.
  const c = VS.contestoCompendio({ GENERI: conRuoliDi("fiaba"), genere: "fiaba", famiglia: "bosco", alveare: alv(["", "Feroce", "", "", "", "", "", "Ululare"]), t: tr });
  assert.equal(c.somiglia[0].base, "Lupo");
  assert.deepEqual(VS.contestoCompendio({ GENERI: conRuoliDi("fiaba"), genere: "fiaba", famiglia: "bosco", t: tr }).somiglia, []);
});

test("compendio: le parole seguono il campo attivo", () => {
  const base = { genere: "fantasy", famiglia: "magia", ESEMPI: ES, AMBIENTAZIONI: AMB, SCHEDE: SCH, GENERI, t: tr };
  const mago = GENERI[0].raccoglitori.find(r => r.id === "mago");
  const tutto = VS.sezioniParole(Object.assign({}, base, { campo: null }));
  assert.deepEqual(tutto.sezioni.map(s => s.titolo), ["NTE.Tipo.archetipoPlurale", "NTE.Tipo.qualitaPlurale", "NTE.Tipo.abilitaPlurale", "NTE.Compendio.Alternativi"]);
  assert.ok(tutto.nota.startsWith("NTE.Raccoglitori.Fonti"));
  const arch = VS.sezioniParole(Object.assign({}, base, { campo: "esagono:0" }));
  assert.deepEqual(arch.sezioni[0].chips.map(c => c.testo), mago.archetipi);
  assert.ok(arch.sezioni[0].chips.every(c => c.tipo === "archetipo"));
  const nomi = VS.sezioniParole(Object.assign({}, base, { campo: "nome" }));
  assert.equal(nomi.sezioni.length, GENERI[0].nomi.length);
  const frasi = VS.sezioniParole(Object.assign({}, base, { campo: "frase" }));
  assert.equal(frasi.sezioni[0].chips[0].cat, "frase");
  // Una famiglia senza parole nelle fonti: niente archetipi inventati, solo i tratti alternativi per qualità e abilità.
  const mestieri = Object.assign({}, base, { famiglia: "mestieri" });
  assert.equal(VS.sezioniParole(Object.assign({}, mestieri, { campo: "esagono:0" })).sezioni.length, 0);
  const q = VS.sezioniParole(Object.assign({}, mestieri, { campo: "esagono:1" }));
  assert.equal(q.titolo, "NTE.Compendio.AlternativiTipi");
  assert.ok(q.sezioni.length > 0 && q.sezioni.every(s => s.apribile));
});

test("fasi: ogni campo porta alla sua fase, e la guida riparte dalla prima fase con qualcosa da scrivere", () => {
  assert.equal(VS.faseDelCampo(null), null);
  assert.equal(VS.faseDelCampo("esagono:0"), 5);
  assert.equal(VS.faseDelCampo("esagono:4"), 5);
  assert.equal(VS.faseDelCampo("esagono:15"), 5);
  for (const c of ["frase", "risorse", "nome", "rischio"]) assert.equal(VS.faseDelCampo(c), 6);
  const vuoto = alveareDi([]);
  const mezzo = alveareDi([[0, "Hacker"], [1, "Astuto"]]);
  const pieno = alveareDi([[0, "Hacker"], [1, "Astuto"], [2, "Curioso"], [3, "Freddo"], [7, "Nascondersi"], [8, "Scassinare"], [9, "Mentire"], [10, "Correre"]]);
  const sys = (alveare, extra = {}) => Object.assign({ frase: "", rischio: "", alveare, risorse: [] }, extra);
  const todo = (alveare, nome = "", extra) => VS.checklist(nome, sys(alveare, extra), {}, tr);
  assert.equal(VS.faseIniziale(todo(vuoto, "Ada"), vuoto), 1);
  assert.equal(VS.faseIniziale(todo(mezzo, "Ada"), mezzo), 5);
  assert.equal(VS.faseIniziale(todo(pieno, ""), pieno), 6);
  const risorse = [{ nome: "Coltello" }, { nome: "Corda" }, { nome: "Mappa" }];
  assert.equal(VS.faseIniziale(todo(pieno, "Ada", { frase: "Una ladra gentile", risorse }), pieno), 1);
});

test("fasi: sei fasi in fila, stato per la mappa, voci divise fra alveare e dettagli, aiuto e parole nella fase del campo", () => {
  const generi = conRuoliDi("mondo-reale");
  const compendio = VS.contestoCompendio({ GENERI: generi, genere: "mondo-reale", famiglia: "cucina", ruolo: "cuoco", come: ["Mani"], t: tr });
  const alv = alveareDi([[0, "Cuoco"], [1, "Generoso"], [2, "Irascibile"], [3, "Palato fine"], [7, "Cucinare"], [8, "Gestire la brigata"], [9, "Coltelli da cucina"], [10, "Fare la spesa"]]);
  const todo = VS.checklist("Bruno", { frase: "", rischio: "", alveare: alv, risorse: [] }, {}, tr);
  const f = VS.fasiGuida({ todo, compendio, campo: null, fase: 4, alveare: alv, varianti: {}, t: tr });
  assert.deepEqual(f.fasi.map(x => x.chiave), VS.FASI);
  assert.deepEqual(f.fasi.map(x => x.n), [1, 2, 3, 4, 5, 6]);
  assert.deepEqual(f.fasi.map(x => x.prossima.n), [2, 3, 4, 5, 6, 7]);
  assert.equal(f.fasi[5].prossima.etichetta, "NTE.Fase.Fine.Titolo");
  assert.deepEqual(f.fasi.filter(x => x.attiva).map(x => x.n), [4]);
  assert.equal(f.fase.Campo.valore, "Cucina");
  assert.equal(f.fase.Ruolo.valore, "Cuoco");
  assert.equal(f.paroleCome, "NTE.Come.Mani");
  assert.equal(f.fase.Come.facoltativa, true);
  // L'alveare è completo: fase 5 fatta. Dei dettagli c'è solo il nome.
  assert.equal(f.fase.Alveare.ok, true);
  assert.equal(f.fase.Alveare.valore, 'NTE.Guida.SuN:{"n":8,"tot":8}');
  assert.equal(f.fase.Dettagli.ok, false);
  assert.equal(f.fase.Dettagli.valore, 'NTE.Guida.SuN:{"n":1,"tot":3}');
  assert.deepEqual(f.statoAlveare.map(x => x.campo), ["archetipo", "qualita", "abilita"]);
  assert.deepEqual(f.statoDettagli.map(x => x.campo), ["frase", "risorse", "nome", "rischio"]);
  assert.equal(f.mancano, "NTE.Campo.Frase, NTE.Campo.Risorse");
  // Senza campo: niente aiuto, parole della categoria nella fase 5, ambientazioni con loro.
  assert.deepEqual([f.aiutoAlveare, f.aiutoDettagli, f.paroleAlveare, f.paroleDettagli, f.ambAlveare, f.ambDettagli], [false, false, true, false, true, false]);
  const q = VS.fasiGuida({ todo, compendio, campo: "esagono:2", fase: 5, alveare: alv, varianti: {}, t: tr });
  assert.deepEqual([q.aiutoAlveare, q.aiutoDettagli, q.paroleAlveare], [true, false, true]);
  assert.deepEqual(q.statoAlveare.filter(x => x.attivo).map(x => x.campo), ["qualita"]);
  const r = VS.fasiGuida({ todo, compendio, campo: "risorse", fase: 6, alveare: alv, varianti: {}, t: tr });
  assert.deepEqual([r.aiutoAlveare, r.aiutoDettagli, r.paroleAlveare, r.paroleDettagli, r.ambAlveare, r.ambDettagli], [false, true, false, true, false, true]);
  const k = VS.fasiGuida({ todo, compendio, campo: "rischio", fase: 6, alveare: alv, varianti: {}, t: tr });
  assert.deepEqual([k.aiutoDettagli, k.paroleDettagli, k.ambAlveare], [true, false, true]);
  // Con più tratti (variante del manuale) il conto dell'alveare cambia.
  const piu = VS.fasiGuida({ todo, compendio, campo: null, fase: 1, alveare: alv, varianti: { conta: "piu" }, t: tr });
  assert.equal(piu.fase.Alveare.valore, 'NTE.Guida.SuN:{"n":8,"tot":12}');
});

test("compendio: ambientazioni del genere, tutte se il manuale non ne ha", () => {
  const base = { ESEMPI: ES, AMBIENTAZIONI: AMB, SCHEDE: SCH, GENERI, t: tr, campo: null };
  const fantasy = VS.contestoEsempi(Object.assign({}, base, { genere: "fantasy" }));
  assert.equal(fantasy.ambienti.length, 3);
  assert.equal(fantasy.ambientiTutti, false);
  const fiaba = VS.contestoEsempi(Object.assign({}, base, { genere: "fiaba" }));
  assert.equal(fiaba.ambienti.length, AMB.length);
  assert.ok(fiaba.ambientiTutti);
  assert.ok(!("eroi" in fiaba), "gli eroi d'esempio hanno la loro sezione");
});

test("eroi d'esempio: tutti, prima quelli del genere; quello scelto come sulla scheda", () => {
  const g = GENERI.find(x => x.id === "fantasy");
  const c = VS.contestoEroi({ SCHEDE: SCH, GENERI, genere: "fantasy", scelto: null, t: tr });
  assert.equal(c.gruppi.reduce((n, gr) => n + gr.voci.length, 0), SCH.reduce((n, gr) => n + gr.schede.length, 0), "tutti gli eroi");
  const primi = c.gruppi.slice(0, g.schede.length).map(gr => gr.nome);
  assert.deepEqual(primi.sort(), g.schede.slice().sort(), "prima i gruppi del genere");
  const primo = c.gruppi[0].voci[0];
  assert.ok(primo.attivo && c.eroe.id === primo.id, "senza scelta, il primo");
  const lothar = VS.contestoEroi({ SCHEDE: SCH, GENERI, genere: "fantasy", scelto: "lothar", t: tr }).eroe;
  assert.equal(lothar.nome, "Lothar");
  assert.equal(lothar.esagoni.length, 19);
  assert.deepEqual(lothar.esagoni.filter(e => e.testo).map(e => e.testo), ["Cacciatore di taglie", "Astuto", "Veterano", "Spaventoso", "Investigare", "Passare inosservato", "Interrogare", "Tirare con l'arco"]);
  assert.ok(lothar.esagoni[0].classi.includes("archetipo") && lothar.esagoni[0].classi.includes("pieno"));
  assert.equal(lothar.risorse.length, 5);
  assert.ok(lothar.frase.startsWith("Un cacciatore di taglie"));
  assert.deepEqual(lothar.tratti.map(x => x.tipo), ["NTE.Tipo.archetipo", "NTE.Tipo.qualitaPlurale", "NTE.Tipo.abilitaPlurale"]);
  assert.equal(VS.contestoEroi({ SCHEDE: SCH, GENERI, genere: "fantasy", scelto: "nessuno", t: tr }).eroe.id, primo.id, "un id sconosciuto torna al primo");
});

/* Dimensione delle finestre */

const D = await import("../module/apps/dimensione.mjs");

test("dimensione: misure scalate e mai oltre lo schermo", () => {
  assert.equal(D.misura(840, "w", 1.15), 966);
  assert.equal(D.misura("auto", "h", 1.3), "auto");
  const prima = globalThis.innerWidth;
  globalThis.innerWidth = 1000;
  assert.equal(D.misura(840, "w", 1.3), 976);
  assert.equal(D.misura(100, "w", 1), 320);
  globalThis.innerWidth = prima;
  assert.deepEqual(Object.keys(D.FATTORI), D.DIMENSIONI);
});

/* Simboli dei tratti */

const SI = await import("../module/logic/simboli.mjs");
const SD = await import("../module/data/simboli.mjs");

test("simboli: 62 simboli con un'icona ciascuno, ogni radice porta a un simbolo che c'è", () => {
  const id = new Set(SD.SIMBOLI.map(x => x.id));
  assert.equal(SD.SIMBOLI.length, 62);
  assert.equal(id.size, 62);
  assert.deepEqual([...new Set(SD.SIMBOLI.map(x => x.come))].sort(), [...V.COME].sort());
  for (const x of SD.SIMBOLI) {
    const icona = SD.ICONE.gioco[x.id];
    assert.ok(icona && icona[0] > 0 && icona[1].includes("<path"), x.id);
  }
  for (const campo of ["v", "n", "q"]) for (const [, c] of SD.RADICI[campo]) assert.ok(id.has(c), `${campo} ${c}`);
  for (const c of Object.values(SD.GENERICI)) assert.ok(c === null || id.has(c), c);
  const svg = SI.iconaSvg("cucina");
  assert.match(svg, /^<svg viewBox="0 0 \d+ \d+" [^>]*fill="currentColor"/);
  assert.equal(SI.simbolo("nessuno-che-esiste"), null);
});

test("simboli: dalle parole del tratto, verbi per le abilità, nomi per gli archetipi, aggettivi per le qualità", () => {
  assert.equal(SI.concettoDi("Cucinare", "abilita"), "cucina");
  assert.equal(SI.concettoDi("Fare la spesa al mercato", "abilita"), "commercio");
  assert.equal(SI.concettoDi("Mani leste", "abilita"), "serrature");
  assert.equal(SI.concettoDi("Cuoco", "archetipo"), "cucina");
  assert.equal(SI.concettoDi("Svelta", "qualita"), "movimento");
  assert.equal(SI.concettoDi("Paziente", "qualita"), "calma");
  assert.equal(SI.concettoDi("Xyzzy", "qualita"), null);
  assert.equal(SI.concettoDi("", "abilita"), null);
});

test("simboli: l'esagono mostra quello trovato, quello scelto o nessuno, piccolo sotto la parola", () => {
  const alv = alveareDi([[0, "Cuoco"], [1, "Svelta"], [7, "Cucinare"], [8, "Xyzzy"]]);
  alv[1].simbolo = "lotta";
  alv[1].coloreSimbolo = "#E9E4DA";
  alv[7].simbolo = "-";
  const o = { t: tr, idBase: "e", modifica: false };
  const es = V.esagoni(alv, o);
  assert.ok(es[0].simbolo.startsWith("<svg") && es[0].simboloNome);
  assert.match(es[0].classi, /con-simbolo/);
  assert.equal(es[1].simboloNome, SI.simbolo("lotta").nome, "scelto a mano");
  assert.equal(es[1].coloreSimbolo, "#E9E4DA");
  assert.equal(es[7].simbolo, "", "«nessuno»");
  assert.doesNotMatch(es[7].classi, /con-simbolo/);
  assert.equal(es[8].simbolo, "", "parola senza simbolo");
  assert.equal(es[2].simbolo, "", "esagono vuoto");
  assert.equal(V.esagoni(alv, { ...o, simboli: false })[0].simbolo, "");
});

test("simboli: cambiare il testo tiene la scelta se il tratto vuol dire la stessa cosa", () => {
  const e = { testo: "Cucinare", alt: "", rafforzato: true, simbolo: "lotta", coloreSimbolo: "#2E5E98" };
  const corretto = V.cambiaTesto(e, "Cucinare bene", "abilita");
  assert.equal(corretto.simbolo, "lotta");
  assert.equal(corretto.rafforzato, true);
  const altro = V.cambiaTesto(e, "Fare la spesa al mercato", "abilita", { alt: "modo" });
  assert.equal(altro.simbolo, "", "un tratto nuovo torna al simbolo trovato dalle parole");
  assert.equal(altro.coloreSimbolo, "#2E5E98", "il colore resta");
  assert.equal(altro.alt, "modo");
  assert.equal(V.cambiaTesto({ ...e, simbolo: "-" }, "Cucinare", "abilita").simbolo, "-");
});

test("simboli: la finestra di scelta, poi la scelta ripulita e applicata", () => {
  const colori = [{ valore: "#9A521F", etichetta: "Rame" }, { valore: "#1F6E68", etichetta: "Petrolio" }];
  const base = { testo: "Cucinare", alt: "", rafforzato: false, simbolo: "", coloreSimbolo: "" };
  const d = V.sceltaSimbolo(base, "abilita", { accento: "#1F6E68", colori, t: tr });
  assert.ok(d.automatico && !d.nessuno && d.coloreEroe && !d.libero);
  assert.equal(d.auto.nome, SI.simbolo("cucina").nome);
  assert.equal(d.svgAttuale, SI.iconaSvg("cucina"));
  assert.equal(d.gruppi.length, 7);
  assert.equal(d.gruppi.reduce((n, g) => n + g.voci.length, 0), 62);
  assert.equal(d.suAccento, "#FFFFFF");
  const scelta = V.sceltaSimbolo({ ...base, simbolo: "lotta", coloreSimbolo: "#1f6e68" }, "abilita", { colori, t: tr });
  assert.ok(scelta.gruppi.flatMap(g => g.voci).find(v => v.id === "lotta").scelto);
  assert.ok(scelta.colori[1].scelto && !scelta.libero);
  const libero = V.sceltaSimbolo({ ...base, simbolo: "-", coloreSimbolo: "#ABCDEF" }, "abilita", { colori, t: tr });
  assert.ok(libero.nessuno && libero.libero && libero.svgAttuale === "");
  assert.equal(libero.valoreLibero, "#ABCDEF");

  assert.deepEqual(V.letturaSimbolo({ simbolo: "lotta", colore: "#2E5E98" }), { simbolo: "lotta", colore: "#2E5E98", perTutti: false });
  assert.deepEqual(V.letturaSimbolo({ simbolo: "inventato", colore: "libero", coloreLibero: "#ABCDEF", perTutti: true }), { simbolo: "", colore: "#ABCDEF", perTutti: true });
  assert.equal(V.letturaSimbolo({ simbolo: "-", colore: "url(x)" }).colore, "");

  const alv = alveareDi([[0, "Cuoco"], [1, "Svelta"], [7, "Cucinare"]]);
  const uno = V.conSimbolo(alv, 7, { simbolo: "lotta", colore: "#2E5E98", perTutti: false });
  assert.equal(uno[7].simbolo, "lotta");
  assert.equal(uno[7].coloreSimbolo, "#2E5E98");
  assert.equal(uno[0].coloreSimbolo, "");
  const tutti = V.conSimbolo(uno, 1, { simbolo: "", colore: "#D4A017", perTutti: true });
  assert.deepEqual([0, 1, 7].map(i => tutti[i].coloreSimbolo), ["#D4A017", "#D4A017", "#D4A017"]);
  assert.equal(tutti[7].simbolo, "lotta", "il colore per tutti non tocca i simboli scelti");
  assert.equal(tutti[2].coloreSimbolo, "", "gli esagoni vuoti restano vuoti");
  assert.equal(V.conSimbolo(alv, 3, { simbolo: "lotta", colore: "", perTutti: false })[3].simbolo, "", "niente simbolo senza tratto");
});

test("colore della cella: una sola cella cambia, le altre restano col colore dell'eroe", () => {
  const alv = alveareDi([[0, "Risvegliato"], [1, "Creativo"], [7, "Entropia"], [8, "Materia"]]);
  const uno = V.conColore(alv, 7, "#664A90");
  assert.equal(uno[7].colore, "#664A90");
  assert.deepEqual([0, 1, 8].map(i => uno[i].colore), ["", "", ""]);
  assert.equal(V.conColore(uno, 7, "")[7].colore, "", "«Colore dell'eroe» la riporta come le altre");
  assert.equal(V.conColore(alv, 3, "#664A90")[3].colore, "", "una cella vuota non prende colore");
  assert.equal(V.conColore(alv, 7, "url(x)")[7].colore, "");
  assert.equal(V.cambiaTesto(uno[7], "Entropia pura", "abilita").colore, "#664A90", "riscrivere il tratto tiene il colore");

  const o = { t: tr, idBase: "e", modifica: false };
  const es = V.esagoni(uno, o);
  assert.equal(es[7].coloreCella, "#664A90");
  assert.equal(es[7].suColoreCella, "#FFFFFF");
  assert.match(es[7].classi, /\bcolorata\b/);
  assert.equal(es[8].coloreCella, "");
  assert.doesNotMatch(es[8].classi, /colorata/);
  assert.equal(V.esagoni(V.conColore(alv, 0, "#E9E4DA"), o)[0].suColoreCella, "#15161B", "su un colore chiaro il testo è scuro");

  const colori = [{ valore: "#9A521F", etichetta: "Rame" }, { valore: "#664A90", etichetta: "Viola" }];
  const d = V.sceltaColore(alv[7], "abilita", { accento: "#1F6E68", colori, t: tr });
  assert.ok(d.coloreEroe && !d.libero && d.colore === "");
  assert.equal(d.valoreLibero, "#1F6E68");
  assert.equal(d.svg, "", "«Entropia» non ha un simbolo dalle parole");
  assert.equal(V.sceltaColore({ ...alv[7], testo: "Cucinare" }, "abilita", { colori, t: tr }).svg, SI.iconaSvg("cucina"), "l'anteprima porta il simbolo del tratto");
  const viola = V.sceltaColore(uno[7], "abilita", { accento: "#1F6E68", colori, t: tr });
  assert.ok(viola.colori[1].scelto && !viola.coloreEroe && !viola.libero);
  const libero = V.sceltaColore(V.conColore(alv, 7, "#ABCDEF")[7], "abilita", { colori, t: tr });
  assert.ok(libero.libero && libero.valoreLibero === "#ABCDEF");
  assert.equal(V.letturaColore({ colore: "#664A90" }), "#664A90");
  assert.equal(V.letturaColore({ colore: "libero", coloreLibero: "#ABCDEF" }), "#ABCDEF");
  assert.equal(V.letturaColore({ colore: "" }), "");
  assert.equal(V.letturaColore({ colore: "red" }), "");
});

/* La prova dentro la scheda */

const PR = await import("../module/logic/prova.mjs");
const C = await import("../module/config.mjs");
const sequenza = valori => { let k = 0; return () => valori[k++ % valori.length]; };

test("prova: l'estrazione si vede una volta e muove solo i gettoni nuovi", () => {
  const quattro = [{}, {}, {}, {}];
  assert.deepEqual(PR.animaEstrazione(quattro, 0), { passo: 260, fine: 150 + 3 * 260 + 720 });
  assert.deepEqual(quattro.map(g => g.ordine), [0, 1, 2, 3]);
  const rischio = [{}, {}, {}, {}, {}];
  PR.animaEstrazione(rischio, 2);
  assert.deepEqual(rischio.map(g => !!g.nuovo), [false, false, true, true, true], "dopo «Rischia» i primi restano fermi");
  assert.equal(rischio[2].ordine, 0);
  assert.equal(PR.animaEstrazione(rischio, 5), null, "niente di nuovo, niente animazione");
  assert.equal(PR.animaEstrazione(rischio, -1), null);
  assert.equal(PR.animaEstrazione(null, 0), null);
  const tanti = PR.animaEstrazione(Array.from({ length: 10 }, () => ({})), 0);
  assert.equal(tanti.passo, 130, "con tanti gettoni il passo si accorcia");
  assert.ok(tanti.fine < 2500);
});
const sysProva = (extra = {}) => ({
  alveare: alveareDi([[0, "Cuoco"], [1, "Svelta"], [7, "Cucinare"], [8, "Fiutare"]]),
  sventure: [{ nome: "Ferita", gettoni: 2 }, { nome: "", gettoni: 1 }],
  cicatrici: [{ nome: "Ho perso tutto" }],
  adrenalina: false,
  confusione: false,
  ...extra
});

test("prova: di serie la compone chi gioca; una richiesta del narratore la precompila", () => {
  const libera = PR.nuova();
  assert.equal(libera.fase, "componi");
  assert.equal(libera.difficolta, null, "la difficoltà si sceglie con un clic");
  assert.equal(libera.pericolo, 0);
  assert.equal(libera.dalNarratore, false);
  const r = PR.nuova({ obiettivo: "Entrare nel castello", difficolta: 4, pericolo: 2 });
  assert.deepEqual([r.obiettivo, r.difficolta, r.pericolo, r.dalNarratore], ["Entrare nel castello", 4, 2, true]);
  const strana = PR.nuova({ difficolta: 9, pericolo: 7 });
  assert.deepEqual([strana.difficolta, strana.pericolo], [null, 0]);
});

test("prova: tratti, voci, contatori e scelte si cambiano solo mentre si compone", () => {
  let s = PR.nuova();
  s = PR.alternaTratto(s, 0);
  s = PR.alternaTratto(s, 7);
  s = PR.alternaTratto(s, 0);
  assert.deepEqual(s.tratti, [7]);
  s = PR.alternaVoce(s, "sventura", 0);
  s = PR.alternaVoce(s, "cicatrice", 0);
  assert.deepEqual([s.sventure, s.cicatrici], [[0], [0]]);
  s = PR.contatore(s, "aiuti", 1);
  s = PR.contatore(s, "ostacoli", -1);
  s = PR.contatore(s, "inventato", 1);
  assert.deepEqual([s.aiuti, s.ostacoli, s.inventato], [1, 0, undefined]);
  s = PR.difficolta(s, "3");
  s = PR.difficolta(s, 8);
  s = PR.pericolo(s, "2");
  s = PR.quanti(s, 2);
  assert.deepEqual([s.difficolta, s.pericolo, s.quanti], [3, 2, 2]);
  assert.equal(PR.quanti(s, 2).quanti, null, "un secondo clic sullo stesso numero lo toglie");
  assert.equal(PR.alternaTratto(s, 1).quanti, null, "cambiare il sacchetto toglie il numero scelto");
  const mano = { ...s, fase: "mano" };
  assert.equal(PR.alternaTratto(mano, 1), mano);
  assert.equal(PR.difficolta(mano, 5), mano);
});

test("prova: il sacchetto conta tratti, rafforzati, difficoltà, sventure, cicatrici e aiuti", () => {
  const sys = sysProva();
  sys.alveare[1].rafforzato = true;
  const s = { ...PR.nuova(), tratti: [0, 1, 7, 3], sventure: [0], cicatrici: [0], aiuti: 1, ostacoli: 2, difficolta: 3 };
  const c = PR.contaSacchetto(PR.parametri(s, sys), tr);
  assert.deepEqual([c.bianchi, c.neri, c.casuali], [3 + 1 + 1, 3 + 2 + 1 + 2, 0], "il tratto 3 è vuoto e non conta");
  assert.equal(PR.contaSacchetto(PR.parametri({ ...s, difficolta: null }, sys), tr).neri, 5, "senza difficoltà nessun ● di difficoltà");
  const confuso = PR.contaSacchetto(PR.parametri(s, sysProva({ confusione: true })), tr);
  assert.deepEqual([confuso.bianchi, confuso.casuali], [1, 3], "con la confusione i tratti pescano a caso");
});

test("prova: i passi in fila, il bottone dice cosa manca e poi cosa fa", () => {
  const sys = sysProva();
  let ctx = PR.contesto(PR.nuova(), sys, { t: tr });
  assert.ok(ctx.passoTratti && !ctx.passoDifficolta && !ctx.passoEstrai && !ctx.puoEstrarre);
  assert.equal(ctx.etichettaEstrai, "NTE.Prova.Passo.ScegliDifficolta");
  let s = PR.alternaTratto(PR.nuova(), 0);
  ctx = PR.contesto(s, sys, { t: tr });
  assert.ok(ctx.fattoTratti && ctx.passoDifficolta);
  s = PR.difficolta(s, 2);
  ctx = PR.contesto(s, sys, { t: tr });
  assert.ok(ctx.passoEstrai && ctx.fattoDifficolta && !ctx.puoEstrarre);
  assert.equal(ctx.etichettaEstrai, "NTE.Prova.EstraiScegli");
  assert.deepEqual(ctx.scelte.map(x => x.disabilitato), [false, false, false, true], "1 ○ e 2 ●: si estraggono al massimo 3 gettoni");
  assert.ok(ctx.scelte.every(x => x.prob === ""), "le probabilità solo se l'opzione è attiva");
  s = PR.quanti(s, 2);
  ctx = PR.contesto(s, sys, { t: tr, probabilita: true });
  assert.ok(ctx.puoEstrarre);
  assert.equal(ctx.etichettaEstrai, 'NTE.Prova.Estrai:{"n":2}');
  assert.equal(ctx.scelte[1].prob, "67%");
  assert.equal(PR.contesto(PR.quanti(s, 1), sys, { t: tr }).etichettaEstrai, 'NTE.Prova.Passo.EstraiUno:{"n":1}');
  const adr = PR.contesto({ ...s, quanti: null }, sysProva({ adrenalina: true }), { t: tr });
  assert.equal(adr.quanti, 3, "con l'adrenalina il numero è obbligato (qui tutti e 3)");
  assert.deepEqual(adr.scelte.map(x => x.disabilitato), [true, true, false, true]);
});

test("prova: si estrae solo con la difficoltà; poi rischio e chiusura", () => {
  const sys = sysProva();
  sys.alveare[1].rafforzato = true;
  let s = { ...PR.nuova(), tratti: [0, 1], cicatrici: [0] };
  assert.equal(PR.estrai(s, sys, 2, sequenza([0])).fase, "componi", "senza difficoltà non si estrae");
  s = PR.difficolta(s, 2);
  // Sacchetto: 3 ○ (2 tratti + 1 rafforzato), 3 ● (difficoltà 2 + cicatrice). Con rng 0 si pesca sempre il primo.
  const m = PR.estrai(s, sys, 2, sequenza([0]));
  assert.equal(m.fase, "mano");
  assert.deepEqual(m.primi, ["bianco", "bianco"]);
  assert.deepEqual(m.trattiUsati, [0, 1]);
  const ctx = PR.contesto(m, sys, { t: tr });
  assert.ok(ctx.esito.riuscita && ctx.passoRischio && ctx.puoRischiare);
  assert.equal(ctx.spesaBianchi.totale, 1, "il primo ○ fa riuscire la prova, il secondo si spende");
  assert.equal(ctx.numeroSpendi, 6);
  const rischio = PR.rischia(m, sequenza([0.99]));
  assert.equal(rischio.primi.length + rischio.extra.length, 5);
  assert.equal(PR.rischia(rischio, sequenza([0])), rischio, "si rischia una volta sola");
  const e = PR.esito(rischio, tr);
  assert.equal(e.ignorati, Math.min(e.c.neri, 1), "una cicatrice in gioco fa ignorare 1 ●");

  const conRafforzo = { ...m, usiBianchi: ["rafforza:0"] };
  const fine = PR.chiudi(conRafforzo, sys, "Bruno", tr);
  assert.equal(fine.stato.fase, "chiusa");
  assert.equal(fine.update["system.alveare"][1].rafforzato, false, "il ○ del tratto rafforzato è finito nel sacchetto");
  assert.equal(fine.update["system.alveare"][0].rafforzato, true);
  assert.equal(fine.update["system.adrenalina"], false);
  assert.deepEqual(fine.dati.rafforzati, ["Cuoco"]);
  assert.equal(fine.dati.riuscita, true);
  assert.equal(fine.alNarratore, 0);

  const nera = { ...PR.difficolta({ ...PR.nuova(), tratti: [7] }, 3), quanti: 3 };
  const mn = PR.estrai(nera, sys, 3, sequenza([0.99]));
  assert.deepEqual(mn.primi, ["nero", "nero", "nero"]);
  const spesa = PR.chiudi({ ...mn, usiNeri: ["sventura", "adrenalina", "adrenalina"] }, sys, "Bruno", tr);
  assert.equal(spesa.dati.riuscita, false);
  assert.equal(spesa.update["system.adrenalina"], true);
  assert.equal(spesa.dati.sventure, 1);
  assert.equal(spesa.alNarratore, 1, "la seconda adrenalina diventa una complicazione al narratore");
  assert.deepEqual(spesa.update["system.sventure"].at(-1), { nome: "", gettoni: 1 });
});

test("esagoni: dentro l'esagono un clic fa una cosa sola; il +1 si vede solo sui tratti rafforzati", () => {
  const alv = alveareDi([[0, "Cuoco"], [1, "Svelta"], [18, "Correre"]]);
  alv[1].rafforzato = true;
  const o = { t: tr, idBase: "e", modifica: true, aperto: 18 };
  const es = V.esagoni(alv, o);
  assert.deepEqual([es[0].mostraRafforzo, es[1].mostraRafforzo], [false, true], "anche in Modifica il +1 compare solo se c'è");
  assert.match(es[1].classi, /rafforzato/);
  assert.match(es[1].label, /NTE\.Rafforzo\.Rafforzato/, "chi usa un lettore di schermo sente che è rafforzato");
  assert.equal(es[18].aperto, true);
  assert.equal("barraLato" in es[0] || "etichettaRafforzo" in es[0] || "etichettaSimbolo" in es[0], false, "niente più barra");
  // Dal menu del tasto destro si scrive nel tratto anche in Gioco.
  const gioco = V.esagoni(alv, { t: tr, idBase: "e", modifica: false, aperto: 0 });
  assert.equal(gioco[0].aperto, true);
  assert.equal(gioco[1].aperto, false);
});

test("prova: cruciale, gruppo e aiuti confusi sono interruttori; pericolo a parole", () => {
  let s = { ...PR.nuova(), quanti: 2 };
  s = PR.opzione(s, "cruciale");
  assert.deepEqual([s.cruciale, s.quanti], [true, 2], "la prova cruciale non cambia il sacchetto");
  s = PR.opzione(s, "gruppo");
  assert.deepEqual([s.gruppo, s.quanti], [true, null], "la prova di gruppo sì");
  assert.equal(PR.opzione(s, "gruppo").gruppo, false);
  assert.equal(PR.opzione(s, "inventata"), s);
  const sys = sysProva();
  const ctx = PR.contesto({ ...PR.nuova(), pericolo: 3 }, sys, { t: tr });
  assert.deepEqual(ctx.pericoli.map(p => p.classe), ["niente", "poco", "abbastanza", "molto", "estremo"]);
  assert.equal(ctx.pericoli.find(p => p.scelta).sotto, 'NTE.Sfida.EsciBreve:{"n":3}', "ogni pericolo dice con quanti ● si esce di scena");
  assert.equal(ctx.descrizionePericolo, 'NTE.Prova.EsciCon:{"n":3}');
  assert.deepEqual(ctx.contatori.map(c => c.colore), ["bianco", "nero"], "aiuti ○, ostacoli ●");
});

test("prova: la spesa mostra ogni scelta una volta; i gettoni si spostano dalla scelta di serie", () => {
  const sys = sysProva();
  // Sacchetto: 2 ○ (tratti 0 e 1) e 3 ● (difficoltà 3). Si estraggono tutti e 5, così ci sono ○ in più e ● da spendere.
  const pronta = { ...PR.nuova(), tratti: [0, 1], difficolta: 3, quanti: 4 };
  let m = PR.estrai(pronta, sys, 4, sequenza([0]));
  m = { ...m, primi: ["bianco", "bianco", "nero", "nero"], extra: [], resto: ["nero"] };
  let c = PR.contesto(m, sys, { t: tr });
  assert.equal(c.spesaBianchi.totale, 1);
  assert.equal(c.spesaBianchi.migliora.length, 1, "di serie il ○ in più migliora l'esito");
  assert.deepEqual(c.spesaBianchi.tratti.map(x => x.testo), ["Cuoco", "Svelta"], "ogni tratto della prova compare una volta");
  assert.equal(c.spesaNeri.totale, 2);
  assert.equal(c.spesaNeri.complica.length, 2, "di serie i ● complicano la scena");
  assert.deepEqual(c.spesaNeri.voci.map(v => v.uso), ["sventura", "adrenalina", "confusione"]);

  m = PR.rafforzaTratto(m, 0);
  c = PR.contesto(m, sys, { t: tr });
  assert.deepEqual([c.spesaBianchi.migliora.length, c.spesaBianchi.tratti[0].scelto, c.spesaBianchi.tratti[1].disabilitato], [0, true, true], "il ○ va al tratto; gli altri tratti aspettano");
  assert.equal(PR.rafforzaTratto(m, 1), m, "senza ○ liberi non si rafforza un altro tratto");
  assert.equal(PR.rafforzaTratto(m, 0).usiBianchi[0], "migliora", "un altro clic restituisce il ○");
  assert.equal(PR.rafforzaTratto(m, 7), m, "solo i tratti della prova");

  m = PR.spostaNero(m, "adrenalina", 1);
  m = PR.spostaNero(m, "adrenalina", 1);
  m = PR.spostaNero(m, "sventura", 1);
  c = PR.contesto(m, sys, { t: tr });
  assert.deepEqual([c.spesaNeri.complica.length, ...c.spesaNeri.voci.map(v => v.gettoni.length)], [0, 1, 1, 0], "adrenalina una volta sola, poi la sventura prende l'ultimo ●");
  assert.deepEqual(c.spesaNeri.voci.map(v => v.puoPiu), [false, false, false], "finiti i ● su «Complica la scena» non si sposta altro");
  m = PR.spostaNero(m, "sventura", -1);
  assert.equal(PR.contesto(m, sys, { t: tr }).spesaNeri.complica.length, 1, "− riporta il ● a complicare la scena");
  assert.equal(PR.spostaNero({ ...m, rischiato: true }, "sventura", 1).usiNeri, m.usiNeri, "se si rischia i ● li spende il narratore");
  const fine = PR.chiudi(m, sys, "Bruno", tr);
  assert.deepEqual([fine.dati.adrenalina, fine.dati.sventure, fine.dati.complica], [true, 0, 1]);
  assert.deepEqual(fine.dati.rafforzati, ["Cuoco"]);
});

test("gettoni nei testi: i segni ○ e ● diventano gettoni disegnati, il resto resta testo", () => {
  const h = C.gettoniHtml("2 ○ e <b>1</b> ●", { bianco: "bianco", nero: "nero" });
  assert.equal(h, '2 <span class="nte-gettone bianco mini" role="img" aria-label="bianco"></span> e &lt;b&gt;1&lt;/b&gt; <span class="nte-gettone nero mini" role="img" aria-label="nero"></span>');
});

