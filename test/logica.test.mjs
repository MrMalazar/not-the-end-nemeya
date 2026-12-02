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
  const alv = A.normalizza([{ testo: " Astuto ", alt: "modo", rafforzato: true }, { testo: "", alt: "x", rafforzato: true }]);
  assert.equal(alv.length, 19);
  assert.deepEqual(alv[0], { testo: "Astuto", alt: "modo", rafforzato: true });
  assert.deepEqual(alv[1], { testo: "", alt: "", rafforzato: false });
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
import { SFIDE_ESEMPIO } from "../module/data/sfide-esempi.mjs";

test("sfida: l'eccezione senza pericolo eredita quello della sfida", () => {
  assert.equal(F.pericoloEffettivo(-1, 3), 3);
  assert.equal(F.pericoloEffettivo(0, 3), 0);
  assert.equal(F.pericoloEffettivo(2, 3), 2);
});

test("sfida: righe e richiesta dal Barone Cornelius", () => {
  const b = SFIDE_ESEMPIO.find(x => x.id === "cornelius");
  const sys = { difficolta: b.difficolta, pericolo: b.pericolo, eccezioni: b.eccezioni };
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
  const d = SFIDE_ESEMPIO.find(x => x.id === "dedalo");
  const sys = { difficolta: d.difficolta, pericolo: d.pericolo, eccezioni: d.eccezioni };
  assert.equal(F.richiesta(d.nome, sys, 0, t), null);
  assert.equal(F.righe(sys, t)[1].puoUsare, false);
  assert.equal(F.richiesta(d.nome, sys, 1, t).pericolo, 0);
});

test("sfida: gli esempi del manuale rispettano i valori ammessi", () => {
  for (const e of SFIDE_ESEMPIO) {
    assert.ok(F.TIPI.includes(e.tipo), e.id);
    assert.ok(F.DIFFICOLTA.includes(e.difficolta), e.id);
    assert.ok(F.PERICOLI.includes(e.pericolo), e.id);
    for (const x of e.eccezioni) {
      assert.ok(F.DIFFICOLTA.includes(x.difficolta), `${e.id} ${x.prova}`);
      assert.ok(F.PERICOLI_ECCEZIONE.includes(x.pericolo), `${e.id} ${x.prova}`);
    }
  }
});

test("colore: testo bianco sui colori scuri, scuro su quelli chiari", () => {
  assert.equal(V.testoSopra("#9A521F"), "#FFFFFF");
  assert.equal(V.testoSopra("#1F6E68"), "#FFFFFF");
  assert.equal(V.testoSopra("#F2D14B"), "#15161B");
  assert.equal(V.testoSopra("nonsense"), "#FFFFFF");
});

/* Raccoglitori per genere */

const { GENERI } = await import("../module/data/raccoglitori.mjs");
const { ESEMPI: ES, AMBIENTAZIONI: AMB, SCHEDE: SCH } = await import("../module/data/esempi.mjs");
const VS = await import("../module/logic/scheda.mjs");
const tr = (k, d) => (d ? `${k}:${JSON.stringify(d)}` : k);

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

test("ruoli: almeno 100 per genere, 3 qualità e 4 abilità, famiglie collegate a raccoglitori veri", () => {
  for (const g of GENERI) {
    const ruoli = g.famiglie.flatMap(f => f.ruoli);
    assert.ok(ruoli.length >= 100, `${g.id}: ${ruoli.length} ruoli`);
    assert.equal(new Set(ruoli.map(r => r.id)).size, ruoli.length, `${g.id}: id ripetuti`);
    assert.equal(new Set(g.famiglie.map(f => f.id)).size, g.famiglie.length, `${g.id}: famiglie ripetute`);
    const raccoglitori = new Set(g.raccoglitori.map(r => r.id));
    for (const f of g.famiglie) {
      for (const id of f.raccoglitori) assert.ok(raccoglitori.has(id), `${g.id}/${f.id} → ${id}`);
      for (const r of f.ruoli) {
        assert.equal(r.qualita.length, 3, `${g.id}/${r.id} qualità`);
        assert.equal(r.abilita.length, 4, `${g.id}/${r.id} abilità`);
        for (const x of [r.nome, ...r.qualita, ...r.abilita]) assert.ok(x.length <= 26 && !x.includes("—"), `${g.id}/${r.id}: «${x}»`);
      }
    }
  }
});

test("ruoli: «usa come base» riempie un alveare valido, con ogni abilità accanto a una qualità", () => {
  for (const g of GENERI) {
    for (const r of g.famiglie.flatMap(f => f.ruoli)) {
      const alv = A.daTratti(VS.trattiRuolo(r));
      const c = A.conta(alv);
      assert.equal(alv[0].testo, r.nome);
      assert.equal(c.q, 3, r.id);
      assert.equal(c.a, 4, r.id);
      for (let i = 0; i < A.NUMERO; i++) if (alv[i].testo && A.tipoDi(i) === "abilita") assert.ok(!A.orfana(i, alv), `${r.id}: abilità ${i} orfana`);
    }
  }
});

test("compendio: id sconosciuti tornano ai primi, il ruolo della ricerca porta con sé la famiglia", () => {
  const vuoto = VS.scegliRuolo(GENERI, "nessuno", "nessuna", null);
  assert.equal(vuoto.g.id, "fantasy");
  assert.equal(vuoto.f.id, GENERI[0].famiglie[0].id);
  assert.equal(vuoto.r, null);
  const cuoco = VS.scegliRuolo(GENERI, "mondo-reale", "uffici", "cuoco");
  assert.equal(cuoco.f.id, "cucina");
  assert.equal(cuoco.r.nome, "Cuoco");
  const c = VS.contestoCompendio({ GENERI, genere: "mondo-reale", famiglia: "cucina", ruolo: "cuoco", t: tr });
  assert.equal(c.generi.filter(x => x.attivo).length, 1);
  assert.equal(c.famiglie.find(x => x.attiva).id, "cucina");
  assert.equal(c.ruoli.length, 100);
  assert.equal(c.ruoli.filter(x => !x.altra).length, 10);
  assert.ok(c.ruoli.find(x => x.id === "cuoco").attivo);
  assert.ok(c.ruoli.find(x => x.id === "cuoco").filtro.includes("cucinare"));
  assert.equal(c.ruolo.nome, "Cuoco");
  assert.equal(c.ruolo.miniatura.filter(m => m.tipo !== "vuoto").length, 8);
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

test("compendio: eroi d'esempio e ambientazioni del genere, tutti se il manuale non ne ha", () => {
  const base = { ESEMPI: ES, AMBIENTAZIONI: AMB, SCHEDE: SCH, GENERI, t: tr, campo: null, confronto: [] };
  const fantasy = VS.contestoEsempi(Object.assign({}, base, { genere: "fantasy" }));
  assert.equal(fantasy.eroi.length, 3);
  assert.equal(fantasy.ambienti.length, 3);
  assert.equal(fantasy.eroiTutti, false);
  const fiaba = VS.contestoEsempi(Object.assign({}, base, { genere: "fiaba" }));
  assert.equal(fiaba.eroi.length, SCH.length);
  assert.equal(fiaba.ambienti.length, AMB.length);
  assert.ok(fiaba.eroiTutti && fiaba.ambientiTutti);
  assert.equal(fiaba.nEroi, SCH.reduce((n, g) => n + g.schede.length, 0));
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
